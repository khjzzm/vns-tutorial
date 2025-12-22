<template>
  <div>
    <h1>Plugins (실제 동작!)</h1>

    <!-- 개념 설명 -->
    <Card title="Plugin이란?">
      <p class="description">
        Plugin은 Vue 인스턴스가 생성되기 전에 실행되는 JavaScript 파일입니다.<br>
        이 사이트에는 4개의 플러그인이 실제로 적용되어 있습니다!
      </p>

      <div class="plugin-list">
        <div class="plugin-badge">$toast</div>
        <div class="plugin-badge">$formatDate</div>
        <div class="plugin-badge">$api</div>
        <div class="plugin-badge">filters</div>
      </div>
    </Card>

    <!-- $toast 실습 -->
    <Card title="$toast 플러그인 (실제 동작!)">
      <p class="description">
        토스트 알림을 표시하는 클라이언트 전용 플러그인입니다.<br>
        버튼을 클릭해서 실제로 동작하는지 확인하세요!
      </p>

      <div class="demo-box">
        <h4>토스트 알림 테스트</h4>
        <div class="toast-buttons">
          <button class="btn success" @click="$toast.success('저장되었습니다!')">
            성공 토스트
          </button>
          <button class="btn error" @click="$toast.error('오류가 발생했습니다.')">
            에러 토스트
          </button>
          <button class="btn warning" @click="$toast.warning('주의가 필요합니다.')">
            경고 토스트
          </button>
          <button class="btn info" @click="$toast.info('새로운 알림이 있습니다.')">
            정보 토스트
          </button>
        </div>
      </div>

      <div class="code-example">
        <h4>plugins/toast.client.js 사용법</h4>
        <pre v-pre>
// 컴포넌트에서 사용
this.$toast.success('저장되었습니다!')
this.$toast.error('오류가 발생했습니다.')
this.$toast.warning('주의가 필요합니다.')
this.$toast.info('새로운 알림이 있습니다.')

// 지속 시간 설정 (ms)
this.$toast.success('5초간 표시', 5000)</pre>
      </div>
    </Card>

    <!-- $formatDate 실습 -->
    <Card title="$formatDate 플러그인 (실제 동작!)">
      <p class="description">
        날짜를 다양한 형식으로 포맷팅하는 플러그인입니다.
      </p>

      <div class="demo-box">
        <h4>날짜 포맷 예제</h4>
        <div class="format-grid">
          <div class="format-item">
            <span class="label">default:</span>
            <span class="value">{{ $formatDate(now, 'default') }}</span>
          </div>
          <div class="format-item">
            <span class="label">long:</span>
            <span class="value">{{ $formatDate(now, 'long') }}</span>
          </div>
          <div class="format-item">
            <span class="label">full:</span>
            <span class="value">{{ $formatDate(now, 'full') }}</span>
          </div>
          <div class="format-item">
            <span class="label">short:</span>
            <span class="value">{{ $formatDate(now, 'short') }}</span>
          </div>
          <div class="format-item">
            <span class="label">time:</span>
            <span class="value">{{ $formatDate(now, 'time') }}</span>
          </div>
          <div class="format-item">
            <span class="label">datetime:</span>
            <span class="value">{{ $formatDate(now, 'datetime') }}</span>
          </div>
          <div class="format-item">
            <span class="label">relative:</span>
            <span class="value">{{ $formatDate(pastDate, 'relative') }}</span>
          </div>
          <div class="format-item">
            <span class="label">dash:</span>
            <span class="value">{{ $formatDate(now, 'dash') }}</span>
          </div>
        </div>
      </div>

      <div class="code-example">
        <h4>plugins/format-date.js 사용법</h4>
        <pre v-pre>
// 컴포넌트에서 사용
this.$formatDate(new Date(), 'long')
// → 2024년 1월 15일

this.$formatDate(date, 'relative')
// → 3일 전

