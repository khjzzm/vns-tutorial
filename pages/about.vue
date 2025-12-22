<template>
  <div>
    <h1>About This Project</h1>

    <Card title="프로젝트 소개">
      <p class="intro">
        이 프로젝트는 <strong>Vue 2 + Nuxt 2 + Strapi 5</strong> 기술 스택을 학습하기 위한 튜토리얼입니다.
        프론트엔드부터 백엔드까지 풀스택 웹 개발의 핵심 개념을 실습할 수 있습니다.
      </p>
      <div class="tech-badges">
        <span class="badge vue">Vue 2.7</span>
        <span class="badge nuxt">Nuxt 2.18</span>
        <span class="badge strapi">Strapi 5</span>
      </div>
    </Card>

    <Card title="실행 방법">
      <div class="run-guide">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>프론트엔드 (Nuxt 2)</h4>
            <div class="command-block">
              <code>npm install</code>
              <code>npm run dev</code>
            </div>
            <p class="port">http://localhost:3000</p>
          </div>
        </div>

        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>백엔드 (Strapi 5)</h4>
            <p class="note-inline">* 별도 Git 프로젝트에서 실행</p>
            <div class="command-block">
              <code>npm install</code>
              <code>npm run develop</code>
            </div>
            <p class="port">http://localhost:1337/admin</p>
          </div>
        </div>
      </div>
    </Card>

    <Card title="환경 설정">
      <div class="env-guide">
        <p>Strapi API 연동을 위해 <code>.env</code> 파일을 생성하세요:</p>
        <div class="project-tree">
          <pre class="tree-view"># .env
STRAPI_URL=http://localhost:1337</pre>
        </div>
        <p class="note">* Strapi 관리자 패널에서 API 권한 설정이 필요합니다. (Settings → Users & Permissions → Roles → Public)</p>
      </div>
    </Card>

    <Card title="프로젝트 구조">
      <div class="project-tree">
        <pre class="tree-view">
vns-tutorial/
├── pages/                    # 라우팅 페이지
│   ├── index.vue             # / (홈)
│   ├── about.vue             # /about (소개)
│   ├── vue/                  # /vue/* (Vue 2 튜토리얼)
│   │   ├── users.vue         # Directives
│   │   ├── computed-vs-methods.vue
│   │   ├── watch.vue
│   │   ├── lifecycle.vue
│   │   ├── props-emit.vue
│   │   ├── slots.vue
│   │   └── counter.vue       # Vuex
│   ├── nuxt/                 # /nuxt/* (Nuxt 2 튜토리얼)
│   │   ├── plugins.vue
│   │   ├── modules.vue
│   │   ├── async-data.vue
│   │   ├── middleware.vue
│   │   ├── axios.vue
│   │   └── strapi-module.vue
│   └── strapi/               # /strapi/* (Strapi 5 튜토리얼)
│       ├── intro.vue
│       ├── api.vue
│       ├── crud.vue
│       └── auth.vue
├── components/               # 재사용 컴포넌트
├── layouts/                  # 레이아웃
│   └── default.vue           # 헤더, 푸터, 네비게이션
├── plugins/                  # Nuxt 플러그인
│   ├── api.js                # Strapi API 헬퍼 ($api)
│   └── toast.client.js       # 토스트 알림 ($toast)
├── store/                    # Vuex 상태관리
│   ├── index.js              # 루트 스토어
│   └── auth.js               # 인증 모듈
├── middleware/               # 라우트 미들웨어
└── nuxt.config.js            # Nuxt 설정
        </pre>
      </div>
    </Card>

    <Card title="Nuxt 2 디렉토리 구조">
      <div class="directory-list">
        <div class="directory-item">
          <span class="folder">pages/</span>
          <span class="desc">파일 기반 라우팅 (index.vue → /)</span>
        </div>
        <div class="directory-item">
          <span class="folder">components/</span>
          <span class="desc">재사용 컴포넌트 (자동 import)</span>
        </div>
        <div class="directory-item">
          <span class="folder">layouts/</span>
          <span class="desc">페이지 레이아웃 (헤더, 푸터)</span>
        </div>
        <div class="directory-item">
          <span class="folder">plugins/</span>
          <span class="desc">Vue 플러그인 (inject 등)</span>
        </div>
        <div class="directory-item">
          <span class="folder">store/</span>
          <span class="desc">Vuex 상태관리</span>
        </div>
        <div class="directory-item">
          <span class="folder">middleware/</span>
          <span class="desc">라우트 미들웨어</span>
        </div>
        <div class="directory-item">
          <span class="folder">static/</span>
          <span class="desc">정적 파일 (이미지 등)</span>
        </div>
        <div class="directory-item">
          <span class="file">nuxt.config.js</span>
          <span class="desc">Nuxt 설정 파일</span>
        </div>
      </div>
    </Card>

    <Card title="주요 명령어">
      <div class="commands">
        <div class="command-item">
          <code>npm run dev</code>
          <span class="desc">개발 서버 실행 (HMR 지원)</span>
        </div>
        <div class="command-item">
          <code>npm run build</code>
          <span class="desc">프로덕션 빌드</span>
        </div>
        <div class="command-item">
          <code>npm run start</code>
          <span class="desc">프로덕션 서버 실행</span>
        </div>
        <div class="command-item">
          <code>npm run generate</code>
          <span class="desc">정적 사이트 생성 (SSG)</span>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'AboutPage',
  head() {
    return {
      title: 'About - VNS Tutorial'
    }
  }
}
</script>

