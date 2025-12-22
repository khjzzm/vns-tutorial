<template>
  <div>
    <h1>@nuxtjs/axios</h1>

    <Card title="@nuxtjs/axios 모듈이란?">
      <p class="description">
        Nuxt.js 공식 HTTP 클라이언트 모듈입니다.<br>
        <code>this.$axios</code>로 어디서든 API를 호출할 수 있습니다.
      </p>

      <div class="features">
        <div class="feature-item">
          <span class="icon">🔧</span>
          <div>
            <strong>자동 설정</strong>
            <p>baseURL, 인터셉터 자동 구성</p>
          </div>
        </div>
        <div class="feature-item">
          <span class="icon">🔄</span>
          <div>
            <strong>SSR 지원</strong>
            <p>서버/클라이언트 양쪽에서 동작</p>
          </div>
        </div>
        <div class="feature-item">
          <span class="icon">📦</span>
          <div>
            <strong>$ 헬퍼</strong>
            <p>$get, $post로 data 바로 반환</p>
          </div>
        </div>
      </div>
    </Card>

    <Card title="설치 및 설정">
      <div class="code-block">
        <h4>1. 설치</h4>
        <pre>npm install @nuxtjs/axios</pre>
      </div>

      <div class="code-block">
        <h4>2. nuxt.config.js 설정</h4>
        <pre v-pre>
export default {
  modules: [
    '@nuxtjs/axios'
  ],

  axios: {
    baseURL: 'http://localhost:1337'
  }
}</pre>
      </div>
    </Card>

    <Card title="사용 방법 비교">
      <div class="method-compare">
        <div class="method">
          <h4>일반 axios</h4>
          <pre v-pre>
// response.data 추출 필요
const response = await this.$axios.get('/api/tutorial-posts')
const tutorials = response.data</pre>
        </div>
        <div class="method recommended">
          <h4>$ 헬퍼 (권장)</h4>
          <pre v-pre>
// data 바로 반환
const tutorials = await this.$axios.$get('/api/tutorial-posts')</pre>
        </div>
      </div>
    </Card>

    <Card title="실제 예제: 튜토리얼 조회">
      <div class="demo-box">
        <div class="button-group">
          <button class="btn" :disabled="loading" @click="fetchTutorials">
            {{ loading ? '로딩 중...' : '튜토리얼 불러오기' }}
          </button>
          <button class="btn btn-secondary" @click="clearTutorials">
            초기화
          </button>
        </div>

        <div v-if="error" class="error-box">
          {{ error }}
        </div>

        <div v-else-if="tutorials.length" class="posts-list">
          <div v-for="item in tutorials" :key="item.id" class="post-item">
            <h4>{{ item.title }}</h4>
            <p>{{ item.description }}</p>
          </div>
        </div>

        <div v-else class="empty-state">
          버튼을 클릭하여 튜토리얼을 불러오세요
        </div>
      </div>

      <div class="code-block">
        <h4>코드</h4>
        <pre v-pre>
async fetchTutorials() {
  this.loading = true
  try {
    // $get은 response.data를 바로 반환
    const data = await this.$axios.$get('/api/tutorial-posts')
    this.tutorials = data.data || []
  } catch (error) {
    this.error = error.message
  }
  this.loading = false
}</pre>
      </div>
    </Card>

    <Card title="다양한 요청 메서드">
      <div class="methods-table">
        <table>
          <thead>
            <tr>
              <th>메서드</th>
              <th>일반</th>
              <th>$ 헬퍼</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>GET</td>
              <td><code>this.$axios.get(url)</code></td>
              <td><code>this.$axios.$get(url)</code></td>
            </tr>
            <tr>
              <td>POST</td>
              <td><code>this.$axios.post(url, data)</code></td>
              <td><code>this.$axios.$post(url, data)</code></td>
            </tr>
            <tr>
              <td>PUT</td>
              <td><code>this.$axios.put(url, data)</code></td>
              <td><code>this.$axios.$put(url, data)</code></td>
            </tr>
            <tr>
              <td>DELETE</td>
              <td><code>this.$axios.delete(url)</code></td>
              <td><code>this.$axios.$delete(url)</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <Card title="asyncData에서 사용">
      <p class="description">
        페이지 컴포넌트에서 <code>asyncData</code>를 사용하면 SSR로 데이터를 가져옵니다.
      </p>

      <div class="code-block">
        <pre v-pre>
