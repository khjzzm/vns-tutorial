<template>
  <div>
    <h1>Middleware</h1>

    <!-- 개념 설명 -->
    <Card title="Middleware란?">
      <p class="description">
        Middleware는 페이지나 레이아웃을 렌더링하기 전에 실행되는 함수입니다.<br>
        인증 확인, 리다이렉트, 로깅 등에 사용됩니다.
      </p>

      <div class="middleware-flow">
        <div class="flow-item">
          <span class="flow-number">1</span>
          <span class="flow-text">nuxtServerInit (store)</span>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-item">
          <span class="flow-number">2</span>
          <span class="flow-text">Middleware</span>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-item">
          <span class="flow-number">3</span>
          <span class="flow-text">asyncData / fetch</span>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-item">
          <span class="flow-number">4</span>
          <span class="flow-text">렌더링</span>
        </div>
      </div>
    </Card>

    <!-- Middleware 종류 -->
    <Card title="Middleware 종류">
      <div class="type-grid">
        <div class="type-card">
          <h4>글로벌 Middleware</h4>
          <p>모든 페이지에서 실행</p>
          <code>nuxt.config.js에서 설정</code>
          <div class="code-block">
            <pre v-pre>
// nuxt.config.js
export default {
  router: {
    middleware: ['auth']
  }
}</pre>
          </div>
        </div>

        <div class="type-card">
          <h4>레이아웃 Middleware</h4>
          <p>특정 레이아웃에서만 실행</p>
          <code>layout 파일에서 설정</code>
          <div class="code-block">
            <pre v-pre>
// layouts/admin.vue
export default {
  middleware: ['admin-auth']
}</pre>
          </div>
        </div>

        <div class="type-card">
          <h4>페이지 Middleware</h4>
          <p>특정 페이지에서만 실행</p>
          <code>page 파일에서 설정</code>
          <div class="code-block">
            <pre v-pre>
// pages/dashboard.vue
export default {
  middleware: ['auth']
}</pre>
          </div>
        </div>
      </div>
    </Card>

    <!-- 실습: 인증 Middleware -->
    <Card title="예제: 인증 Middleware">
      <p class="description">
        로그인 상태에 따라 페이지 접근을 제어하는 예제입니다.
      </p>

      <div class="demo-box">
        <div class="auth-status">
          <span class="status-label">현재 상태:</span>
          <span :class="['status-badge', isLoggedIn ? 'logged-in' : 'logged-out']">
            {{ isLoggedIn ? '로그인됨' : '로그아웃됨' }}
          </span>
        </div>

        <div class="auth-controls">
          <button class="btn" @click="toggleLogin">
            {{ isLoggedIn ? '로그아웃' : '로그인' }}
          </button>
          <button class="btn secondary" @click="tryAccessProtected">
            보호된 페이지 접근 시도
          </button>
        </div>

        <div v-if="accessMessage" :class="['access-result', accessResult]">
          {{ accessMessage }}
        </div>
      </div>

      <div class="code-example">
        <h4>middleware/auth.js</h4>
        <pre v-pre>
export default function ({ store, redirect }) {
  // 로그인 상태 확인
  if (!store.state.isLoggedIn) {
    // 로그인 페이지로 리다이렉트
    return redirect('/login')
  }
}

// pages/dashboard.vue 에서 사용
export default {
  middleware: 'auth'  // 또는 ['auth', 'other']
}</pre>
      </div>
    </Card>

    <!-- 실습: 로깅 Middleware (실제 적용됨!) -->
    <Card title="예제: 로깅 Middleware (실제 동작 중!)">
      <p class="description">
        이 사이트에 실제로 적용된 로깅 미들웨어입니다.<br>
        다른 페이지로 이동 후 돌아오면 로그가 추가됩니다. 브라우저 콘솔(F12)에서도 확인 가능!
      </p>

      <div class="demo-box">
        <h4>실시간 페이지 방문 로그 (Vuex Store)</h4>
        <div v-if="logs.length === 0" class="no-logs">
          아직 로그가 없습니다. 다른 페이지로 이동해보세요!
        </div>
        <div v-else class="log-list">
          <div v-for="(log, index) in logs" :key="index" class="log-item">
            <span class="log-time">{{ log.time }}</span>
            <span class="log-from">{{ log.from }}</span>
            <span class="log-arrow">→</span>
            <span class="log-to">{{ log.to }}</span>
          </div>
        </div>
        <div class="log-actions">
          <button class="btn small" @click="clearLogs">로그 지우기</button>
          <nuxt-link to="/" class="btn small secondary">홈으로 이동</nuxt-link>
          <nuxt-link to="/about" class="btn small secondary">소개 페이지</nuxt-link>
        </div>
      </div>

      <div class="code-example">
        <h4>middleware/logger.js (실제 코드)</h4>
        <pre v-pre>
