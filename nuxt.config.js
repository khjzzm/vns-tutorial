export default {
  // 페이지 헤드 설정
  head: {
    title: 'VNS Tutorial',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Vue 2 + Nuxt 2 + Strapi 5 튜토리얼' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  },

  // 글로벌 CSS
  css: [
    '~/assets/css/global.css'
  ],

  // 플러그인
  plugins: [
    // 전역 필터 (서버 + 클라이언트)
    '~/plugins/filters',
    // 날짜 포맷터 (서버 + 클라이언트)
    '~/plugins/format-date',
    // API 헬퍼 (서버 + 클라이언트, Strapi 연동용)
    '~/plugins/api',
    // 토스트 알림 (클라이언트 전용 - 파일명에 .client.js)
    '~/plugins/toast.client'
  ],

  // 환경 변수
  env: {
    STRAPI_URL: process.env.STRAPI_URL || 'http://localhost:1337'
  },

  // 컴포넌트 자동 import (components/ 디렉토리)
  components: true,

  // 빌드 모듈 (빌드 시에만 필요, 프로덕션 번들에서 제외)
  buildModules: [
    '@nuxtjs/color-mode'
  ],

  // color-mode 설정
  colorMode: {
    preference: 'system', // 기본값: 시스템 설정 따름
    fallback: 'light',    // 시스템 설정 없을 때 기본값
    classSuffix: '',      // 클래스 접미사 (dark-mode 대신 dark)
  },

  // 모듈
  modules: [
    '@nuxtjs/axios'
  ],

  // Axios 설정
  axios: {
    baseURL: process.env.STRAPI_URL || 'http://localhost:1337'
  },

  // 라우터 설정 - 전역 미들웨어
  router: {
    middleware: ['logger']
  },

  // 빌드 설정
  build: {}
}
