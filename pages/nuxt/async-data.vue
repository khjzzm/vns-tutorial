<template>
  <div>
    <h1>asyncData & fetch</h1>

    <!-- 개념 설명 -->
    <Card title="SSR 데이터 페칭이란?">
      <p class="description">
        Nuxt에서는 서버에서 데이터를 미리 가져와서 HTML에 포함시킬 수 있습니다.<br>
        이렇게 하면 SEO가 좋아지고, 초기 로딩 속도가 빨라집니다.
      </p>

      <div class="comparison">
        <div class="compare-item">
          <h4>asyncData</h4>
          <ul>
            <li>페이지 컴포넌트에서만 사용</li>
            <li><code>this</code> 접근 불가</li>
            <li>반환값이 data에 병합됨</li>
            <li>서버 & 클라이언트 실행</li>
          </ul>
        </div>
        <div class="compare-item">
          <h4>fetch</h4>
          <ul>
            <li>모든 컴포넌트에서 사용</li>
            <li><code>this</code> 접근 가능</li>
            <li>직접 data 수정</li>
            <li>서버 & 클라이언트 실행</li>
          </ul>
        </div>
      </div>
    </Card>

    <!-- asyncData 예제 -->
    <Card title="asyncData 예제">
      <p class="description">
        이 페이지는 <code>asyncData</code>로 데이터를 가져왔습니다.
        페이지 소스 보기(Ctrl+U)에서 데이터가 HTML에 포함된 것을 확인하세요!
      </p>

      <div class="demo-box">
        <h4>가져온 게시물 (JSONPlaceholder API)</h4>
        <div class="post-list">
          <div v-for="post in posts" :key="post.id" class="post-item">
            <span class="post-id">#{{ post.id }}</span>
            <span class="post-title">{{ post.title }}</span>
          </div>
        </div>
        <p class="meta">
          데이터 로드 시점: <strong>{{ loadedAt }}</strong>
          <span class="badge">{{ isServer ? '서버' : '클라이언트' }}</span>
        </p>
      </div>

      <div class="code-example">
        <h4>코드</h4>
        <pre v-pre>
export default {
  // asyncData: 페이지 렌더링 전에 실행
  async asyncData({ $axios }) {
    // this 사용 불가! context 객체 사용
    const posts = await $axios.$get(
      'https://jsonplaceholder.typicode.com/posts?_limit=5'
    )

    // 반환값이 data()에 병합됨
    return {
      posts,
      loadedAt: new Date().toLocaleTimeString(),
      isServer: process.server
    }
  },

  data() {
    return {
      // asyncData 반환값과 병합됨
      localData: 'hello'
    }
  }
}</pre>
      </div>
    </Card>

    <!-- fetch 예제 -->
    <Card title="fetch 예제">
      <p class="description">
        <code>fetch</code>는 <code>this</code>에 접근할 수 있고,
        <code>$fetchState</code>로 로딩 상태를 관리합니다.
      </p>

      <div class="demo-box">
        <div class="fetch-controls">
          <button class="btn" @click="$fetch()">
            다시 가져오기
          </button>
          <span v-if="$fetchState.pending" class="loading">로딩 중...</span>
          <span v-if="$fetchState.error" class="error">에러 발생!</span>
        </div>

        <h4>사용자 목록</h4>
        <div v-if="!$fetchState.pending" class="user-list">
          <div v-for="user in users" :key="user.id" class="user-item">
            <div class="user-avatar">{{ user.name.charAt(0) }}</div>
            <div class="user-info">
              <strong>{{ user.name }}</strong>
              <span>{{ user.email }}</span>
            </div>
          </div>
        </div>
        <div v-else class="skeleton">
          <div class="skeleton-item" v-for="i in 3" :key="i"></div>
        </div>
      </div>

      <div class="code-example">
        <h4>코드</h4>
        <pre v-pre>
export default {
  data() {
    return {
      users: []
    }
  },

  // fetch: this 접근 가능
  async fetch() {
    // this로 직접 data 수정
    this.users = await this.$axios.$get(
      'https://jsonplaceholder.typicode.com/users?_limit=3'
    )
  },

  // fetch 옵션
  fetchOnServer: true,  // SSR에서 실행 (기본값: true)
  fetchDelay: 200,      // 로딩 표시 딜레이

  // 템플릿에서 로딩 상태 사용
  // $fetchState.pending - 로딩 중
  // $fetchState.error - 에러 발생
  // $fetchState.timestamp - 마지막 fetch 시간
}</pre>
      </div>
    </Card>

    <!-- 언제 뭘 쓰나 -->
    <Card title="언제 뭘 쓰나?">
      <div class="use-cases">
        <div class="use-case">
          <h4>asyncData 사용</h4>
          <ul>
            <li>SEO가 중요한 페이지</li>
            <li>페이지 데이터를 미리 로드</li>
            <li>URL 파라미터로 데이터 조회</li>
          </ul>
          <code>예: 블로그 글, 상품 상세</code>
        </div>
        <div class="use-case">
          <h4>fetch 사용</h4>
          <ul>
            <li>컴포넌트 단위 데이터</li>
            <li>로딩 상태 표시 필요</li>
            <li>새로고침 버튼 제공</li>
          </ul>
          <code>예: 댓글 목록, 실시간 데이터</code>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'AsyncDataPage',
  head() {
    return {
      title: 'asyncData & fetch - Nuxt Tutorial'
    }
  },

  // asyncData: 페이지 렌더링 전에 실행
  async asyncData() {
    // 실제로는 $axios를 사용하지만, 여기서는 fetch API 사용
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5'
      )
      const posts = await response.json()

      return {
        posts,
        loadedAt: new Date().toLocaleTimeString(),
        isServer: process.server
      }
    } catch (error) {
      return {
        posts: [],
        loadedAt: new Date().toLocaleTimeString(),
        isServer: process.server
      }
    }
  },

  data() {
    return {
      users: []
    }
  },

  // fetch: this 접근 가능
  async fetch() {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users?_limit=3'
      )
      this.users = await response.json()
    } catch (error) {
      console.error('fetch error:', error)
    }
  },

  fetchOnServer: true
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

code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e74c3c;
}

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 20px;
}

.compare-item {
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
}

.compare-item li:last-child {
  border-bottom: none;
}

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

.post-list {
  margin-bottom: 15px;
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

.meta {
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 10px;
}

.badge {
  background: #00dc82;
  color: white;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.fetch-controls {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.btn {
  padding: 8px 16px;
  background: #00dc82;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn:hover {
  background: #00b368;
}

.loading {
  color: #f39c12;
}

.error {
  color: #e74c3c;
}

.user-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: white;
  border-radius: 8px;
}

.user-avatar {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #00dc82, #35495e);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-info strong {
  color: #2c3e50;
}

.user-info span {
  color: #666;
  font-size: 13px;
}

.skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-item {
  height: 75px;
  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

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
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
}

.use-cases {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.use-case {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.use-case h4 {
  margin: 0 0 15px 0;
  color: #00dc82;
}

.use-case ul {
  list-style: none;
  padding: 0;
  margin: 0 0 15px 0;
}

.use-case li {
  padding: 6px 0;
}

.use-case li::before {
  content: '✓ ';
  color: #00dc82;
}

.use-case code {
  display: block;
  background: #e8f5e9;
  padding: 10px;
  border-radius: 4px;
  font-size: 13px;
}

@media (max-width: 768px) {
  .comparison,
  .use-cases {
    grid-template-columns: 1fr;
  }
}
</style>
