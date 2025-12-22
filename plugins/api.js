// API 헬퍼 플러그인 (Strapi 연동 대비)
// 서버 + 클라이언트 모두에서 실행

export default ({ store, env, isDev }, inject) => {
  // 기본 설정
  const rawBaseURL = env.STRAPI_URL || 'http://localhost:1337'

  const config = {
    // Strapi 서버 URL (trailing slash 제거)
    baseURL: rawBaseURL.replace(/\/$/, ''),
    // 타임아웃 (ms)
    timeout: 10000
  }

  // 토큰 가져오기 (store에서)
  const getToken = () => {
    return store?.state?.auth?.token || null
  }

  // 공통 헤더 생성
  const getHeaders = (customHeaders = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders
    }

    const token = getToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  // 에러 핸들링
  const handleError = (error, url) => {
    if (isDev) {
      console.error(`[API Error] ${url}:`, error)
    }

    // 에러 응답 파싱
    if (error.response) {
      const { status, data } = error.response
      return {
        success: false,
        status,
        message: data?.error?.message || data?.message || '서버 오류가 발생했습니다.',
        error: data?.error || data
      }
    }

    // 네트워크 에러
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      return {
        success: false,
        status: 0,
        message: '서버에 연결할 수 없습니다.',
        error: { type: 'NETWORK_ERROR' }
      }
    }

    // 타임아웃
    if (error.name === 'AbortError') {
      return {
        success: false,
        status: 0,
        message: '요청 시간이 초과되었습니다.',
        error: { type: 'TIMEOUT' }
      }
    }

    return {
      success: false,
      status: 0,
      message: error.message || '알 수 없는 오류가 발생했습니다.',
      error
    }
  }

  // 응답 파싱 (Strapi v5 응답 구조)
  const parseResponse = async (response) => {
    const data = await response.json()

    // Strapi v5 응답 구조: { data: {...}, meta: {...} }
    if (data.data !== undefined) {
      return {
        success: true,
        status: response.status,
        data: data.data,
        meta: data.meta || {}
      }
    }

    // 일반 응답
    return {
      success: true,
      status: response.status,
      data,
      meta: {}
    }
  }

  // 기본 fetch 래퍼
  const request = async (method, endpoint, options = {}) => {
    const url = `${config.baseURL}${endpoint}`

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), options.timeout || config.timeout)

    try {
      if (isDev) {
        console.log(`[API] ${method} ${endpoint}`)
      }

      const fetchOptions = {
        method,
        headers: getHeaders(options.headers),
        signal: controller.signal
      }

      // GET이 아닌 경우 body 추가
      if (options.body && method !== 'GET') {
        fetchOptions.body = JSON.stringify(options.body)
      }

      const response = await fetch(url, fetchOptions)
      clearTimeout(timeoutId)

      // 에러 응답 체크
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        return {
          success: false,
          status: response.status,
          message: errorData?.error?.message || `HTTP ${response.status} 오류`,
          error: errorData?.error || errorData
        }
      }

      // 204 No Content
      if (response.status === 204) {
        return { success: true, status: 204, data: null, meta: {} }
      }

      return await parseResponse(response)
    } catch (error) {
      clearTimeout(timeoutId)
      return handleError(error, url)
    }
  }

  // API 메서드들
  const api = {
    // 설정 정보
    config,

    // GET 요청
    // this.$api.get('/posts')
    // this.$api.get('/posts', { populate: '*' })
    get: (endpoint, params = {}) => {
      // 쿼리 스트링 생성
      const queryString = Object.keys(params).length
        ? '?' + new URLSearchParams(params).toString()
        : ''
      return request('GET', endpoint + queryString)
    },

    // POST 요청
    // this.$api.post('/posts', { data: { title: '제목', content: '내용' } })
    post: (endpoint, body = {}) => {
      return request('POST', endpoint, { body })
    },

    // PUT 요청 (전체 수정)
    // this.$api.put('/posts/1', { data: { title: '수정된 제목' } })
    put: (endpoint, body = {}) => {
      return request('PUT', endpoint, { body })
    },

    // DELETE 요청
    // this.$api.delete('/posts/1')
    delete: (endpoint) => {
      return request('DELETE', endpoint)
    },

    // 파일 업로드 (Strapi 미디어 라이브러리)
    // this.$api.upload(file, { ref: 'post', refId: 1, field: 'image' })
    upload: async (file, options = {}) => {
      const url = `${config.baseURL}/api/upload`

      const formData = new FormData()
      formData.append('files', file)

      if (options.ref) formData.append('ref', options.ref)
      if (options.refId) formData.append('refId', options.refId)
      if (options.field) formData.append('field', options.field)

      try {
        const token = getToken()
        const headers = {}
        if (token) {
          headers['Authorization'] = `Bearer ${token}`
        }

        const response = await fetch(url, {
          method: 'POST',
          headers,
          body: formData
        })

        if (!response.ok) {
          const error = await response.json()
          return { success: false, status: response.status, error }
        }

        const data = await response.json()
        return { success: true, status: response.status, data }
      } catch (error) {
        return handleError(error, url)
      }
    },

    // 인증 관련 메서드
    auth: {
      // 로그인
      // this.$api.auth.login('email@example.com', 'password')
      login: async (identifier, password) => {
        const result = await request('POST', '/../auth/local', {
          body: { identifier, password }
        })

        if (result.success && result.data?.jwt) {
          // 토큰 저장 (store에 auth 모듈이 있다면)
          if (store?.commit) {
            store.commit('auth/setToken', result.data.jwt)
            store.commit('auth/setUser', result.data.user)
          }
        }

        return result
      },

      // 회원가입
      // this.$api.auth.register({ username, email, password })
      register: (userData) => {
        return request('POST', '/../auth/local/register', {
          body: userData
        })
      },

      // 로그아웃
      logout: () => {
        if (store?.commit) {
          store.commit('auth/clearAuth')
        }
      },

      // 현재 사용자 정보
      me: () => {
        return request('GET', '/../users/me')
      }
    }
  }

  // this.$api 로 사용
  inject('api', api)

  if (isDev) {
    console.log('[API] API 플러그인이 초기화되었습니다.')
    console.log(`[API] Base URL: ${config.baseURL}`)
  }
}
