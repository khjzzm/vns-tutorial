<template>
  <div>
    <div class="hero">
      <h1>Vue 2 + Nuxt 2 + Strapi 5</h1>
      <p class="subtitle">프론트엔드부터 백엔드까지 풀스택 웹 개발 튜토리얼</p>
    </div>

    <!-- 기술 스택 소개 -->
    <div class="tech-stack">
      <div class="tech-item vue">
        <div class="tech-icon">V</div>
        <h3>Vue 2</h3>
        <p>프론트엔드 프레임워크</p>
        <ul>
          <li>반응형 데이터 바인딩</li>
          <li>컴포넌트 기반 개발</li>
          <li>Vuex 상태관리</li>
        </ul>
      </div>

      <div class="tech-item nuxt">
        <div class="tech-icon">N</div>
        <h3>Nuxt 2</h3>
        <p>Vue 기반 SSR 프레임워크</p>
        <ul>
          <li>파일 기반 라우팅</li>
          <li>서버사이드 렌더링</li>
          <li>자동 코드 분할</li>
        </ul>
      </div>

      <div class="tech-item strapi">
        <div class="tech-icon">S</div>
        <h3>Strapi 5</h3>
        <p>헤드리스 CMS / 백엔드</p>
        <ul>
          <li>REST API 자동 생성</li>
          <li>관리자 패널 제공</li>
          <li>데이터베이스 연동</li>
        </ul>
      </div>
    </div>

    <!-- 학습 로드맵 (Git Log 스타일) -->
    <Card title="학습 로드맵">
      <div class="git-log">
        <!-- Vue 2 기초 -->
        <div class="git-branch vue">
          <div class="branch-header">
            <span class="branch-icon">V</span>
            <span class="branch-name">Vue 2 기초</span>
          </div>
          <div class="git-commits">
            <nuxt-link to="/vue/users" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Directives</span>
              <span class="commit-hash">v-if, v-for, v-model</span>
            </nuxt-link>
            <nuxt-link to="/vue/computed-vs-methods" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Computed / Methods</span>
              <span class="commit-hash">반응형 계산</span>
            </nuxt-link>
            <nuxt-link to="/vue/watch" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Watch</span>
              <span class="commit-hash">데이터 감시</span>
            </nuxt-link>
            <nuxt-link to="/vue/lifecycle" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Lifecycle</span>
              <span class="commit-hash">생명주기 훅</span>
            </nuxt-link>
            <nuxt-link to="/vue/props-emit" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Props / $emit</span>
              <span class="commit-hash">컴포넌트 통신</span>
            </nuxt-link>
            <nuxt-link to="/vue/slots" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Slots</span>
              <span class="commit-hash">콘텐츠 배포</span>
            </nuxt-link>
            <nuxt-link to="/vue/counter" class="commit last">
              <span class="commit-dot"></span>
              <span class="commit-msg">Vuex</span>
              <span class="commit-hash">상태 관리</span>
            </nuxt-link>
          </div>
        </div>

        <!-- Nuxt 2 심화 -->
        <div class="git-branch nuxt">
          <div class="branch-header">
            <span class="branch-icon">N</span>
            <span class="branch-name">Nuxt 2 심화</span>
          </div>
          <div class="git-commits">
            <nuxt-link to="/nuxt/plugins" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Plugins</span>
              <span class="commit-hash">앱 확장</span>
            </nuxt-link>
            <nuxt-link to="/nuxt/modules" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Modules</span>
              <span class="commit-hash">빌드 확장</span>
            </nuxt-link>
            <nuxt-link to="/nuxt/async-data" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">asyncData / fetch</span>
              <span class="commit-hash">SSR 데이터</span>
            </nuxt-link>
            <nuxt-link to="/nuxt/middleware" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Middleware</span>
              <span class="commit-hash">라우팅 처리</span>
            </nuxt-link>
            <nuxt-link to="/nuxt/axios" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">@nuxtjs/axios</span>
              <span class="commit-hash">HTTP 클라이언트</span>
            </nuxt-link>
            <nuxt-link to="/nuxt/strapi-module" class="commit last">
              <span class="commit-dot"></span>
              <span class="commit-msg">@nuxtjs/strapi</span>
              <span class="commit-hash">Strapi 연동</span>
            </nuxt-link>
          </div>
        </div>

        <!-- Strapi 5 연동 -->
        <div class="git-branch strapi">
          <div class="branch-header">
            <span class="branch-icon">S</span>
            <span class="branch-name">Strapi 5 연동</span>
          </div>
          <div class="git-commits">
            <nuxt-link to="/strapi/intro" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">Strapi 소개</span>
              <span class="commit-hash">CMS 설정</span>
            </nuxt-link>
            <nuxt-link to="/strapi/api" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">API 연동</span>
              <span class="commit-hash">REST API</span>
            </nuxt-link>
            <nuxt-link to="/strapi/crud" class="commit">
              <span class="commit-dot"></span>
              <span class="commit-line"></span>
              <span class="commit-msg">CRUD 구현</span>
              <span class="commit-hash">생성/조회/수정/삭제</span>
            </nuxt-link>
            <nuxt-link to="/strapi/auth" class="commit last">
              <span class="commit-dot"></span>
              <span class="commit-msg">인증 처리</span>
              <span class="commit-hash">JWT 로그인</span>
            </nuxt-link>
          </div>
        </div>
      </div>
    </Card>

    <!-- 빠른 시작 -->
    <Card title="빠른 시작">
      <div class="quick-start">
        <nuxt-link to="/about" class="start-btn primary">
          <span class="btn-icon">📚</span>
          <span class="btn-text">
            <strong>튜토리얼 시작하기</strong>
            <small>Vue 2 개념부터 차근차근</small>
          </span>
        </nuxt-link>

        <nuxt-link to="/vue/users" class="start-btn secondary">
          <span class="btn-icon">⚡</span>
          <span class="btn-text">
            <strong>디렉티브</strong>
            <small>v-for, v-model, v-if</small>
          </span>
        </nuxt-link>

        <nuxt-link to="/vue/computed-vs-methods" class="start-btn secondary">
          <span class="btn-icon">🧮</span>
          <span class="btn-text">
            <strong>Computed / Methods</strong>
            <small>반응형 계산 속성</small>
          </span>
        </nuxt-link>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'IndexPage'
}
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 30px;
}

