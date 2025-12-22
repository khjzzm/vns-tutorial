<template>
  <div>
    <h1>Strapi 소개</h1>

    <!-- Strapi란? -->
    <Card title="Strapi란?">
      <p class="description">
        Strapi는 오픈소스 <strong>헤드리스 CMS</strong>입니다.<br>
        백엔드 API를 빠르게 구축하고, 콘텐츠를 관리할 수 있는 관리자 패널을 제공합니다.
      </p>

      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon">🚀</span>
          <h4>빠른 API 생성</h4>
          <p>콘텐츠 타입 정의만으로 REST/GraphQL API 자동 생성</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🎨</span>
          <h4>관리자 패널</h4>
          <p>직관적인 UI로 콘텐츠 CRUD 및 미디어 관리</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🔐</span>
          <h4>인증/권한</h4>
          <p>사용자 관리, 역할 기반 접근 제어 내장</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon">🔌</span>
          <h4>플러그인 시스템</h4>
          <p>이메일, 업로드, i18n 등 다양한 플러그인</p>
        </div>
      </div>
    </Card>

    <!-- 연결 상태 -->
    <Card title="Strapi 연결 상태">
      <div class="connection-box">
        <div class="connection-info">
          <span class="label">서버 URL:</span>
          <code>{{ strapiUrl }}</code>
        </div>

        <button class="btn" @click="checkConnection" :disabled="checking">
          {{ checking ? '확인 중...' : '연결 테스트' }}
        </button>

        <div v-if="connectionStatus" :class="['status-badge', connectionStatus.success ? 'success' : 'error']">
          {{ connectionStatus.message }}
        </div>
      </div>

      <div v-if="connectionStatus?.success" class="api-info">
        <h4>사용 가능한 API</h4>
        <div class="api-endpoint">
          <code>GET</code>
          <span>/api/tutorial-posts</span>
          <span class="desc">게시글 목록</span>
        </div>
        <div class="api-endpoint">
          <code>GET</code>
          <span>/api/tutorial-posts/:id</span>
          <span class="desc">게시글 상세</span>
        </div>
        <div class="api-endpoint">
          <code class="post">POST</code>
          <span>/api/tutorial-posts</span>
          <span class="desc">게시글 생성</span>
        </div>
        <div class="api-endpoint">
          <code class="put">PUT</code>
          <span>/api/tutorial-posts/:id</span>
          <span class="desc">게시글 수정</span>
        </div>
        <div class="api-endpoint">
          <code class="delete">DELETE</code>
          <span>/api/tutorial-posts/:id</span>
          <span class="desc">게시글 삭제</span>
        </div>
      </div>
    </Card>

    <!-- 아키텍처 -->
    <Card title="Nuxt + Strapi 아키텍처">
      <div class="architecture">
        <div class="arch-box nuxt">
          <h4>Nuxt (프론트엔드)</h4>
          <ul>
            <li>Vue 컴포넌트</li>
            <li>$api 플러그인</li>
            <li>SSR/CSR</li>
          </ul>
        </div>
        <div class="arch-arrow">
          <span>HTTP</span>
          <span>→</span>
        </div>
        <div class="arch-box strapi">
          <h4>Strapi (백엔드)</h4>
          <ul>
            <li>REST API</li>
            <li>콘텐츠 관리</li>
            <li>인증/권한</li>
          </ul>
        </div>
        <div class="arch-arrow">
          <span>SQL</span>
          <span>→</span>
        </div>
        <div class="arch-box db">
          <h4>Database</h4>
          <ul>
            <li>SQLite</li>
            <li>PostgreSQL</li>
            <li>MySQL</li>
          </ul>
        </div>
      </div>
    </Card>

    <!-- 튜토리얼 콘텐츠 타입 -->
    <Card title="Tutorial Post Content Type">
      <div class="content-type-intro">
        <h4>왜 만들었나요?</h4>
        <p>
          Strapi의 핵심 기능인 <strong>Content Type</strong> 생성과 API 연동을 실습하기 위해
          간단한 게시판 형태의 <code>tutorial-post</code>를 만들었습니다.
        </p>

        <h4>어떤 역할인가요?</h4>
        <ul>
          <li>CRUD 연습용 데이터 모델</li>
          <li>REST API 자동 생성 확인</li>
          <li>권한 설정 및 인증 테스트</li>
        </ul>

        <h4>Strapi에서 생성 방법</h4>
        <div class="create-steps">
          <div class="create-step">
            <span class="num">1</span>
            <span>Content-Type Builder → Create new collection type</span>
          </div>
          <div class="create-step">
            <span class="num">2</span>
            <span>Display name: <code>Tutorial Post</code> 입력</span>
          </div>
          <div class="create-step">
            <span class="num">3</span>
            <span>아래 필드들 추가 후 Save</span>
          </div>
          <div class="create-step">
            <span class="num">4</span>
            <span>Settings → Users & Permissions → Roles → Public → tutorial-post 권한 설정</span>
          </div>
        </div>
      </div>

      <h4 class="schema-title">Strapi API 구조</h4>
      <p class="description">Content Type 생성 시 자동으로 아래 파일들이 생성됩니다.</p>

      <div class="api-structure">
        <div class="structure-item">
          <div class="structure-header">
            <span class="file-icon">📁</span>
            <code>src/api/tutorial-post/</code>
          </div>
          <div class="structure-files">
            <div class="file-item">
              <div class="file-path">
                <span class="folder">content-types/</span>
                <code>schema.json</code>
              </div>
              <p>필드 정의 (title, content, author 등)</p>
            </div>
            <div class="file-item">
              <div class="file-path">
                <span class="folder">controllers/</span>
                <code>tutorial-post.ts</code>
              </div>
              <p>요청 처리 로직 (find, findOne, create, update, delete)</p>
              <pre class="code-snippet">import { factories } from '@strapi/strapi';