// 페이지 이동을 로깅하는 미들웨어
export default function ({ route, from, store }) {
  const timestamp = new Date().toLocaleTimeString('ko-KR')
  const fromPath = from?.path || '(직접 접속)'
  const toPath = route.path

  // 콘솔에 로깅
  console.log(`%c[${timestamp}] 페이지 이동`, 'color: #00dc82; font-weight: bold')
  console.log(`  From: ${fromPath}`)
  console.log(`  To: ${toPath}`)

  // store에 로그 저장
  if (store && store.commit) {
    store.commit('addLog', {
      time: timestamp,
      from: fromPath,
      to: toPath
    })
  }
}</pre>
      </div>

      <div class="code-example">
        <h4>nuxt.config.js (전역 미들웨어 등록)</h4>
        <pre v-pre>
export default {
  router: {
    middleware: ['logger']  // 모든 페이지에서 실행
  }
}</pre>
      </div>
    </Card>

    <!-- Context 객체 -->
    <Card title="Middleware Context">
      <p class="description">
        Middleware 함수는 Nuxt context 객체를 인자로 받습니다.
      </p>

      <div class="context-grid">
        <div class="context-item">
          <code>store</code>
          <span>Vuex store 인스턴스</span>
        </div>
        <div class="context-item">
          <code>route</code>
          <span>현재 라우트 정보</span>
        </div>
        <div class="context-item">
          <code>params</code>
          <span>라우트 파라미터</span>
        </div>
        <div class="context-item">
          <code>query</code>
          <span>쿼리 스트링</span>
        </div>
        <div class="context-item">
          <code>redirect</code>
          <span>리다이렉트 함수</span>
        </div>
        <div class="context-item">
          <code>error</code>
          <span>에러 페이지 표시</span>
        </div>
        <div class="context-item">
          <code>req / res</code>
          <span>서버 요청/응답 (SSR)</span>
        </div>
        <div class="context-item">
          <code>from</code>
          <span>이전 라우트 정보</span>
        </div>
      </div>

      <div class="code-example">
        <h4>Context 사용 예제</h4>
        <pre v-pre>
export default function (context) {
  const {
    store,
    route,
    redirect,
    params,
    query,
    error
  } = context

  // 권한 체크
  if (route.path.startsWith('/admin')) {
    if (!store.state.user?.isAdmin) {
      return error({
        statusCode: 403,
        message: '접근 권한이 없습니다'
      })
    }
  }

  // 쿼리 파라미터 체크
  if (query.token) {
    store.commit('setToken', query.token)
  }
}</pre>
      </div>
    </Card>

    <!-- 비동기 Middleware -->
    <Card title="비동기 Middleware">
      <p class="description">
        Middleware는 async/await 또는 Promise를 반환할 수 있습니다.
      </p>

      <div class="code-example">
        <h4>비동기 Middleware 예제</h4>
        <pre v-pre>
