<template>
  <div>
    <h1>인증 처리</h1>

    <!-- Strapi 인증 개요 -->
    <Card title="Strapi 인증 시스템">
      <p class="description">
        Strapi는 JWT 기반 인증을 기본 제공합니다.<br>
        Users & Permissions 플러그인으로 사용자 관리 및 역할 기반 접근 제어가 가능합니다.
      </p>

      <div class="auth-flow">
        <div class="flow-step">
          <span class="step-num">1</span>
          <div class="step-info">
            <h4>회원가입/로그인</h4>
            <p>POST /api/auth/local/register<br>POST /api/auth/local</p>
          </div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <span class="step-num">2</span>
          <div class="step-info">
            <h4>JWT 토큰 발급</h4>
            <p>응답에서 jwt 토큰과 user 정보 수신</p>
          </div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <span class="step-num">3</span>
          <div class="step-info">
            <h4>인증된 요청</h4>
            <p>Authorization: Bearer {jwt}</p>
          </div>
        </div>
      </div>
    </Card>

    <!-- 현재 상태 -->
    <Card title="현재 인증 상태">
      <div v-if="isLoggedIn" class="auth-status logged-in">
        <div class="user-info">
          <span class="user-avatar">{{ user.username?.charAt(0).toUpperCase() }}</span>
          <div class="user-details">
            <strong>{{ user.username }}</strong>
            <span>{{ user.email }}</span>
          </div>
        </div>
        <button class="btn btn-secondary" @click="logout">로그아웃</button>
      </div>
      <div v-else class="auth-status logged-out">
        <span class="status-icon">🔒</span>
        <span>로그인되지 않음</span>
      </div>

      <!-- 로그인 시 전체 응답 정보 표시 -->
      <div v-if="isLoggedIn && authResponse" class="auth-response-detail">
        <h4>인증 응답 데이터</h4>

        <!-- JWT 토큰 -->
        <div class="response-section">
          <div class="section-header">
            <span class="key-name">jwt</span>
            <span class="key-type">String</span>
          </div>
          <div class="token-display">
            <code>{{ truncateToken(authResponse.jwt) }}</code>
            <button class="btn-copy" @click="copyToken">{{ copied ? '복사됨!' : '복사' }}</button>
          </div>
          <p class="key-desc">JSON Web Token - API 요청 시 Authorization 헤더에 사용</p>
        </div>

        <!-- User 객체 -->
        <div class="response-section">
          <div class="section-header">
            <span class="key-name">user</span>
            <span class="key-type">Object</span>
          </div>

          <div class="user-fields">
            <div class="field-row">
              <span class="field-key">id</span>
              <span class="field-value">{{ user.id }}</span>
              <span class="field-desc">사용자 고유 번호 (숫자)</span>
            </div>
            <div class="field-row">
              <span class="field-key">documentId</span>
              <span class="field-value">{{ user.documentId }}</span>
              <span class="field-desc">Strapi v5 문서 ID (API 요청에 사용)</span>
            </div>
            <div class="field-row">
              <span class="field-key">username</span>
              <span class="field-value">{{ user.username }}</span>
              <span class="field-desc">사용자명</span>
            </div>
            <div class="field-row">
              <span class="field-key">email</span>
              <span class="field-value">{{ user.email }}</span>
              <span class="field-desc">이메일 주소</span>
            </div>
            <div class="field-row">
              <span class="field-key">provider</span>
              <span class="field-value">{{ user.provider }}</span>
              <span class="field-desc">인증 제공자 (local, google, github 등)</span>
            </div>
            <div class="field-row">
              <span class="field-key">confirmed</span>
              <span class="field-value" :class="user.confirmed ? 'true' : 'false'">{{ user.confirmed }}</span>
              <span class="field-desc">이메일 인증 완료 여부</span>
            </div>
            <div class="field-row">
              <span class="field-key">blocked</span>
              <span class="field-value" :class="user.blocked ? 'true' : 'false'">{{ user.blocked }}</span>
              <span class="field-desc">계정 차단 여부</span>
            </div>
            <div class="field-row">
              <span class="field-key">createdAt</span>
              <span class="field-value">{{ formatDate(user.createdAt) }}</span>
              <span class="field-desc">계정 생성 일시</span>
            </div>
            <div class="field-row">
              <span class="field-key">updatedAt</span>
              <span class="field-value">{{ formatDate(user.updatedAt) }}</span>
              <span class="field-desc">마지막 수정 일시</span>
            </div>
            <div class="field-row">
              <span class="field-key">publishedAt</span>
              <span class="field-value">{{ formatDate(user.publishedAt) }}</span>
              <span class="field-desc">발행 일시 (Draft & Publish 기능)</span>
            </div>
          </div>
        </div>

        <!-- Raw JSON -->
        <div class="response-section">
          <div class="section-header">
            <span class="key-name">원본 JSON</span>
            <button class="btn-toggle" @click="showRawJson = !showRawJson">
              {{ showRawJson ? '접기' : '펼치기' }}
            </button>
          </div>
          <pre v-if="showRawJson" class="raw-json">{{ JSON.stringify(authResponse, null, 2) }}</pre>
        </div>
      </div>
    </Card>

    <!-- 로그인 / 회원가입 탭 -->
    <Card :title="activeTab === 'login' ? '로그인' : '회원가입'">
      <div class="auth-tabs">
        <button
          :class="['tab-btn', { active: activeTab === 'login' }]"
          @click="activeTab = 'login'"
        >
          로그인
        </button>
        <button
          :class="['tab-btn', { active: activeTab === 'register' }]"
          @click="activeTab = 'register'"
        >
          회원가입
        </button>
      </div>

      <!-- 로그인 폼 -->
      <form v-if="activeTab === 'login'" @submit.prevent="login" class="auth-form">
        <div class="form-group">
          <label>이메일 또는 사용자명</label>
          <input
            v-model="loginForm.identifier"
            type="text"
            placeholder="이메일 또는 사용자명"
            required
          />
        </div>
        <div class="form-group">
          <label>비밀번호</label>
          <input
            v-model="loginForm.password"
            type="password"
            placeholder="비밀번호"
            required
          />
        </div>
        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? '로그인 중...' : '로그인' }}
        </button>
      </form>

      <!-- 회원가입 폼 -->
      <form v-else @submit.prevent="register" class="auth-form">
        <div class="form-group">
          <label>사용자명 *</label>
          <input
            v-model="registerForm.username"
            type="text"
            placeholder="사용자명 (영문, 숫자)"
            required
          />
        </div>
        <div class="form-group">
          <label>이메일 *</label>
          <input
            v-model="registerForm.email"
            type="email"
            placeholder="이메일 주소"
            required
          />
        </div>
        <div class="form-group">
          <label>비밀번호 *</label>
          <input
            v-model="registerForm.password"
            type="password"
            placeholder="비밀번호 (6자 이상)"
            required
            minlength="6"
          />
        </div>
        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? '가입 중...' : '회원가입' }}
        </button>
      </form>

      <!-- 에러 메시지 -->
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
    </Card>

    <!-- 로그인 API -->
    <Card title="로그인 API">
      <div class="code-example">
        <pre class="code-block"><code>// POST /api/auth/local