this.$formatDate(date, 'dash')
// → 2024-01-15</pre>
      </div>
    </Card>

    <!-- 전역 필터 실습 -->
    <Card title="전역 필터 (실제 동작!)">
      <p class="description">
        Vue 2의 필터 기능을 사용해서 템플릿에서 값을 변환합니다.<br>
        <code v-pre>{{ value | filterName }}</code> 형식으로 사용합니다.
      </p>

      <div class="demo-box">
        <h4>필터 예제</h4>
        <div class="filter-grid">
          <div class="filter-item">
            <span class="label">currency:</span>
            <span class="code-inline" v-pre>{{ 15000 | currency }}</span>
            <span class="value">{{ 15000 | currency }}</span>
          </div>
          <div class="filter-item">
            <span class="label">number:</span>
            <span class="code-inline" v-pre>{{ 1234567 | number }}</span>
            <span class="value">{{ 1234567 | number }}</span>
          </div>
          <div class="filter-item">
            <span class="label">percent:</span>
            <span class="code-inline" v-pre>{{ 0.156 | percent }}</span>
            <span class="value">{{ 0.156 | percent }}</span>
          </div>
          <div class="filter-item">
            <span class="label">truncate:</span>
            <span class="code-inline" v-pre>{{ text | truncate(15) }}</span>
            <span class="value">{{ longText | truncate(15) }}</span>
          </div>
          <div class="filter-item">
            <span class="label">phone:</span>
            <span class="code-inline" v-pre>{{ '01012345678' | phone }}</span>
            <span class="value">{{ '01012345678' | phone }}</span>
          </div>
          <div class="filter-item">
            <span class="label">fileSize:</span>
            <span class="code-inline" v-pre>{{ 1536000 | fileSize }}</span>
            <span class="value">{{ 1536000 | fileSize }}</span>
          </div>
          <div class="filter-item">
            <span class="label">mask (email):</span>
            <span class="code-inline" v-pre>{{ email | mask('email') }}</span>
            <span class="value">{{ 'user@example.com' | mask('email') }}</span>
          </div>
          <div class="filter-item">
            <span class="label">mask (name):</span>
            <span class="code-inline" v-pre>{{ '홍길동' | mask('name') }}</span>
            <span class="value">{{ '홍길동' | mask('name') }}</span>
          </div>
        </div>
      </div>

      <div class="code-example">
        <h4>plugins/filters.js 사용법</h4>
        <pre v-pre>
&lt;template&gt;
  &lt;!-- 화폐 --&gt;
  &lt;span&gt;{{ price | currency }}&lt;/span&gt;

  &lt;!-- 날짜 --&gt;
  &lt;span&gt;{{ createdAt | date('long') }}&lt;/span&gt;

  &lt;!-- 전화번호 --&gt;
  &lt;span&gt;{{ phone | phone }}&lt;/span&gt;

  &lt;!-- 파일 크기 --&gt;
  &lt;span&gt;{{ file.size | fileSize }}&lt;/span&gt;

  &lt;!-- 마스킹 --&gt;
  &lt;span&gt;{{ email | mask('email') }}&lt;/span&gt;
&lt;/template&gt;</pre>
      </div>
    </Card>

    <!-- $api 플러그인 -->
    <Card title="$api 플러그인 (Strapi 연동용)">
      <p class="description">
        Strapi API 연동을 위한 HTTP 클라이언트입니다.<br>
        Strapi 서버가 실행 중이면 아래에서 테스트할 수 있습니다.
      </p>

      <div class="demo-box">
        <h4>API 테스트</h4>
        <div class="api-info">
          <span class="label">Base URL:</span>
          <code>{{ apiBaseUrl }}</code>
        </div>

        <div class="api-buttons">
          <button class="btn" @click="testApi">
            GET /posts 테스트
          </button>
          <button class="btn secondary" @click="clearApiResult">
            결과 지우기
          </button>
        </div>

        <div v-if="apiResult" class="api-result" :class="{ error: !apiResult.success }">
          <pre>{{ JSON.stringify(apiResult, null, 2) }}</pre>
        </div>

        <p class="hint">
          * Strapi 서버가 http://localhost:1337에서 실행 중이어야 합니다.
        </p>
      </div>

      <div class="code-example">
        <h4>plugins/api.js 사용법</h4>
        <pre v-pre>
// GET 요청
const result = await this.$api.get('/posts')
if (result.success) {
  this.posts = result.data
}