// middleware/check-user.js
export default async function ({ store, redirect }) {
  // API 호출로 사용자 정보 확인
  try {
    const user = await store.dispatch('fetchUser')

    if (!user) {
      return redirect('/login')
    }

    // 사용자 역할에 따른 리다이렉트
    if (user.role === 'admin') {
      return redirect('/admin/dashboard')
    }
  } catch (error) {
    console.error('User check failed:', error)
    return redirect('/error')
  }
}</pre>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'MiddlewarePage',
  head() {
    return {
      title: 'Middleware - Nuxt Tutorial'
    }
  },

  data() {
    return {
      isLoggedIn: false,
      accessMessage: '',
      accessResult: ''
    }
  },

  computed: {
    // Vuex store에서 로그 가져오기
    logs() {
      return this.$store.state.logs
    }
  },

  methods: {
    toggleLogin() {
      this.isLoggedIn = !this.isLoggedIn
      this.accessMessage = ''
    },

    tryAccessProtected() {
      if (this.isLoggedIn) {
        this.accessResult = 'success'
        this.accessMessage = '✓ 보호된 페이지에 접근할 수 있습니다!'
      } else {
        this.accessResult = 'error'
        this.accessMessage = '✗ 로그인이 필요합니다. /login으로 리다이렉트됩니다.'
      }
    },

    clearLogs() {
      this.$store.commit('clearLogs')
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

/* Middleware Flow */
.middleware-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 20px;
}

.flow-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.flow-number {
  width: 24px;
  height: 24px;
  background: #00dc82;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.flow-text {
  font-size: 14px;
  color: #2c3e50;
}

.flow-arrow {
  color: #00dc82;
  font-size: 20px;
  font-weight: bold;
}

/* Type Grid */
.type-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.type-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-top: 3px solid #00dc82;
}

.type-card h4 {
  margin: 0 0 10px 0;
  color: #00dc82;
}

.type-card > p {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.type-card > code {
  display: inline-block;
  background: #e8f5e9;
  color: #2e7d32;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 15px;
}

.code-block pre {
  background: #2c3e50;
  color: #fff;
  padding: 15px;
  border-radius: 4px;
  font-size: 11px;
  line-height: 1.4;
  margin: 0;
  overflow-x: auto;
}

/* Demo Box */
.demo-box {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.demo-box h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.auth-status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.status-label {
  color: #666;
}

.status-badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.status-badge.logged-in {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-badge.logged-out {
  background: #ffebee;
  color: #c62828;
}

.auth-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.btn {
  padding: 10px 20px;
  background: #00dc82;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn:hover {
  background: #00b368;
}

.btn.secondary {
  background: #35495e;
}

.btn.secondary:hover {
  background: #2c3e50;
}

.btn.small {
  padding: 6px 12px;
  font-size: 12px;
}

.access-result {
  padding: 12px 16px;
  border-radius: 4px;
  font-size: 14px;
}

.access-result.success {
  background: #e8f5e9;
  color: #2e7d32;
}

.access-result.error {
  background: #ffebee;
  color: #c62828;
}

/* Log List */
.log-list {
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 15px;
}

.log-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  margin-bottom: 8px;
  font-size: 13px;
}

.log-time {
  color: #666;
  font-family: monospace;
  min-width: 80px;
}

.log-from {
  color: #999;
  font-family: monospace;
}

.log-arrow {
  color: #00dc82;
  font-weight: bold;
}

.log-to {
  color: #00dc82;
  font-weight: bold;
  font-family: monospace;
}

.log-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.no-logs {
  padding: 20px;
  text-align: center;
  color: #999;
  background: white;
  border-radius: 4px;
  margin-bottom: 15px;
}

.btn.secondary {
  background: #6c757d;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.btn.secondary:hover {
  background: #5a6268;
}

/* Context Grid */
.context-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.context-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 4px;
}

.context-item code {
  background: #00dc82;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 13px;
}

.context-item span {
  color: #666;
  font-size: 13px;
}

/* Code Example */
.code-example {
  margin-top: 15px;
}

.code-example h4 {
  margin: 0 0 10px 0;
  color: #00dc82;
}

.code-example pre {
  background: #2c3e50;
  color: #fff;
  padding: 15px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
  overflow-x: auto;
}

@media (max-width: 768px) {
  .middleware-flow {
    flex-direction: column;
  }

  .flow-arrow {
    transform: rotate(90deg);
  }

  .auth-controls {
    flex-direction: column;
  }

  .log-item {
    flex-wrap: wrap;
  }
}
</style>