export default factories.createCoreController('api::tutorial-post.tutorial-post');</pre>
            </div>
            <div class="file-item">
              <div class="file-path">
                <span class="folder">services/</span>
                <code>tutorial-post.ts</code>
              </div>
              <p>비즈니스 로직 및 DB 쿼리 처리</p>
              <pre class="code-snippet">import { factories } from '@strapi/strapi';
export default factories.createCoreService('api::tutorial-post.tutorial-post');</pre>
            </div>
            <div class="file-item">
              <div class="file-path">
                <span class="folder">routes/</span>
                <code>tutorial-post.ts</code>
              </div>
              <p>API 엔드포인트 정의 (GET, POST, PUT, DELETE)</p>
              <pre class="code-snippet">import { factories } from '@strapi/strapi';
export default factories.createCoreRouter('api::tutorial-post.tutorial-post');</pre>
            </div>
          </div>
        </div>
      </div>

      <div class="factory-info">
        <h5>factories란?</h5>
        <p>
          Strapi 5는 <code>factories</code>를 통해 기본 CRUD 로직을 자동 생성합니다.<br>
          커스텀 로직이 필요하면 해당 파일을 수정하여 확장할 수 있습니다.
        </p>
      </div>

      <h4 class="schema-title">스키마 구조</h4>

      <div class="schema-table">
        <div class="schema-row header">
          <span>필드</span>
          <span>타입</span>
          <span>설명</span>
        </div>
        <div class="schema-row">
          <span class="field">id</span>
          <span class="type">integer</span>
          <span>자동 생성 ID</span>
        </div>
        <div class="schema-row">
          <span class="field">title</span>
          <span class="type">string</span>
          <span>제목 (필수)</span>
        </div>
        <div class="schema-row">
          <span class="field">content</span>
          <span class="type">text</span>
          <span>내용</span>
        </div>
        <div class="schema-row">
          <span class="field">author</span>
          <span class="type">string</span>
          <span>작성자</span>
        </div>
        <div class="schema-row">
          <span class="field">views</span>
          <span class="type">integer</span>
          <span>조회수</span>
        </div>
        <div class="schema-row">
          <span class="field">category</span>
          <span class="type">enum</span>
          <span>general / tech / life / etc</span>
        </div>
        <div class="schema-row">
          <span class="field">publishedAt</span>
          <span class="type">datetime</span>
          <span>발행일 (Draft & Publish)</span>
        </div>
      </div>
    </Card>

    <!-- 다음 단계 -->
    <Card title="다음 단계">
      <div class="next-steps">
        <nuxt-link to="/strapi/api" class="step-link">
          <span class="step-number">1</span>
          <div class="step-content">
            <h4>API 연동</h4>
            <p>Strapi API 호출해서 데이터 가져오기</p>
          </div>
        </nuxt-link>
        <nuxt-link to="/strapi/crud" class="step-link">
          <span class="step-number">2</span>
          <div class="step-content">
            <h4>CRUD 구현</h4>
            <p>생성, 수정, 삭제 기능 구현하기</p>
          </div>
        </nuxt-link>
        <nuxt-link to="/strapi/auth" class="step-link">
          <span class="step-number">3</span>
          <div class="step-content">
            <h4>인증 처리</h4>
            <p>로그인/회원가입 연동하기</p>
          </div>
        </nuxt-link>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'StrapiIntroPage',
  head() {
    return {
      title: 'Strapi 소개 - Strapi Tutorial'
    }
  },

  data() {
    return {
      checking: false,
      connectionStatus: null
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
    // 페이지 로드 시 자동으로 연결 테스트
    this.checkConnection()
  },

  methods: {
    async checkConnection() {
      this.checking = true
      this.connectionStatus = null

      // 디버그: URL 확인
      console.log('[Debug] baseURL:', this.$api?.config?.baseURL)
      console.log('[Debug] strapiUrl:', this.strapiUrl)

      try {
        // 먼저 Strapi 서버가 살아있는지 확인 (Strapi 5 루트 엔드포인트)
        const healthResponse = await fetch(`${this.strapiUrl}/`)

        if (!healthResponse.ok) {
          this.connectionStatus = {
            success: false,
            message: '✕ Strapi 서버에 연결할 수 없습니다.'
          }
          return
        }

        // 서버 연결 성공, API 엔드포인트 확인
        const apiResponse = await fetch(`${this.strapiUrl}/api/tutorial-posts`)

        if (apiResponse.ok) {
          const data = await apiResponse.json()
          this.connectionStatus = {
            success: true,
            message: `✓ 연결 성공! (게시글 ${data.data?.length || 0}개)`
          }
          this.$toast?.success('Strapi 연결 성공!')
        } else if (apiResponse.status === 404) {
          this.connectionStatus = {
            success: true,
            message: '✓ 서버 연결됨 (tutorial-post Content Type 생성 필요)'
          }
          this.$toast?.info('Strapi 서버 연결됨. Content Type 설정 필요.')
        } else if (apiResponse.status === 403) {
          this.connectionStatus = {
            success: true,
            message: '✓ 서버 연결됨 (Public 권한 설정 필요)'
          }
          this.$toast?.info('Strapi 서버 연결됨. 권한 설정 필요.')
        } else {
          this.connectionStatus = {
            success: false,
            message: `✕ API 오류 (${apiResponse.status})`
          }
        }
      } catch (error) {
        this.connectionStatus = {
          success: false,
          message: '✕ 서버에 연결할 수 없습니다. Strapi가 실행 중인지 확인하세요.'
        }
      } finally {
        this.checking = false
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

/* Feature Grid */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.feature-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
  border-top: 3px solid #8e75ff;
}

.feature-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 10px;
}

.feature-card h4 {
  margin: 0 0 10px 0;
  color: #8e75ff;
}

.feature-card p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

/* Connection Box */
.connection-box {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 20px;
}

.connection-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.connection-info .label {
  color: #666;
}

.connection-info code {
  background: #2c3e50;
  color: #8e75ff;
  padding: 6px 12px;
  border-radius: 4px;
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

.status-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.status-badge.success {
  background: #d4edda;
  color: #155724;
}

.status-badge.error {
  background: #f8d7da;
  color: #721c24;
}

/* API Info */
.api-info {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.api-info h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.api-endpoint {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  margin-bottom: 8px;
}

.api-endpoint code {
  background: #28a745;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  min-width: 60px;
  text-align: center;
}

.api-endpoint code.post { background: #007bff; }
.api-endpoint code.put { background: #ffc107; color: #333; }
.api-endpoint code.delete { background: #dc3545; }

.api-endpoint span {
  font-family: monospace;
  color: #2c3e50;
}

.api-endpoint .desc {
  margin-left: auto;
  color: #666;
  font-family: inherit;
  font-size: 13px;
}

/* Architecture */
.architecture {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  padding: 20px;
}

.arch-box {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  min-width: 150px;
  text-align: center;
  border-top: 3px solid;
}

.arch-box.nuxt { border-color: #00dc82; }
.arch-box.strapi { border-color: #8e75ff; }
.arch-box.db { border-color: #f39c12; }

.arch-box h4 {
  margin: 0 0 10px 0;
  font-size: 14px;
}

.arch-box.nuxt h4 { color: #00dc82; }
.arch-box.strapi h4 { color: #8e75ff; }
.arch-box.db h4 { color: #f39c12; }

.arch-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 13px;
  color: #666;
}

.arch-box li {
  padding: 4px 0;
}

.arch-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #999;
  font-size: 12px;
}

.arch-arrow span:last-child {
  font-size: 24px;
}

/* Content Type Intro */
.content-type-intro {
  margin-bottom: 25px;
}

.content-type-intro h4 {
  color: #8e75ff;
  margin: 20px 0 10px 0;
  font-size: 15px;
}

.content-type-intro h4:first-child {
  margin-top: 0;
}

.content-type-intro p {
  color: #666;
  line-height: 1.7;
  margin: 0;
}

.content-type-intro ul {
  margin: 0;
  padding-left: 20px;
  color: #666;
}

.content-type-intro li {
  padding: 4px 0;
}

.create-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.create-step {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 15px;
  background: #f8f9fa;
  border-radius: 6px;
  font-size: 14px;
  color: #555;
}

.create-step .num {
  width: 24px;
  height: 24px;
  background: #8e75ff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  flex-shrink: 0;
}

.create-step code {
  background: #e8e0ff;
  color: #8e75ff;
  padding: 2px 8px;
  border-radius: 4px;
}

.schema-title {
  color: #2c3e50;
  margin: 0 0 15px 0;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

/* API Structure */
.api-structure {
  margin: 15px 0 20px 0;
}

.structure-item {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
}

.structure-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 15px;
  background: #2d2d2d;
  border-bottom: 1px solid #3d3d3d;
}

.structure-header .file-icon {
  font-size: 16px;
}

.structure-header code {
  color: #f39c12;
  background: none;
  font-size: 14px;
}

.structure-files {
  padding: 15px;
}

.file-item {
  padding: 12px;
  background: #2a2a2a;
  border-radius: 6px;
  margin-bottom: 10px;
  border-left: 3px solid #8e75ff;
}

.file-item:last-child {
  margin-bottom: 0;
}

.file-path {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 8px;
}

.file-path .folder {
  color: #f39c12;
  font-family: monospace;
  font-size: 13px;
}

.file-path code {
  color: #4fc3f7;
  background: none;
  font-size: 13px;
}

.file-item > p {
  margin: 0 0 10px 0;
  color: #aaa;
  font-size: 13px;
}

.code-snippet {
  margin: 0;
  padding: 10px;
  background: #1a1a1a;
  border-radius: 4px;
  font-size: 11px;
  line-height: 1.5;
  color: #d4d4d4;
  overflow-x: auto;
}

.factory-info {
  background: #f3e8ff;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #8e75ff;
  margin-bottom: 20px;
}

.factory-info h5 {
  margin: 0 0 8px 0;
  color: #8e75ff;
  font-size: 14px;
}

.factory-info p {
  margin: 0;
  color: #666;
  font-size: 13px;
  line-height: 1.6;
}

.factory-info code {
  background: #e8e0ff;
  color: #8e75ff;
  padding: 1px 6px;
  border-radius: 3px;
}

/* Schema Table */
.schema-table {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
}

.schema-row {
  display: grid;
  grid-template-columns: 120px 100px 1fr;
  padding: 12px 15px;
  border-bottom: 1px solid #eee;
}

.schema-row:last-child {
  border-bottom: none;
}

.schema-row.header {
  background: #f8f9fa;
  font-weight: bold;
  color: #2c3e50;
}

.schema-row .field {
  font-family: monospace;
  color: #8e75ff;
}

.schema-row .type {
  color: #666;
  font-size: 13px;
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
  width: 40px;
  height: 40px;
  background: #8e75ff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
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

/* 다크모드 */
html.dark .content-type-intro p,
html.dark .content-type-intro li {
  color: #a1a1aa;
}

html.dark .create-step {
  background: #27272a;
  color: #d4d4d8;
}

html.dark .create-step code {
  background: #4c1d95;
  color: #a78bfa;
}

html.dark .schema-title {
  color: #e4e4e7;
  border-color: #3f3f46;
}

html.dark .factory-info {
  background: #2e1a4a;
}

html.dark .factory-info p {
  color: #a1a1aa;
}

@media (max-width: 768px) {
  .architecture {
    flex-direction: column;
  }

  .arch-arrow {
    transform: rotate(90deg);
  }

  .schema-row {
    grid-template-columns: 1fr;
    gap: 5px;
  }

  .api-endpoint {
    flex-wrap: wrap;
  }

  .api-endpoint .desc {
    width: 100%;
    margin-left: 0;
    margin-top: 5px;
  }
}
</style>
