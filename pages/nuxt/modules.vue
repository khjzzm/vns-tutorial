<template>
  <div>
    <h1>Modules (실제 동작!)</h1>

    <!-- 실제 적용된 모듈 -->
    <Card title="@nuxtjs/color-mode (실제 적용됨!)">
      <p class="description">
        이 사이트에는 다크모드 모듈이 실제로 적용되어 있습니다.<br>
        오른쪽 상단의 🌙/☀️ 버튼을 클릭해서 테스트해보세요!
      </p>

      <div class="demo-box">
        <div class="color-mode-demo">
          <span class="label">현재 모드:</span>
          <span class="mode-badge" :class="$colorMode.value">
            {{ $colorMode.value === 'dark' ? '🌙 다크 모드' : '☀️ 라이트 모드' }}
          </span>
          <button class="btn" @click="toggleMode">모드 전환</button>
        </div>
      </div>

      <div class="code-example">
        <h4>nuxt.config.js 설정</h4>
        <pre v-pre>
// 1. 설치
// npm install --save-dev @nuxtjs/color-mode@2

export default {
  // buildModules에 추가 (빌드 시에만 필요)
  buildModules: [
    '@nuxtjs/color-mode'
  ],

  // 옵션 설정
  colorMode: {
    preference: 'system', // 시스템 설정 따름
    fallback: 'light',    // 기본값
    classSuffix: '',      // html 태그에 'dark' 클래스 추가
  }
}</pre>
      </div>

      <div class="code-example">
        <h4>컴포넌트에서 사용</h4>
        <pre v-pre>
&lt;template&gt;
  &lt;button @click="toggleMode"&gt;
    {{ $colorMode.value === 'dark' ? '🌙' : '☀️' }}
  &lt;/button&gt;
&lt;/template&gt;

&lt;script&gt;
export default {
  methods: {
    toggleMode() {
      this.$colorMode.preference =
        this.$colorMode.value === 'dark' ? 'light' : 'dark'
    }
  }
}
&lt;/script&gt;

&lt;style&gt;
/* CSS에서 다크모드 스타일 적용 */
html.dark body {
  background: #18181b;
  color: #e4e4e7;
}

html.dark .card {
  background: #27272a;
}
&lt;/style&gt;</pre>
      </div>
    </Card>

    <!-- 개념 설명 -->
    <Card title="Module이란?">
      <p class="description">
        Module은 Nuxt의 핵심 기능을 확장하는 패키지입니다.<br>
        빌드 프로세스에 훅을 걸어 설정, 플러그인, 미들웨어 등을 자동으로 추가합니다.
      </p>

      <div class="comparison-box">
        <div class="compare-item">
          <h4>Plugin</h4>
          <ul>
            <li>런타임에 실행</li>
            <li>Vue 인스턴스 확장</li>
            <li>기능 추가/주입</li>
          </ul>
        </div>
        <div class="vs">vs</div>
        <div class="compare-item">
          <h4>Module</h4>
          <ul>
            <li>빌드 타임에 실행</li>
            <li>Nuxt 자체 확장</li>
            <li>설정/플러그인 자동화</li>
          </ul>
        </div>
      </div>
    </Card>

    <!-- 모듈 사용법 -->
    <Card title="Module 사용하기">
      <div class="steps">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>모듈 설치</h4>
            <div class="code-block">
              <pre>npm install @nuxtjs/axios</pre>
            </div>
          </div>
        </div>

        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>nuxt.config.js에 등록</h4>
            <div class="code-block">
              <pre v-pre>
export default {
  modules: [
    '@nuxtjs/axios'
  ],

  // 모듈 옵션 설정
  axios: {
    baseURL: 'https://api.example.com'
  }
}</pre>
            </div>
          </div>
        </div>

        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>사용하기</h4>
            <div class="code-block">
              <pre v-pre>
// 컴포넌트에서
this.$axios.$get('/users')

