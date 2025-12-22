<template>
  <div class="layout">
    <!-- 헤더 네비게이션 -->
    <header class="header">
      <nav class="nav">
        <nuxt-link to="/" class="logo">VNS Tutorial</nuxt-link>

        <div class="nav-links">
          <nuxt-link to="/" class="nav-item">Home</nuxt-link>
          <nuxt-link to="/about" class="nav-item">About</nuxt-link>

          <!-- Vue 2 드롭다운 -->
          <div class="dropdown">
            <button class="dropdown-btn" :class="{ active: isVueRoute }">
              Vue 2
              <span class="arrow">▼</span>
            </button>
            <div class="dropdown-content">
              <nuxt-link to="/vue/users">Directives</nuxt-link>
              <nuxt-link to="/vue/computed-vs-methods">Computed / Methods</nuxt-link>
              <nuxt-link to="/vue/watch">Watch</nuxt-link>
              <nuxt-link to="/vue/lifecycle">Lifecycle</nuxt-link>
              <nuxt-link to="/vue/props-emit">Props / $emit</nuxt-link>
              <nuxt-link to="/vue/slots">Slots</nuxt-link>
              <nuxt-link to="/vue/counter">Vuex</nuxt-link>
            </div>
          </div>

          <!-- Nuxt 드롭다운 -->
          <div class="dropdown">
            <button class="dropdown-btn" :class="{ active: isNuxtRoute }">
              Nuxt 2
              <span class="arrow">▼</span>
            </button>
            <div class="dropdown-content">
              <nuxt-link to="/nuxt/plugins">Plugins</nuxt-link>
              <nuxt-link to="/nuxt/modules">Modules</nuxt-link>
              <nuxt-link to="/nuxt/async-data">asyncData / fetch</nuxt-link>
              <nuxt-link to="/nuxt/middleware">Middleware</nuxt-link>
              <nuxt-link to="/nuxt/axios">@nuxtjs/axios</nuxt-link>
              <nuxt-link to="/nuxt/strapi-module">@nuxtjs/strapi</nuxt-link>
            </div>
          </div>

          <!-- Strapi 드롭다운 -->
          <div class="dropdown">
            <button class="dropdown-btn" :class="{ active: isStrapiRoute }">
              Strapi 5
              <span class="arrow">▼</span>
            </button>
            <div class="dropdown-content">
              <nuxt-link to="/strapi/intro">Strapi 소개</nuxt-link>
              <nuxt-link to="/strapi/api">API 연동</nuxt-link>
              <nuxt-link to="/strapi/crud">CRUD 구현</nuxt-link>
              <nuxt-link to="/strapi/auth">인증 처리</nuxt-link>
            </div>
          </div>

          <!-- 다크모드 토글 -->
          <button class="theme-toggle" @click="toggleColorMode" :title="colorModeTitle">
            <span v-if="$colorMode.value === 'dark'">🌙</span>
            <span v-else>☀️</span>
          </button>
        </div>

        <!-- 모바일 메뉴 버튼 -->
        <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen">
          ☰
        </button>
      </nav>

      <!-- 모바일 메뉴 -->
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <nuxt-link to="/" @click.native="mobileMenuOpen = false">Home</nuxt-link>
        <nuxt-link to="/about" @click.native="mobileMenuOpen = false">About</nuxt-link>

        <div class="mobile-section">
          <div class="mobile-section-title">Vue 2</div>
          <nuxt-link to="/vue/users" @click.native="mobileMenuOpen = false">Directives</nuxt-link>
          <nuxt-link to="/vue/computed-vs-methods" @click.native="mobileMenuOpen = false">Computed / Methods</nuxt-link>
          <nuxt-link to="/vue/watch" @click.native="mobileMenuOpen = false">Watch</nuxt-link>
          <nuxt-link to="/vue/lifecycle" @click.native="mobileMenuOpen = false">Lifecycle</nuxt-link>
          <nuxt-link to="/vue/props-emit" @click.native="mobileMenuOpen = false">Props / $emit</nuxt-link>
          <nuxt-link to="/vue/slots" @click.native="mobileMenuOpen = false">Slots</nuxt-link>
          <nuxt-link to="/vue/counter" @click.native="mobileMenuOpen = false">Vuex</nuxt-link>
        </div>

        <div class="mobile-section">
          <div class="mobile-section-title">Nuxt 2</div>
          <nuxt-link to="/nuxt/plugins" @click.native="mobileMenuOpen = false">Plugins</nuxt-link>
          <nuxt-link to="/nuxt/modules" @click.native="mobileMenuOpen = false">Modules</nuxt-link>
          <nuxt-link to="/nuxt/async-data" @click.native="mobileMenuOpen = false">asyncData / fetch</nuxt-link>
          <nuxt-link to="/nuxt/middleware" @click.native="mobileMenuOpen = false">Middleware</nuxt-link>
          <nuxt-link to="/nuxt/axios" @click.native="mobileMenuOpen = false">@nuxtjs/axios</nuxt-link>
          <nuxt-link to="/nuxt/strapi-module" @click.native="mobileMenuOpen = false">@nuxtjs/strapi</nuxt-link>
        </div>

        <div class="mobile-section">
          <div class="mobile-section-title">Strapi 5</div>
          <nuxt-link to="/strapi/intro" @click.native="mobileMenuOpen = false">Strapi 소개</nuxt-link>
          <nuxt-link to="/strapi/api" @click.native="mobileMenuOpen = false">API 연동</nuxt-link>
          <nuxt-link to="/strapi/crud" @click.native="mobileMenuOpen = false">CRUD 구현</nuxt-link>
          <nuxt-link to="/strapi/auth" @click.native="mobileMenuOpen = false">인증 처리</nuxt-link>
        </div>
      </div>
    </header>

    <!-- 메인 컨텐츠 -->
    <main class="main">
      <Nuxt />
    </main>

    <!-- 푸터 -->
    <footer class="footer">
      <p>&copy; 2026 Vue2 + Nuxt2 + Strapi5 Tutorial</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DefaultLayout',
  data() {
    return {
      mobileMenuOpen: false
    }
  },
  computed: {
    isVueRoute() {
      return this.$route.path.startsWith('/vue')
    },
    isNuxtRoute() {
      return this.$route.path.startsWith('/nuxt')
    },
    isStrapiRoute() {
      return this.$route.path.startsWith('/strapi')
    },
    colorModeTitle() {
      return this.$colorMode.value === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
    }
  },
  methods: {
    toggleColorMode() {
      this.$colorMode.preference = this.$colorMode.value === 'dark' ? 'light' : 'dark'
    }
  },
  watch: {
    '$route'() {
      this.mobileMenuOpen = false
    }
  }
}
</script>