<style scoped>
h1 {
  color: #2c3e50;
  margin-bottom: 30px;
}

/* 소개 */
.intro {
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 20px;
}

.tech-badges {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: bold;
}

.badge.vue {
  background: #e8f5e9;
  color: #42b883;
}

.badge.nuxt {
  background: #e0fff0;
  color: #00dc82;
}

.badge.strapi {
  background: #f3e8ff;
  color: #8e75ff;
}

/* 실행 가이드 */
.run-guide {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.step {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.step-number {
  width: 36px;
  height: 36px;
  background: #42b883;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content h4 {
  margin: 0 0 12px 0;
  color: #2c3e50;
}

.command-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
}

.command-block code {
  display: block;
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 8px 12px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
}

.port {
  margin: 0;
  color: #42b883;
  font-weight: bold;
  font-size: 14px;
}

.note-inline {
  margin: 0 0 10px 0;
  color: #888;
  font-size: 13px;
}

/* 환경 설정 */
.env-guide p {
  margin: 0 0 15px 0;
  color: #555;
}

.env-guide .note {
  margin-top: 15px;
  color: #e67e22;
  font-size: 13px;
}

/* Directory List */
.directory-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.directory-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 15px;
  background: #f8f9fa;
  border-radius: 4px;
}

.folder {
  font-family: monospace;
  font-weight: bold;
  color: #f39c12;
  min-width: 130px;
}

.folder::before {
  content: '📁 ';
}

.file {
  font-family: monospace;
  font-weight: bold;
  color: #3498db;
  min-width: 130px;
}

.file::before {
  content: '📄 ';
}

.desc {
  color: #666;
  font-size: 14px;
}

/* Project Tree */
.project-tree {
  background: #1e1e1e;
  border-radius: 8px;
  padding: 20px;
  overflow-x: auto;
}

.tree-view {
  margin: 0;
  color: #d4d4d4;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre;
}

/* 명령어 */
.commands {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.command-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 15px;
  background: #f8f9fa;
  border-radius: 4px;
}

.command-item code {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 6px 12px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  min-width: 180px;
}

/* =============================================
   다크모드 스타일
   ============================================= */

html.dark h1 {
  color: #e4e4e7;
}

html.dark .intro {
  color: #a1a1aa;
}

html.dark .badge.vue {
  background: #14532d;
  color: #4ade80;
}

html.dark .badge.nuxt {
  background: #064e3b;
  color: #34d399;
}

html.dark .badge.strapi {
  background: #4c1d95;
  color: #a78bfa;
}

html.dark .step {
  background: #27272a;
}

html.dark .step-content h4 {
  color: #e4e4e7;
}

html.dark .env-guide p {
  color: #a1a1aa;
}

html.dark .directory-item,
html.dark .command-item {
  background: #27272a;
}

html.dark .desc {
  color: #a1a1aa;
}

html.dark .project-tree {
  background: #0f0f0f;
}

@media (max-width: 768px) {
  .step {
    flex-direction: column;
  }

  .directory-item,
  .command-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .folder,
  .file,
  .command-item code {
    min-width: auto;
  }
}
</style>
