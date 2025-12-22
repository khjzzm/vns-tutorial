<template>
  <div>
    <h1>Strapi API 연동</h1>

    <!-- API 호출 방식 -->
    <Card title="API 호출 방식">
      <p class="description">
        Nuxt에서 Strapi API를 호출하는 여러 방법을 알아봅니다.
      </p>

      <div class="method-tabs">
        <button
          v-for="method in methods"
          :key="method.id"
          :class="['tab-btn', { active: activeMethod === method.id }]"
          @click="activeMethod = method.id"
        >
          {{ method.name }}
        </button>
      </div>

      <div class="method-content">
        <!-- $api 플러그인 -->
        <div v-if="activeMethod === 'plugin'">
          <h4>$api 플러그인 사용</h4>
          <p>미리 만들어둔 API 플러그인을 사용</p>
          <pre class="code-block"><code>// plugins/api.js에 정의된 $api 사용
async mounted() {
  const { data } = await this.$api.get('/api/tutorial-posts')
  this.posts = data.data
}

// 파라미터 전달
const { data } = await this.$api.get('/api/tutorial-posts', {
  params: {
    'pagination[page]': 1,
    'pagination[pageSize]': 10,
    'sort[0]': 'createdAt:desc'
  }
})</code></pre>
        </div>

        <!-- @nuxtjs/axios -->
        <div v-if="activeMethod === 'axios'">
          <h4>@nuxtjs/axios 사용</h4>
          <p>Nuxt 공식 HTTP 모듈입니다. <code>$get</code>, <code>$post</code> 등 $ 헬퍼를 사용하면 response.data를 바로 반환합니다.</p>
          <pre class="code-block"><code>// 일반 방식 (response.data 추출 필요)
const response = await this.$axios.get('/api/tutorial-posts')
const posts = response.data.data

// $ 헬퍼 방식 (권장 - data 바로 반환)
const data = await this.$axios.$get('/api/tutorial-posts')
this.posts = data.data

// POST 요청
await this.$axios.$post('/api/tutorial-posts', {
  data: { title: '제목', content: '내용' }
})

// PUT / DELETE
await this.$axios.$put('/api/tutorial-posts/documentId', { data })
await this.$axios.$delete('/api/tutorial-posts/documentId')</code></pre>
          <p class="tip">💡 <strong>Tip:</strong> <code>$axios</code>는 nuxt.config.js의 axios.baseURL을 자동으로 사용합니다.</p>
        </div>

        <!-- fetch API -->
        <div v-if="activeMethod === 'fetch'">
          <h4>fetch API 사용</h4>
          <p>브라우저 내장 fetch API를 직접 사용할 수 있습니다.</p>
          <pre class="code-block"><code>async mounted() {
  const response = await fetch('http://localhost:1337/api/tutorial-posts')
  const { data } = await response.json()
  this.posts = data
}

// POST 요청
await fetch('http://localhost:1337/api/tutorial-posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ data: { title: '제목', content: '내용' } })
})</code></pre>
        </div>

        <!-- asyncData -->
        <div v-if="activeMethod === 'asyncData'">
          <h4>asyncData 사용 (SSR)</h4>
          <p>서버사이드에서 데이터를 미리 가져올 때 사용합니다.</p>
          <pre class="code-block"><code>export default {
  async asyncData({ $api }) {
    try {
      const { data } = await $api.get('/api/tutorial-posts')
      return { posts: data.data }
    } catch (error) {
      return { posts: [], error: error.message }
    }
  }
}