<style>
/* 글로벌 리셋 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f5f5;
}

.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background-color: #35495e;
  padding: 0 20px;
  position: relative;
}

.nav {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
}

.logo {
  color: #42b883;
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 5px;
}

.nav-item {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  height: 36px;
}

.nav-item:hover,
.nav-item.nuxt-link-exact-active {
  background-color: #42b883;
}

/* 드롭다운 */
.dropdown {
  position: relative;
}

.dropdown-btn {
  background: none;
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.3s;
  height: 36px;
}

.dropdown-btn:hover,
.dropdown-btn.active {
  background-color: #42b883;
}

.dropdown-btn .arrow {
  font-size: 10px;
  transition: transform 0.3s;
}

.dropdown:hover .dropdown-btn .arrow {
  transform: rotate(180deg);
}

.dropdown-content {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background-color: white;
  min-width: 200px;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 1000;
  overflow: visible;
  margin-top: 5px;
}

/* 버튼과 메뉴 사이 빈 공간을 채워서 hover 유지 */
.dropdown-content::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 0;
  right: 0;
  height: 10px;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropdown-content a {
  display: block;
  padding: 12px 20px;
  color: #2c3e50;
  text-decoration: none;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.dropdown-content a:hover {
  background-color: #f8f9fa;
  border-left-color: #42b883;
  color: #42b883;
}

.dropdown-content a.nuxt-link-exact-active {
  background-color: #e8f5e9;
  border-left-color: #42b883;
  color: #42b883;
  font-weight: bold;
}

/* 다크모드 토글 버튼 */
.theme-toggle {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  margin-left: 10px;
}

.theme-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(15deg);
}

/* 모바일 메뉴 버튼 */
.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 5px 10px;
}

/* 모바일 메뉴 */
.mobile-menu {
  display: none;
  background-color: #2c3e50;
  padding: 15px 20px;
}