const response = await fetch('http://localhost:1337/api/auth/local', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    identifier: 'user@example.com',  // 이메일 또는 username
    password: 'password123'
  })
})

const data = await response.json()
// 응답:
{
  "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "user@example.com",
    "provider": "local",
    "confirmed": true,
    "blocked": false,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}

// 토큰 저장
localStorage.setItem('jwt', data.jwt)</code></pre>
      </div>
    </Card>

    <!-- 회원가입 API -->
    <Card title="회원가입 API">
      <div class="code-example">
        <pre class="code-block"><code>// POST /api/auth/local/register
const response = await fetch('http://localhost:1337/api/auth/local/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'johndoe',
    email: 'user@example.com',
    password: 'password123'
  })
})

const data = await response.json()
// 응답: 로그인과 동일 (jwt + user)</code></pre>
      </div>
    </Card>

    <!-- 인증된 요청 -->
    <Card title="인증된 API 요청">
      <div class="code-example">
        <pre class="code-block"><code>// Authorization 헤더에 JWT 토큰 추가
const jwt = localStorage.getItem('jwt')

const response = await fetch('http://localhost:1337/api/tutorial-posts', {
  headers: {
    'Authorization': `Bearer ${jwt}`
  }
})

// $api 플러그인 사용 (자동 토큰 추가)
// plugins/api.js에서 설정됨
const response = await this.$api.get('/api/tutorial-posts')