// asyncData에서
async asyncData({ $axios }) {
  const users = await $axios.$get('/users')
  return { users }
}</pre>
            </div>
          </div>
        </div>
      </div>
    </Card>

    <!-- 인기 모듈 -->
    <Card title="인기 Nuxt 모듈">
      <div class="modules-grid">
        <div class="module-card" v-for="mod in popularModules" :key="mod.name">
          <div class="module-header">
            <span class="module-icon">{{ mod.icon }}</span>
            <h4>{{ mod.name }}</h4>
          </div>
          <p>{{ mod.description }}</p>
          <code>{{ mod.package }}</code>
          <div class="module-features">
            <span v-for="feature in mod.features" :key="feature" class="feature-tag">
              {{ feature }}
            </span>
          </div>
        </div>
      </div>
    </Card>

    <!-- @nuxtjs/axios 상세 -->
    <Card title="예제: @nuxtjs/axios">
      <p class="description">
        가장 많이 사용되는 HTTP 클라이언트 모듈입니다.
      </p>

      <div class="demo-box">
        <h4>API 호출 테스트</h4>
        <div class="api-demo">
          <button class="btn" @click="fetchPosts" :disabled="loading">
            {{ loading ? '로딩 중...' : 'Posts 가져오기' }}
          </button>

          <div v-if="posts.length" class="posts-result">
            <div v-for="post in posts" :key="post.id" class="post-item">
              <span class="post-id">#{{ post.id }}</span>
              <span class="post-title">{{ post.title }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="code-example">
        <h4>axios 모듈 설정</h4>
        <pre v-pre>
// nuxt.config.js
export default {
  modules: ['@nuxtjs/axios'],

  axios: {
    // API 기본 URL
    baseURL: process.env.API_URL || 'https://api.example.com',

    // 타임아웃
    timeout: 5000,

    // 자격 증명 포함
    credentials: true,

    // 요청/응답 인터셉터는 plugin에서 설정
  }
}

// plugins/axios.js
export default function ({ $axios, redirect, store }) {
  // 요청 인터셉터
  $axios.onRequest(config => {
    console.log('Making request to ' + config.url)

    // 토큰 추가
    const token = store.state.auth.token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  })

  // 에러 인터셉터
  $axios.onError(error => {
    const code = parseInt(error.response?.status)

    if (code === 401) {
      redirect('/login')
    }

    if (code === 500) {
      console.error('Server error!')
    }
  })
}</pre>
      </div>
    </Card>

    <!-- @nuxtjs/auth -->
    <Card title="예제: @nuxtjs/auth">
      <p class="description">
        인증/인가를 처리하는 모듈입니다. JWT, OAuth 등 다양한 전략을 지원합니다.
      </p>

      <div class="code-example">
        <h4>auth 모듈 설정</h4>
        <pre v-pre>
// nuxt.config.js
export default {
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/auth-next'  // Nuxt 2용 auth 모듈
  ],

  auth: {
    strategies: {
      local: {
        token: {
          property: 'token',
          global: true
        },
        user: {
          property: 'user'
        },
        endpoints: {
          login: { url: '/auth/login', method: 'post' },
          logout: { url: '/auth/logout', method: 'post' },
          user: { url: '/auth/user', method: 'get' }
        }
      }
    },

    redirect: {
      login: '/login',
      logout: '/',
      callback: '/login',
      home: '/dashboard'
    }
  }
}

// 컴포넌트에서 사용
export default {
  methods: {
    async login() {
      try {
        await this.$auth.loginWith('local', {
          data: {
            email: this.email,
            password: this.password
          }
        })
        // 자동으로 /dashboard로 리다이렉트
      } catch (e) {
        console.error('Login failed', e)
      }
    },

    async logout() {
      await this.$auth.logout()
    }
  },

  computed: {
    isLoggedIn() {
      return this.$auth.loggedIn
    },
    user() {
      return this.$auth.user
    }
  }
}</pre>
      </div>
    </Card>

    <!-- buildModules vs modules -->
    <Card title="modules vs buildModules">
      <div class="difference-grid">
        <div class="diff-card">
          <h4>modules</h4>
          <p class="diff-desc">런타임에도 필요한 모듈</p>
          <ul>
            <li>@nuxtjs/axios (API 호출)</li>
            <li>@nuxtjs/auth (인증)</li>
            <li>@nuxtjs/pwa (PWA)</li>
          </ul>
          <div class="code-block">
            <pre v-pre>
modules: [
  '@nuxtjs/axios',
  '@nuxtjs/auth-next'
]</pre>
          </div>
        </div>

        <div class="diff-card">
          <h4>buildModules</h4>
          <p class="diff-desc">빌드 시에만 필요한 모듈 (프로덕션 번들 제외)</p>
          <ul>
            <li>@nuxtjs/tailwindcss</li>
            <li>@nuxtjs/eslint-module</li>
            <li>@nuxtjs/google-analytics</li>
          </ul>
          <div class="code-block">
            <pre v-pre>
buildModules: [
  '@nuxtjs/tailwindcss',
  '@nuxtjs/eslint-module'
]</pre>
          </div>
        </div>
      </div>
    </Card>

    <!-- 커스텀 모듈 만들기 -->
    <Card title="커스텀 Module 만들기">
      <p class="description">
        간단한 로컬 모듈을 만들어 Nuxt를 확장할 수 있습니다.
      </p>

      <div class="code-example">
        <h4>modules/my-module.js</h4>
        <pre v-pre>
export default function MyModule(moduleOptions) {
  // this는 ModuleContainer 인스턴스
  const { nuxt } = this

  // 1. 플러그인 추가
  this.addPlugin({
    src: path.resolve(__dirname, 'plugin.js'),
    options: moduleOptions
  })

  // 2. CSS 추가
  this.options.css.push('my-library/dist/style.css')

  // 3. 빌드 설정 확장
  this.extendBuild((config, { isClient, isServer }) => {
    // webpack 설정 수정
    config.resolve.alias['my-alias'] = '/path/to/file'
  })

  // 4. 서버 미들웨어 추가
  this.addServerMiddleware({
    path: '/api',
    handler: '~/server-middleware/api.js'
  })

  // 5. 훅 사용
  nuxt.hook('render:route', (url, result) => {
    console.log(`Rendering: ${url}`)
  })

  nuxt.hook('build:compile', ({ name, compiler }) => {
    console.log(`Compiling: ${name}`)
  })
}