// 또는 $axios 사용 (설치 필요)
async asyncData({ $axios }) {
  const { data } = await $axios.$get('/api/tutorial-posts')
  return { posts: data.data }
}</code></pre>
        </div>
      </div>
    </Card>

    <!-- 게시글 목록 -->
    <Card title="게시글 목록">
      <div class="toolbar">
        <button class="btn" @click="fetchPosts" :disabled="loading">
          {{ loading ? '로딩 중...' : '새로고침' }}
        </button>
        <select v-model="sortBy" @change="fetchPosts" class="select">
          <option value="createdAt:desc">최신순</option>
          <option value="createdAt:asc">오래된순</option>
          <option value="title:asc">제목순</option>
          <option value="views:desc">조회수순</option>
        </select>
        <select v-model="categoryFilter" @change="fetchPosts" class="select">
          <option value="">전체 카테고리</option>
          <option value="general">일반</option>
          <option value="tech">기술</option>
          <option value="life">생활</option>
          <option value="etc">기타</option>
        </select>
      </div>

      <!-- 로딩 상태 -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <span>데이터를 불러오는 중...</span>
      </div>

      <!-- 에러 상태 -->
      <div v-else-if="error" class="error-state">
        <span class="error-icon">⚠️</span>
        <p>{{ error }}</p>
        <button class="btn btn-sm" @click="fetchPosts">다시 시도</button>
      </div>

      <!-- 빈 상태 -->
      <div v-else-if="posts.length === 0" class="empty-state">
        <span class="empty-icon">📭</span>
        <p>게시글이 없습니다.</p>
        <nuxt-link to="/strapi/crud" class="btn">첫 게시글 작성하기</nuxt-link>
      </div>

      <!-- 게시글 리스트 -->
      <div v-else class="post-list">
        <div v-for="post in posts" :key="post.documentId" class="post-item">
          <div class="post-header">
            <span :class="['category-badge', post.category]">
              {{ getCategoryLabel(post.category) }}
            </span>
            <span class="post-date">
              {{ $formatDate(post.createdAt, 'datetime') }}
            </span>
          </div>
          <h3 class="post-title">{{ post.title }}</h3>
          <p class="post-content">{{ truncate(post.content, 100) }}</p>
          <div class="post-footer">
            <span class="author">👤 {{ post.author }}</span>
            <span class="views">👁️ {{ post.views || 0 }}</span>
            <span class="post-id">ID: {{ post.id }}</span>
          </div>
        </div>
      </div>

      <!-- 페이지네이션 -->
      <div v-if="pagination.pageCount > 1" class="pagination">
        <button
          class="page-btn"
          :disabled="pagination.page <= 1"
          @click="goToPage(pagination.page - 1)"
        >
          ← 이전
        </button>
        <span class="page-info">
          {{ pagination.page }} / {{ pagination.pageCount }}
        </span>
        <button
          class="page-btn"
          :disabled="pagination.page >= pagination.pageCount"
          @click="goToPage(pagination.page + 1)"
        >
          다음 →
        </button>
      </div>
    </Card>

    <!-- Strapi API 응답 구조 -->
    <Card title="Strapi v5 API 응답 구조">
      <p class="description">
        Strapi v5는 REST API 응답이 특정 구조를 따릅니다.
      </p>

      <div class="response-example">
        <h4>목록 조회 응답</h4>
        <pre class="code-block"><code>{
  "data": [
    {
      "id": 1,
      "documentId": "abc123xyz",
      "title": "첫 번째 글",
      "content": "내용...",
      "author": "홍길동",
      "views": 10,
      "category": "tech",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "publishedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 1
    }
  }
}</code></pre>

        <h4>단일 조회 응답</h4>
        <pre class="code-block"><code>{
  "data": {
    "id": 1,
    "documentId": "abc123xyz",
    "title": "제목",
    "content": "내용",
    ...
  },
  "meta": {}
}</code></pre>
      </div>
    </Card>

    <!-- 쿼리 파라미터 -->
    <Card title="유용한 쿼리 파라미터">
      <div class="param-grid">
        <div class="param-item">
          <h4>정렬 (Sort)</h4>
          <code>?sort[0]=createdAt:desc</code>
          <p>여러 필드: <code>?sort[0]=views:desc&sort[1]=title:asc</code></p>
        </div>
        <div class="param-item">
          <h4>필터 (Filter)</h4>
          <code>?filters[category][$eq]=tech</code>
          <p>포함: <code>?filters[title][$contains]=Vue</code></p>
        </div>
        <div class="param-item">
          <h4>페이지네이션</h4>
          <code>?pagination[page]=1&pagination[pageSize]=10</code>
          <p>전체: <code>?pagination[limit]=-1</code></p>
        </div>
        <div class="param-item">
          <h4>필드 선택</h4>
          <code>?fields[0]=title&fields[1]=content</code>
          <p>특정 필드만 가져오기</p>
        </div>
      </div>
    </Card>

    <!-- 현재 요청 정보 -->
    <Card title="마지막 API 요청">
      <div class="request-info">
        <div class="info-row">
          <span class="label">URL:</span>
          <code>{{ lastRequestUrl }}</code>
        </div>
        <div class="info-row">
          <span class="label">응답 시간:</span>
          <span>{{ responseTime }}ms</span>
        </div>
        <div class="info-row">
          <span class="label">총 개수:</span>
          <span>{{ pagination.total }}개</span>
        </div>
      </div>
    </Card>

    <!-- 다음 단계 -->
    <Card title="다음 단계">
      <div class="next-steps">
        <nuxt-link to="/strapi/crud" class="step-link">
          <span class="step-number">→</span>
          <div class="step-content">
            <h4>CRUD 구현</h4>
            <p>생성, 수정, 삭제 기능 구현하기</p>
          </div>
        </nuxt-link>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'StrapiApiPage',
  head() {
    return {
      title: 'API 연동 - Strapi Tutorial'
    }
  },

  data() {
    return {
      activeMethod: 'plugin',
      methods: [
        { id: 'plugin', name: '$api 플러그인' },
        { id: 'axios', name: '@nuxtjs/axios' },
        { id: 'fetch', name: 'fetch API' },
        { id: 'asyncData', name: 'asyncData' }
      ],
      posts: [],
      loading: false,
      error: null,
      sortBy: 'createdAt:desc',
      categoryFilter: '',
      pagination: {
        page: 1,
        pageSize: 10,
        pageCount: 1,
        total: 0
      },
      lastRequestUrl: '',
      responseTime: 0
    }
  },

  computed: {
    strapiUrl() {
      // baseURL에서 /api suffix 제거 (중복 방지)
      const baseURL = this.$api?.config?.baseURL || 'http://localhost:1337'
      return baseURL.replace(/\/api\/?$/, '')
    }
  },

  mounted() {
    this.fetchPosts()
  },

  methods: {
    async fetchPosts() {
      this.loading = true
      this.error = null
      const startTime = Date.now()

      try {
        // 쿼리 파라미터 구성
        const params = {
          'pagination[page]': this.pagination.page,
          'pagination[pageSize]': this.pagination.pageSize,
          'sort[0]': this.sortBy
        }

        if (this.categoryFilter) {
          params['filters[category][$eq]'] = this.categoryFilter
        }

        // URL 기록
        const queryString = new URLSearchParams(params).toString()
        this.lastRequestUrl = `${this.strapiUrl}/api/tutorial-posts?${queryString}`

        // API 호출
        const response = await this.$api.get('/api/tutorial-posts', { params })

        this.posts = response.data || []
        if (response.meta?.pagination) {
          this.pagination = { ...this.pagination, ...response.meta.pagination }
        }

        this.responseTime = Date.now() - startTime
      } catch (err) {
        console.error('API 호출 실패:', err)
        this.error = err.message || 'API 호출에 실패했습니다. Strapi가 실행 중인지 확인하세요.'
        this.responseTime = Date.now() - startTime
      } finally {
        this.loading = false
      }
    },

    goToPage(page) {
      this.pagination.page = page
      this.fetchPosts()
    },

    truncate(text, length) {
      if (!text) return ''
      return text.length > length ? text.substring(0, length) + '...' : text
    },

    getCategoryLabel(category) {
      const labels = {
        general: '일반',
        tech: '기술',
        life: '생활',
        etc: '기타'
      }
      return labels[category] || category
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

/* Method Tabs */
.method-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid #eee;
  padding-bottom: 10px;
}

.tab-btn {
  padding: 10px 20px;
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

.method-content {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.method-content h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.method-content p {
  color: #666;
  margin-bottom: 15px;
}

.method-content .tip {
  margin-top: 15px;
  padding: 10px 15px;
  background: #e8f5e9;
  border-radius: 6px;
  font-size: 13px;
  color: #2e7d32;
}

/* Code Block */
.code-block {
  background: #2c3e50;
  color: #a8e6cf;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.5;
}

.code-block code {
  font-family: 'Monaco', 'Consolas', monospace;
}

/* Toolbar */
.toolbar {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 20px;
  background: #8e75ff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn:hover:not(:disabled) {
  background: #7c5ce7;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.select {
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: white;
}

/* States */
.loading-state,
.error-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #8e75ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-icon,
.empty-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.error-state {
  color: #dc3545;
}

.empty-state {
  color: #666;
}

/* Post List */
.post-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.post-item {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #8e75ff;
  transition: transform 0.2s;
}

.post-item:hover {
  transform: translateX(5px);
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.category-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.category-badge.general { background: #e3f2fd; color: #1976d2; }
.category-badge.tech { background: #e8f5e9; color: #388e3c; }
.category-badge.life { background: #fff3e0; color: #f57c00; }
.category-badge.etc { background: #f3e5f5; color: #7b1fa2; }

.post-date {
  color: #999;
  font-size: 13px;
}

.post-title {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 18px;
}

.post-content {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
  margin: 0 0 15px 0;
}

.post-footer {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #999;
}

.post-id {
  margin-left: auto;
  font-family: monospace;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.page-btn {
  padding: 8px 16px;
  background: #f8f9fa;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn:hover:not(:disabled) {
  background: #8e75ff;
  color: white;
  border-color: #8e75ff;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  color: #666;
  font-size: 14px;
}

/* Response Example */
.response-example h4 {
  margin: 20px 0 10px 0;
  color: #2c3e50;
  font-size: 14px;
}

.response-example h4:first-child {
  margin-top: 0;
}

/* Param Grid */
.param-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.param-item {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.param-item h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 14px;
}

.param-item code {
  display: block;
  background: #2c3e50;
  color: #a8e6cf;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 10px;
}

.param-item p {
  margin: 0;
  color: #666;
  font-size: 13px;
}

.param-item p code {
  display: inline;
  padding: 2px 6px;
  margin: 0;
}

/* Request Info */
.request-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-row .label {
  color: #666;
  min-width: 80px;
}

.info-row code {
  background: #f8f9fa;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  word-break: break-all;
}

/* Next Steps */
.next-steps {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.step-link {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.step-link:hover {
  border-color: #8e75ff;
  transform: translateX(5px);
}

.step-number {
  font-size: 24px;
  color: #8e75ff;
}

.step-content h4 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.step-content p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .method-tabs {
    flex-wrap: wrap;
  }

  .toolbar {
    flex-direction: column;
  }

  .post-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .post-footer {
    flex-wrap: wrap;
  }
}
</style>