// 현재 사용자 정보 조회
const me = await this.$api.get('/api/users/me')</code></pre>
      </div>

      <div v-if="isLoggedIn" class="auth-test">
        <h4>인증 테스트</h4>
        <button class="btn" @click="testAuth" :disabled="testing">
          {{ testing ? '확인 중...' : '/api/users/me 호출' }}
        </button>
        <div v-if="meData" class="me-result">
          <pre>{{ JSON.stringify(meData, null, 2) }}</pre>
        </div>
      </div>
    </Card>

    <!-- 권한 설정 -->
    <Card title="Strapi 권한 설정">
      <p class="description">
        Strapi 관리자 패널에서 역할별 권한을 설정할 수 있습니다.
      </p>

      <div class="permission-info">
        <div class="role-card">
          <h4>Public (비로그인)</h4>
          <ul>
            <li>find, findOne - 조회만 허용</li>
            <li>create, update, delete - 비허용</li>
          </ul>
        </div>
        <div class="role-card">
          <h4>Authenticated (로그인)</h4>
          <ul>
            <li>find, findOne - 조회 허용</li>
            <li>create - 생성 허용</li>
            <li>update, delete - 본인 글만</li>
          </ul>
        </div>
      </div>

      <div class="admin-link">
        <span>관리자 패널:</span>
        <a :href="strapiUrl + '/admin'" target="_blank" class="btn btn-sm">
          {{ strapiUrl }}/admin →
        </a>
      </div>
    </Card>

    <!-- 요약 -->
    <Card title="Strapi 튜토리얼 완료!">
      <div class="summary">
        <div class="summary-item completed">
          <span class="check">✓</span>
          <span>Strapi 소개 및 연결</span>
        </div>
        <div class="summary-item completed">
          <span class="check">✓</span>
          <span>API 연동 (GET 요청)</span>
        </div>
        <div class="summary-item completed">
          <span class="check">✓</span>
          <span>CRUD 구현 (POST, PUT, DELETE)</span>
        </div>
        <div class="summary-item completed">
          <span class="check">✓</span>
          <span>인증 처리 (JWT)</span>
        </div>
      </div>

      <p class="next-hint">
        이제 Vue 2 + Nuxt 2 + Strapi 5로 풀스택 애플리케이션을 만들 준비가 되었습니다!
      </p>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'StrapiAuthPage',
  head() {
    return {
      title: '인증 처리 - Strapi Tutorial'
    }
  },

  data() {
    return {
      activeTab: 'login',
      loading: false,
      error: null,

      loginForm: {
        identifier: '',
        password: ''
      },
      registerForm: {
        username: '',
        email: '',
        password: ''
      },

      testing: false,
      meData: null,

      // 인증 응답 전체 데이터
      authResponse: null,
      showRawJson: false,
      copied: false
    }
  },

  computed: {
    strapiUrl() {
      // baseURL에서 /api suffix 제거 (중복 방지)
      const baseURL = this.$api?.config?.baseURL || 'http://localhost:1337'
      return baseURL.replace(/\/api\/?$/, '')
    },
    isLoggedIn() {
      return !!this.$store?.state?.auth?.token
    },
    user() {
      return this.$store?.state?.auth?.user || {}
    }
  },

  methods: {
    async login() {
      this.loading = true
      this.error = null

      try {
        const response = await fetch(`${this.strapiUrl}/api/auth/local`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.loginForm)
        })

        const data = await response.json()

        if (data.error) {
          throw new Error(data.error.message || '로그인 실패')
        }

        // 전체 응답 저장
        this.authResponse = data

        // Vuex에 저장
        this.$store.commit('auth/setToken', data.jwt)
        this.$store.commit('auth/setUser', data.user)

        // localStorage에도 저장
        localStorage.setItem('jwt', data.jwt)
        localStorage.setItem('authResponse', JSON.stringify(data))

        this.$toast?.success(`${data.user.username}님, 환영합니다!`)
        this.loginForm = { identifier: '', password: '' }
      } catch (err) {
        this.error = err.message || '로그인에 실패했습니다.'
        this.$toast?.error(this.error)
      } finally {
        this.loading = false
      }
    },

    async register() {
      this.loading = true
      this.error = null

      try {
        const response = await fetch(`${this.strapiUrl}/api/auth/local/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.registerForm)
        })

        const data = await response.json()

        if (data.error) {
          throw new Error(data.error.message || '회원가입 실패')
        }

        // 전체 응답 저장
        this.authResponse = data

        // Vuex에 저장
        this.$store.commit('auth/setToken', data.jwt)
        this.$store.commit('auth/setUser', data.user)

        // localStorage에도 저장
        localStorage.setItem('jwt', data.jwt)
        localStorage.setItem('authResponse', JSON.stringify(data))

        this.$toast?.success('회원가입 성공! 자동으로 로그인되었습니다.')
        this.registerForm = { username: '', email: '', password: '' }
        this.activeTab = 'login'
      } catch (err) {
        this.error = err.message || '회원가입에 실패했습니다.'
        this.$toast?.error(this.error)
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.$store.commit('auth/clearAuth')
      localStorage.removeItem('jwt')
      localStorage.removeItem('authResponse')
      this.meData = null
      this.authResponse = null
      this.$toast?.info('로그아웃되었습니다.')
    },

    truncateToken(token) {
      if (!token) return ''
      if (token.length <= 50) return token
      return token.substring(0, 25) + '...' + token.substring(token.length - 20)
    },

    async copyToken() {
      if (!this.authResponse?.jwt) return
      try {
        await navigator.clipboard.writeText(this.authResponse.jwt)
        this.copied = true
        setTimeout(() => { this.copied = false }, 2000)
      } catch (err) {
        console.error('복사 실패:', err)
      }
    },

    formatDate(dateString) {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleString('ko-KR')
    },

    async testAuth() {
      this.testing = true
      this.meData = null

      try {
        const jwt = this.$store?.state?.auth?.token
        const response = await fetch(`${this.strapiUrl}/api/users/me`, {
          headers: {
            'Authorization': `Bearer ${jwt}`
          }
        })

        this.meData = await response.json()
      } catch (err) {
        this.$toast?.error('인증 테스트 실패: ' + err.message)
      } finally {
        this.testing = false
      }
    }
  },

  mounted() {
    // localStorage에서 토큰 및 응답 데이터 복원
    const jwt = localStorage.getItem('jwt')
    const savedResponse = localStorage.getItem('authResponse')

    if (jwt && !this.isLoggedIn) {
      this.$store?.commit('auth/setToken', jwt)

      // 저장된 응답 복원
      if (savedResponse) {
        try {
          this.authResponse = JSON.parse(savedResponse)
          this.$store?.commit('auth/setUser', this.authResponse.user)
        } catch (e) {
          console.error('authResponse 파싱 실패:', e)
        }
      }

      // 사용자 정보도 가져오기
      this.testAuth()
    }
  }
}
</script>

<style scoped>
h1 {
  color: #2c3e50;
  margin-bottom: 30px;
}

.description {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

/* Auth Flow */
.auth-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.flow-step {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  min-width: 180px;
}

.step-num {
  width: 30px;
  height: 30px;
  background: #8e75ff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.step-info h4 {
  margin: 0 0 5px 0;
  color: #2c3e50;
  font-size: 14px;
}

.step-info p {
  margin: 0;
  color: #666;
  font-size: 12px;
  font-family: monospace;
}

.flow-arrow {
  font-size: 24px;
  color: #8e75ff;
}

/* Auth Status */
.auth-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.auth-status.logged-in {
  background: #e8f5e9;
}

.auth-status.logged-out {
  justify-content: center;
  gap: 10px;
  color: #666;
}

/* Auth Response Detail */
.auth-response-detail {
  margin-top: 25px;
  padding-top: 25px;
  border-top: 1px solid #ddd;
}

.auth-response-detail h4 {
  margin: 0 0 20px 0;
  color: #2c3e50;
  font-size: 16px;
}

.response-section {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid #8e75ff;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.key-name {
  font-weight: bold;
  color: #8e75ff;
  font-family: monospace;
  font-size: 15px;
}

.key-type {
  padding: 2px 8px;
  background: #e9ecef;
  border-radius: 4px;
  font-size: 11px;
  color: #666;
}

.key-desc {
  margin: 10px 0 0 0;
  font-size: 13px;
  color: #666;
}

.token-display {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #2c3e50;
  padding: 10px 15px;
  border-radius: 6px;
}

.token-display code {
  flex: 1;
  color: #a8e6cf;
  font-size: 12px;
  word-break: break-all;
}

.btn-copy {
  padding: 5px 12px;
  background: #8e75ff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.btn-copy:hover {
  background: #7c5ce7;
}

.btn-toggle {
  padding: 4px 10px;
  background: #e9ecef;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  margin-left: auto;
}

.btn-toggle:hover {
  background: #dee2e6;
}

.user-fields {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-row {
  display: grid;
  grid-template-columns: 120px 1fr 1fr;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  align-items: center;
}

.field-key {
  font-family: monospace;
  color: #e74c3c;
  font-size: 13px;
  font-weight: 500;
}

.field-value {
  font-family: monospace;
  color: #2c3e50;
  font-size: 13px;
  word-break: break-all;
}

.field-value.true {
  color: #27ae60;
}

.field-value.false {
  color: #95a5a6;
}

.field-desc {
  color: #666;
  font-size: 12px;
}

.raw-json {
  margin-top: 10px;
  padding: 15px;
  background: #2c3e50;
  color: #a8e6cf;
  border-radius: 6px;
  font-size: 12px;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
}

.status-icon {
  font-size: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-avatar {
  width: 50px;
  height: 50px;
  background: #8e75ff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-details strong {
  color: #2c3e50;
  font-size: 16px;
}

.user-details span {
  color: #666;
  font-size: 13px;
}

/* Auth Tabs */
.auth-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
}

.tab-btn {
  padding: 10px 25px;
  background: #f8f9fa;
  border: none;
  border-radius: 6px 6px 0 0;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.tab-btn:hover {
  background: #e9ecef;
}

.tab-btn.active {
  background: #8e75ff;
  color: white;
}

/* Auth Form */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 400px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: 500;
  color: #2c3e50;
  font-size: 14px;
}

.form-group input {
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #8e75ff;
}

/* Buttons */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: #8e75ff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #7c5ce7;
}

.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
}

.btn-secondary:hover:not(:disabled) {
  background: #e9ecef;
}

.btn-block {
  width: 100%;
  padding: 14px;
}

.btn-sm {
  padding: 8px 15px;
  font-size: 13px;
}

/* Error Message */
.error-message {
  margin-top: 15px;
  padding: 12px 15px;
  background: #ffebee;
  color: #c62828;
  border-radius: 6px;
  font-size: 14px;
}

/* Code Example */
.code-example {
  margin-top: 15px;
}

.code-block {
  background: #2c3e50;
  color: #a8e6cf;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.5;
}

/* Auth Test */
.auth-test {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.auth-test h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.me-result {
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  overflow-x: auto;
}

.me-result pre {
  margin: 0;
  font-size: 12px;
  color: #666;
}

/* Permission Info */
.permission-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.role-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-top: 3px solid #8e75ff;
}

.role-card h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.role-card ul {
  margin: 0;
  padding-left: 20px;
  color: #666;
  font-size: 14px;
}

.role-card li {
  padding: 5px 0;
}

.admin-link {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #fff3e0;
  border-radius: 6px;
  color: #e65100;
}

/* Summary */
.summary {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.summary-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  background: #f8f9fa;
  border-radius: 6px;
}

.summary-item.completed {
  background: #e8f5e9;
}

.summary-item .check {
  color: #4caf50;
  font-weight: bold;
}

.next-hint {
  padding: 20px;
  background: linear-gradient(135deg, #8e75ff 0%, #7c5ce7 100%);
  color: white;
  border-radius: 8px;
  text-align: center;
  font-size: 15px;
  margin: 0;
}

@media (max-width: 768px) {
  .auth-flow {
    flex-direction: column;
  }

  .flow-arrow {
    transform: rotate(90deg);
  }

  .auth-status {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .user-info {
    flex-direction: column;
  }

  .field-row {
    grid-template-columns: 1fr;
    gap: 5px;
  }

  .field-desc {
    padding-left: 10px;
    border-left: 2px solid #ddd;
  }

  .token-display {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