// nuxt.config.js에서 사용
export default {
  modules: [
    ['~/modules/my-module', { option1: 'value' }]
  ]
}</pre>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'ModulesPage',
  head() {
    return {
      title: 'Modules - Nuxt Tutorial'
    }
  },

  data() {
    return {
      loading: false,
      posts: [],
      popularModules: [
        {
          name: '@nuxtjs/axios',
          icon: '🔗',
          description: 'HTTP 클라이언트, API 호출',
          package: 'npm i @nuxtjs/axios',
          features: ['인터셉터', 'baseURL', 'SSR 지원']
        },
        {
          name: '@nuxtjs/auth-next',
          icon: '🔐',
          description: '인증/인가 처리',
          package: 'npm i @nuxtjs/auth-next',
          features: ['JWT', 'OAuth', '미들웨어']
        },
        {
          name: '@nuxtjs/pwa',
          icon: '📱',
          description: 'Progressive Web App',
          package: 'npm i @nuxtjs/pwa',
          features: ['오프라인', '푸시알림', '설치']
        },
        {
          name: '@nuxtjs/tailwindcss',
          icon: '🎨',
          description: 'Tailwind CSS 통합',
          package: 'npm i -D @nuxtjs/tailwindcss',
          features: ['자동 설정', 'JIT', 'PurgeCSS']
        },
        {
          name: '@nuxt/content',
          icon: '📝',
          description: 'Markdown 기반 CMS',
          package: 'npm i @nuxt/content',
          features: ['Markdown', 'YAML', '검색']
        },
        {
          name: '@nuxtjs/i18n',
          icon: '🌍',
          description: '다국어 지원',
          package: 'npm i @nuxtjs/i18n',
          features: ['라우팅', 'SEO', 'lazy 로드']
        }
      ]
    }
  },

  methods: {
    toggleMode() {
      this.$colorMode.preference = this.$colorMode.value === 'dark' ? 'light' : 'dark'
    },

    async fetchPosts() {
      this.loading = true
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        this.posts = await response.json()
      } catch (error) {
        console.error('Failed to fetch posts:', error)
      } finally {
        this.loading = false
      }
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

/* Color Mode Demo */
.color-mode-demo {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
}

.color-mode-demo .label {
  color: #666;
}

.mode-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
}

.mode-badge.light {
  background: #fef3c7;
  color: #92400e;
}

.mode-badge.dark {
  background: #374151;
  color: #fbbf24;
}

/* Comparison Box */
.comparison-box {
  display: flex;
  align-items: stretch;
  gap: 20px;
  margin-top: 20px;
}

.compare-item {
  flex: 1;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-top: 3px solid #00dc82;
}

.compare-item h4 {
  margin: 0 0 15px 0;
  color: #00dc82;
}

.compare-item ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.compare-item li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  color: #555;
}

.compare-item li:last-child {
  border-bottom: none;
}

.vs {
  display: flex;
  align-items: center;
  font-weight: bold;
  color: #999;
  font-size: 18px;
}

/* Steps */
.steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.step {
  display: flex;
  gap: 20px;
}

.step-number {
  width: 40px;
  height: 40px;
  background: #00dc82;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-content h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.code-block pre {
  background: #2c3e50;
  color: #fff;
  padding: 15px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
  overflow-x: auto;
}

/* Modules Grid */
.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.module-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.module-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.module-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.module-icon {
  font-size: 1.5rem;
}

.module-header h4 {
  margin: 0;
  color: #00dc82;
  font-size: 14px;
}

.module-card > p {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.module-card > code {
  display: block;
  background: #2c3e50;
  color: #00dc82;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 11px;
  margin-bottom: 15px;
}

.module-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.feature-tag {
  background: #e8f5e9;
  color: #2e7d32;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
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

.btn:hover:not(:disabled) {
  background: #00b368;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.posts-result {
  margin-top: 15px;
}

.post-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: white;
  border-radius: 4px;
  margin-bottom: 8px;
}

.post-id {
  background: #00dc82;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.post-title {
  color: #2c3e50;
  font-size: 14px;
}

/* Difference Grid */
.difference-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.diff-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-top: 3px solid #00dc82;
}

.diff-card h4 {
  margin: 0 0 5px 0;
  color: #00dc82;
}

.diff-desc {
  margin: 0 0 15px 0;
  color: #666;
  font-size: 14px;
}

.diff-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 15px 0;
}

.diff-card li {
  padding: 6px 0;
  color: #555;
  font-size: 13px;
}

.diff-card li::before {
  content: '• ';
  color: #00dc82;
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
  .comparison-box {
    flex-direction: column;
  }

  .vs {
    justify-content: center;
  }

  .step {
    flex-direction: column;
  }

  .step-number {
    align-self: flex-start;
  }
}
</style>