export default {
  // asyncData는 페이지 컴포넌트에서만 사용 가능
  async asyncData({ $axios }) {
    const data = await $axios.$get('/api/tutorial-posts')
    return { tutorials: data.data }
  }
}

// SEO가 필요한 페이지에서 유용!
// - 서버에서 데이터를 가져와 HTML에 포함
// - 검색 엔진이 콘텐츠를 읽을 수 있음</pre>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'AxiosPage',
  head() {
    return {
      title: '@nuxtjs/axios - Nuxt Tutorial'
    }
  },
  data() {
    return {
      tutorials: [],
      loading: false,
      error: null
    }
  },
  methods: {
    async fetchTutorials() {
      this.loading = true
      this.error = null

      try {
        // $get은 response.data를 바로 반환
        const data = await this.$axios.$get('/api/tutorial-posts')
        this.tutorials = data.data || []
      } catch (error) {
        this.error = 'API 호출 실패: ' + error.message
      }

      this.loading = false
    },
    clearTutorials() {
      this.tutorials = []
      this.error = null
    }
  }
}
</script>

<style scoped>
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.feature-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid #42b883;
}

.feature-item .icon {
  font-size: 24px;
}

.feature-item strong {
  display: block;
  margin-bottom: 5px;
  color: #2c3e50;
}

.feature-item p {
  margin: 0;
  font-size: 13px;
  color: #666;
}

.method-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.method h4 {
  margin: 0 0 10px 0;
  color: #666;
}

.method.recommended {
  position: relative;
}

.method.recommended::before {
  content: '추천';
  position: absolute;
  top: -8px;
  right: 10px;
  background: #42b883;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
}

.method.recommended h4 {
  color: #42b883;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  background: #42b883;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

.btn:hover:not(:disabled) {
  background: #3aa876;
}

.btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.btn-secondary {
  background: #95a5a6;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

.error-box {
  padding: 15px;
  background: #ffebee;
  border-left: 3px solid #e74c3c;
  border-radius: 4px;
  color: #c0392b;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.post-item {
  padding: 15px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.post-item h4 {
  margin: 0 0 8px 0;
  color: #2c3e50;
}

.post-item p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.empty-state {
  padding: 40px;
  text-align: center;
  color: #999;
  background: #fff;
  border-radius: 8px;
  border: 2px dashed #ddd;
}

.methods-table {
  overflow-x: auto;
}

.methods-table table {
  width: 100%;
  border-collapse: collapse;
}

.methods-table th,
.methods-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.methods-table th {
  background: #f8f9fa;
}

.code-block {
  margin-bottom: 20px;
}

.code-block h4 {
  color: #42b883;
  margin-bottom: 10px;
}

.code-block pre {
  margin: 0;
}

@media (max-width: 768px) {
  .method-compare {
    grid-template-columns: 1fr;
  }
}

/* 다크모드 */
html.dark .feature-item {
  background: #27272a;
}

html.dark .feature-item strong {
  color: #e4e4e7;
}

html.dark .feature-item p {
  color: #a1a1aa;
}

html.dark .method h4 {
  color: #a1a1aa;
}

html.dark .post-item {
  background: #27272a;
  border-color: #3f3f46;
}

html.dark .post-item h4 {
  color: #e4e4e7;
}

html.dark .post-item p {
  color: #a1a1aa;
}

html.dark .empty-state {
  background: #27272a;
  border-color: #3f3f46;
  color: #71717a;
}

html.dark .methods-table th {
  background: #27272a;
}
</style>