.mobile-menu a {
  display: block;
  color: white;
  text-decoration: none;
  padding: 10px 15px;
  border-radius: 4px;
}

.mobile-menu a:hover,
.mobile-menu a.nuxt-link-exact-active {
  background-color: #42b883;
}

.mobile-section {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #3d566e;
}

.mobile-section-title {
  color: #42b883;
  font-weight: bold;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 5px 15px;
  margin-bottom: 5px;
}

.main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 20px;
}

.footer {
  background-color: #35495e;
  color: white;
  text-align: center;
  padding: 20px;
}

/* 반응형 */
@media (max-width: 900px) {
  .nav-links {
    display: none;
  }

  .mobile-menu-btn {
    display: block;
  }

  .mobile-menu {
    display: block;
  }
}

/* =============================================
   다크모드 스타일
   ============================================= */

html.dark .layout {
  background-color: #18181b;
}

html.dark .header {
  background-color: #27272a;
}

html.dark .dropdown-content {
  background-color: #3f3f46;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

html.dark .dropdown-content a {
  color: #e4e4e7;
}

html.dark .dropdown-content a:hover {
  background-color: #52525b;
  color: #42b883;
}

html.dark .dropdown-content a.nuxt-link-exact-active {
  background-color: #3f3f46;
}

html.dark .mobile-menu {
  background-color: #27272a;
}

html.dark .footer {
  background-color: #27272a;
}

/* =============================================
   전역 공통 스타일 (페이지에서 공유)
   ============================================= */

/* 페이지 제목 */
h1 {
  color: #2c3e50;
  margin-bottom: 30px;
}

html.dark h1 {
  color: #e4e4e7;
}

/* 설명 텍스트 */
.description {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

html.dark .description {
  color: #a1a1aa;
}

/* 인라인 코드 */
code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 3px;
  color: #e74c3c;
}

html.dark code {
  background: #3f3f46;
  color: #f87171;
}

/* 데모 박스 */
.demo-box {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.demo-box h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

html.dark .demo-box {
  background: #27272a;
}

html.dark .demo-box h4 {
  color: #e4e4e7;
}

/* 입력 필드 */
.input {
  padding: 8px 12px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: #42b883;
}

html.dark .input {
  background: #3f3f46;
  border-color: #52525b;
  color: #e4e4e7;
}

/* 입력 그룹 */
.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.input-group label {
  min-width: 60px;
  font-weight: bold;
}

html.dark .input-group label {
  color: #e4e4e7;
}

/* 코드 블록 */
.code-block {
  margin-bottom: 20px;
}

.code-block h4 {
  color: #42b883;
  margin-bottom: 10px;
}

pre {
  background: #2c3e50;
  color: #fff;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.5;
}

html.dark pre {
  background: #18181b;
}

/* 설명 박스 */
.explanation {
  background: #e8f5e9;
  padding: 15px;
  border-radius: 4px;
  border-left: 4px solid #42b883;
}

html.dark .explanation {
  background: #14532d;
  color: #d4d4d8;
}

/* 테이블 */
table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  background: #f8f9fa;
  font-weight: bold;
}

html.dark th {
  background: #3f3f46;
  color: #e4e4e7;
}

html.dark td {
  border-bottom-color: #3f3f46;
  color: #d4d4d8;
}

/* 리스트 */
html.dark ul, html.dark ol {
  color: #d4d4d8;
}

html.dark li {
  color: #d4d4d8;
}

/* 카운터, 결과 등 */
html.dark .counter,
html.dark .result {
  color: #d4d4d8;
}

html.dark .result-item {
  background: #3f3f46;
}

html.dark .result-item .label {
  color: #e4e4e7;
}

/* 카트 요약 */
html.dark .cart-summary {
  background: #1e3a5f;
  color: #d4d4d8;
}

/* 상품/아이템 */
html.dark .product,
html.dark .directive-item {
  background: #27272a;
  color: #d4d4d8;
}

/* 요약 카드 */
html.dark .summary-item.computed {
  background: #14532d;
}

html.dark .summary-item.methods {
  background: #1e3a5f;
}

html.dark .summary-item p {
  color: #a1a1aa;
}

html.dark .summary-item li {
  color: #d4d4d8;
}

/* 로그 리스트 */
html.dark .log-list {
  background: #18181b;
}

html.dark .log-item {
  border-bottom-color: #3f3f46;
  color: #d4d4d8;
}
</style>
