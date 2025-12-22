// 인증 관련 Vuex 모듈
// Strapi 연동을 위한 인증 상태 관리

export const state = () => ({
  token: null,
  user: null
})

export const getters = {
  isLoggedIn: (state) => !!state.token,
  currentUser: (state) => state.user,
  userRole: (state) => state.user?.role?.type || 'public'
}

export const mutations = {
  setToken(state, token) {
    state.token = token
    // 브라우저 환경에서 localStorage에 저장
    if (process.client && token) {
      localStorage.setItem('auth_token', token)
    }
  },

  setUser(state, user) {
    state.user = user
  },

  clearAuth(state) {
    state.token = null
    state.user = null
    if (process.client) {
      localStorage.removeItem('auth_token')
    }
  }
}

export const actions = {
  // 페이지 로드 시 토큰 복원
  nuxtClientInit({ commit }) {
    if (process.client) {
      const token = localStorage.getItem('auth_token')
      if (token) {
        commit('setToken', token)
      }
    }
  },

  // 로그인 액션 (api 플러그인 사용)
  async login({ commit }, { identifier, password }) {
    // $api.auth.login()을 사용하는 것이 좋지만,
    // 여기서는 직접 구현 예시
    try {
      const response = await fetch('http://localhost:1337/api/auth/local', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password })
      })

      if (!response.ok) {
        throw new Error('로그인 실패')
      }

      const data = await response.json()
      commit('setToken', data.jwt)
      commit('setUser', data.user)

      return { success: true, user: data.user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // 로그아웃
  logout({ commit }) {
    commit('clearAuth')
  }
}