// POST 요청 (Strapi v5 형식)
const result = await this.$api.post('/posts', {
  data: {
    title: '제목',
    content: '내용'
  }
})

// PUT 요청
await this.$api.put('/posts/1', {
  data: { title: '수정된 제목' }
})

// DELETE 요청
await this.$api.delete('/posts/1')

// 파일 업로드
await this.$api.upload(file, {
  ref: 'post',
  refId: 1,
  field: 'image'
})

// 인증
await this.$api.auth.login('email', 'password')
await this.$api.auth.logout()</pre>
      </div>
    </Card>

    <!-- 현재 적용된 플러그인 목록 -->
    <Card title="nuxt.config.js 설정">
      <div class="code-example">
        <pre v-pre>
export default {
  plugins: [
    // 전역 필터 (서버 + 클라이언트)
    '~/plugins/filters',

    // 날짜 포맷터 (서버 + 클라이언트)
    '~/plugins/format-date',

    // API 헬퍼 (서버 + 클라이언트, Strapi 연동용)
    '~/plugins/api',

    // 토스트 알림 (클라이언트 전용)
    '~/plugins/toast.client'
  ],

  env: {
    STRAPI_URL: process.env.STRAPI_URL || 'http://localhost:1337'
  }
}</pre>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'PluginsPage',
  head() {
    return {
      title: 'Plugins - Nuxt Tutorial'
    }
  },

  data() {
    return {
      now: new Date(),
      pastDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3일 전
      longText: '이것은 아주 긴 텍스트입니다. 잘릴 예정입니다.',
      apiResult: null
    }
  },

  computed: {
    apiBaseUrl() {
      return this.$api?.config?.baseURL || 'http://localhost:1337'
    }
  },

  methods: {
    async testApi() {
      this.$toast.info('API 요청 중...')

      // JSONPlaceholder로 테스트 (Strapi가 없어도 동작)
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
        const data = await response.json()

        this.apiResult = {
          success: true,
          message: 'JSONPlaceholder API 응답 (Strapi 대신 테스트용)',
          data: data
        }

        this.$toast.success('API 호출 성공!')
      } catch (error) {
        this.apiResult = {
          success: false,
          message: error.message
        }
        this.$toast.error('API 호출 실패')
      }
    },

    clearApiResult() {
      this.apiResult = null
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

/* Plugin List */
.plugin-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 15px;
}

.plugin-badge {
  background: linear-gradient(135deg, #00dc82, #35495e);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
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

/* Toast Buttons */
.toast-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: white;
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.btn.success { background: #4caf50; }
.btn.error { background: #f44336; }
.btn.warning { background: #ff9800; }
.btn.info { background: #2196f3; }
.btn.secondary { background: #6c757d; }

/* Format Grid */
.format-grid,
.filter-grid {
  display: grid;
  gap: 10px;
}

.format-item,
.filter-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: white;
  border-radius: 4px;
}

.format-item .label,
.filter-item .label {
  min-width: 80px;
  color: #666;
  font-weight: 500;
}

.format-item .value,
.filter-item .value {
  color: #00dc82;
  font-weight: bold;
  font-family: 'Consolas', monospace;
}

.filter-item .code-inline {
  background: #2c3e50;
  color: #fff;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-family: 'Consolas', monospace;
}

/* API */
.api-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
}

.api-info .label {
  color: #666;
}

.api-info code {
  background: #2c3e50;
  color: #00dc82;
  padding: 4px 10px;
  border-radius: 4px;
}

.api-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.api-result {
  background: white;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 15px;
  border-left: 4px solid #00dc82;
}

.api-result.error {
  border-left-color: #f44336;
}

.api-result pre {
  margin: 0;
  font-size: 12px;
  background: transparent;
  color: #2c3e50;
  padding: 0;
  max-height: 300px;
  overflow: auto;
}

.hint {
  font-size: 12px;
  color: #999;
  margin: 0;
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
  .toast-buttons,
  .api-buttons {
    flex-direction: column;
  }

  .filter-item {
    flex-wrap: wrap;
  }

  .filter-item .code-inline {
    order: 3;
    width: 100%;
    margin-top: 5px;
  }
}
</style>