.hero h1 {
  margin: 0 0 10px 0;
  font-size: 2.5rem;
}

.subtitle {
  margin: 0;
  opacity: 0.9;
  font-size: 1.1rem;
}

/* Tech Stack */
.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.tech-item {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: relative;
  border-top: 4px solid;
}

.tech-item.vue { border-color: #42b883; }
.tech-item.nuxt { border-color: #00dc82; }
.tech-item.strapi { border-color: #8e75ff; }

.tech-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: white;
  margin-bottom: 15px;
}

.tech-item.vue .tech-icon { background: #42b883; }
.tech-item.nuxt .tech-icon { background: #00dc82; }
.tech-item.strapi .tech-icon { background: #8e75ff; }

.tech-item h3 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.version {
  display: inline-block;
  background: #42b883;
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  margin-left: 5px;
  vertical-align: middle;
}

.tech-item.nuxt .version { background: #00dc82; }
.tech-item.strapi .version { background: #8e75ff; }

.phase-header .version {
  font-size: 11px;
  padding: 1px 6px;
}

.tech-item > p {
  margin: 0 0 15px 0;
  color: #666;
  font-size: 14px;
}

.tech-item ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tech-item li {
  padding: 6px 0;
  color: #555;
  font-size: 14px;
  border-bottom: 1px solid #f0f0f0;
}

.tech-item li:last-child {
  border-bottom: none;
}

.tech-item li::before {
  content: '✓ ';
  color: #42b883;
}

.status {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.status.done {
  background: #e8f5e9;
  color: #42b883;
}

.status.next {
  background: #e3f2fd;
  color: #2196f3;
}

.status.upcoming {
  background: #f3e5f5;
  color: #9c27b0;
}

/* Git Log 스타일 로드맵 */
.git-log {
  display: flex;
  flex-direction: column;
  gap: 25px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
}

.git-branch {
  background: #1e1e1e;
  border-radius: 8px;
  padding: 20px;
  overflow: hidden;
}

.branch-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 1px solid #333;
}

.branch-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  color: white;
}

.git-branch.vue .branch-icon { background: #42b883; }
.git-branch.nuxt .branch-icon { background: #00dc82; }
.git-branch.strapi .branch-icon { background: #8e75ff; }

.branch-name {
  color: #e1e1e1;
  font-size: 14px;
  font-weight: bold;
}

.git-commits {
  display: flex;
  flex-direction: column;
}

.commit {
  display: flex;
  align-items: center;
  padding: 10px 0 10px 8px;
  text-decoration: none;
  position: relative;
  transition: background 0.2s;
  border-radius: 4px;
  margin-left: 6px;
}

.commit:hover {
  background: rgba(255, 255, 255, 0.05);
}

.commit-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #555;
  border: 2px solid #888;
  flex-shrink: 0;
  z-index: 1;
  transition: all 0.2s;
}

.commit:hover .commit-dot {
  transform: scale(1.2);
}

.git-branch.vue .commit:hover .commit-dot { background: #42b883; border-color: #42b883; }
.git-branch.nuxt .commit:hover .commit-dot { background: #00dc82; border-color: #00dc82; }
.git-branch.strapi .commit:hover .commit-dot { background: #8e75ff; border-color: #8e75ff; }

.commit-line {
  position: absolute;
  left: 13px;
  top: 32px;
  width: 2px;
  height: calc(100% - 10px);
  background: #444;
}

.commit.last .commit-line {
  display: none;
}

.commit-msg {
  margin-left: 15px;
  color: #f0f0f0;
  font-size: 14px;
  min-width: 160px;
}

.git-branch.vue .commit:hover .commit-msg { color: #42b883; }
.git-branch.nuxt .commit:hover .commit-msg { color: #00dc82; }
.git-branch.strapi .commit:hover .commit-msg { color: #8e75ff; }

.commit-hash {
  color: #888;
  font-size: 12px;
  margin-left: auto;
  padding-right: 10px;
}

@media (max-width: 600px) {
  .commit-hash {
    display: none;
  }
  .commit-msg {
    min-width: auto;
  }
}

/* Quick Start */
.quick-start {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.start-btn {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s;
}

.start-btn.primary {
  background: linear-gradient(135deg, #42b883, #35495e);
  color: white;
}

.start-btn.secondary {
  background: #f8f9fa;
  color: #2c3e50;
  border: 2px solid #eee;
}

.start-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.btn-icon {
  font-size: 2rem;
}

.btn-text {
  display: flex;
  flex-direction: column;
}

.btn-text strong {
  font-size: 1rem;
}

.btn-text small {
  opacity: 0.8;
  font-size: 12px;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 1.8rem;
  }

  .tech-stack {
    grid-template-columns: 1fr;
  }
}

/* =============================================
   다크모드 스타일
   ============================================= */

:root.dark .tech-item,
html.dark .tech-item {
  background: #27272a;
}

:root.dark .tech-item h3,
html.dark .tech-item h3 {
  color: #e4e4e7;
}

:root.dark .tech-item > p,
html.dark .tech-item > p {
  color: #a1a1aa;
}

:root.dark .tech-item li,
html.dark .tech-item li {
  color: #d4d4d8;
  border-bottom-color: #3f3f46;
}

/* Git Log은 이미 다크 테마 기반이므로 별도 다크모드 불필요 */

:root.dark .start-btn.secondary,
html.dark .start-btn.secondary {
  background: #27272a;
  border-color: #3f3f46;
  color: #e4e4e7;
}

:root.dark .btn-text small,
html.dark .btn-text small {
  color: #a1a1aa;
}
</style>
