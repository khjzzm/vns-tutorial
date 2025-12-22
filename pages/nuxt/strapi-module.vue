<template>
  <div>
    <h1>@nuxtjs/strapi</h1>

    <Card title="@nuxtjs/strapi 모듈이란?">
      <p class="description">
        Strapi CMS 전용 Nuxt 모듈입니다.<br>
        <code>this.$strapi</code>로 Strapi API를 쉽게 호출할 수 있습니다.
      </p>

      <div class="warning-box">
        <strong>주의:</strong> 이 모듈은 <strong>Strapi v3/v4 전용</strong>입니다.<br>
        Strapi v5에서는 호환성 문제가 있어 사용할 수 없습니다.<br>
        v5 프로젝트에서는 <code>@nuxtjs/axios</code> 또는 Custom Plugin 방식을 사용하세요.
      </div>

      <div class="features">
        <div class="feature-item">
          <span class="icon">🎯</span>
          <div>
            <strong>Strapi 전용</strong>
            <p>find, findOne, create 등 메서드 제공</p>
          </div>
        </div>
        <div class="feature-item">
          <span class="icon">🔐</span>
          <div>
            <strong>인증 내장</strong>
            <p>로그인, 회원가입, JWT 자동 처리</p>
          </div>
        </div>
        <div class="feature-item">
          <span class="icon">📝</span>
          <div>
            <strong>Entity 관리</strong>
            <p>컨텐츠 타입별 CRUD 간편화</p>
          </div>
        </div>
      </div>
    </Card>

    <Card title="설치 및 설정">
      <div class="code-block">
        <h4>1. 설치</h4>
        <pre>npm install @nuxtjs/strapi</pre>
      </div>

      <div class="code-block">
        <h4>2. nuxt.config.js 설정</h4>
        <pre v-pre>
export default {
  modules: [
    '@nuxtjs/strapi'
  ],

  strapi: {
    url: 'http://localhost:1337',
    entities: ['posts', 'users'],  // 사용할 컨텐츠 타입
    key: ''  // API 토큰 (필요시)
  }
}</pre>
      </div>
    </Card>

    <Card title="주요 메서드">
      <div class="methods-table">
        <table>
          <thead>
            <tr>
              <th>메서드</th>
              <th>설명</th>
              <th>예시</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>find()</code></td>
              <td>목록 조회</td>
              <td><code>$strapi.find('posts')</code></td>
            </tr>
            <tr>
              <td><code>findOne()</code></td>
              <td>단일 조회</td>
              <td><code>$strapi.findOne('posts', id)</code></td>
            </tr>
            <tr>
              <td><code>create()</code></td>
              <td>생성</td>
              <td><code>$strapi.create('posts', data)</code></td>
            </tr>
            <tr>
              <td><code>update()</code></td>
              <td>수정</td>
              <td><code>$strapi.update('posts', id, data)</code></td>
            </tr>
            <tr>
              <td><code>delete()</code></td>
              <td>삭제</td>
              <td><code>$strapi.delete('posts', id)</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <Card title="사용 예제 (Strapi v3/v4)">
      <div class="info-box">
        이 모듈은 Strapi v5와 호환되지 않아 데모가 비활성화되어 있습니다.<br>
        아래는 Strapi v3/v4 프로젝트에서의 사용 예시입니다.
      </div>

      <div class="code-block">
        <h4>코드 (Strapi v3/v4 전용)</h4>
        <pre v-pre>
// 목록 조회
async fetchPosts() {
  const response = await this.$strapi.find('posts')
  this.posts = response.data
}

// 단일 조회
const post = await this.$strapi.findOne('posts', 1)

// 생성
await this.$strapi.create('posts', {
  data: { title: '제목', content: '내용' }
})

// 수정
await this.$strapi.update('posts', 1, {
  data: { title: '수정된 제목' }
})

// 삭제
await this.$strapi.delete('posts', 1)</pre>
      </div>

      <div class="version-note">
        <h4>Strapi 버전별 권장 방법</h4>
        <table>
          <tr>
            <td><strong>Strapi v3/v4</strong></td>
            <td>@nuxtjs/strapi 모듈 사용 가능</td>
          </tr>
          <tr>
            <td><strong>Strapi v5</strong></td>
            <td>@nuxtjs/axios 또는 Custom Plugin 사용</td>
          </tr>
        </table>
      </div>
    </Card>

    <Card title="인증 기능">
      <p class="description">
        Strapi 모듈은 인증 기능도 내장하고 있습니다.
      </p>

      <div class="code-block">
        <h4>로그인 / 회원가입</h4>
        <pre v-pre>
// 로그인
await this.$strapi.login({
  identifier: 'user@example.com',
  password: 'password123'
})

// 회원가입
await this.$strapi.register({
  username: 'newuser',
  email: 'new@example.com',
  password: 'password123'
})

// 현재 사용자 정보
const user = this.$strapi.user

// 로그아웃
await this.$strapi.logout()</pre>
      </div>

      <div class="auth-note">
        <h4>인증 상태 확인</h4>
        <pre v-pre>
// 템플릿에서
&lt;div v-if="$strapi.user"&gt;
  안녕하세요, {{ $strapi.user.username }}님!
&lt;/div&gt;
&lt;div v-else&gt;
  로그인이 필요합니다
&lt;/div&gt;</pre>
      </div>
    </Card>

    <Card title="방법 비교: 언제 뭘 쓸까?">
      <div class="comparison">
        <div class="compare-item">
          <h4>@nuxtjs/strapi</h4>
          <ul>
            <li>Strapi v3/v4 프로젝트</li>
            <li>인증 기능이 필요할 때</li>
            <li>빠른 프로토타이핑</li>
          </ul>
          <div class="verdict warning">Strapi v5와 호환성 문제 가능</div>
        </div>

        <div class="compare-item">
          <h4>@nuxtjs/axios</h4>
          <ul>
            <li>범용적인 API 호출</li>
            <li>Strapi 외 다른 백엔드</li>
            <li>세밀한 요청 제어</li>
          </ul>
          <div class="verdict good">안정적이고 유연함</div>
        </div>

        <div class="compare-item recommended">
          <h4>Custom Plugin</h4>
          <ul>
            <li>Strapi v5 사용 시</li>
            <li>API 로직 중앙 관리</li>
            <li>프로젝트 맞춤 설정</li>
          </ul>
          <div class="verdict best">Strapi v5 권장 방식</div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'StrapiModulePage',
  head() {
    return {
      title: '@nuxtjs/strapi - Nuxt Tutorial'
    }
  }
  // 참고: @nuxtjs/strapi 모듈은 Strapi v5와 호환되지 않아
  // 이 페이지는 문서/참고용으로만 제공됩니다.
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

.warning-box {
  padding: 15px;
  background: #fff3e0;
  border-left: 3px solid #f39c12;
  border-radius: 4px;
  margin-bottom: 20px;
  color: #e67e22;
}

.warning-box strong {
  color: #d35400;
}

.info-box {
  padding: 15px;
  background: #e3f2fd;
  border-left: 3px solid #2196f3;
  border-radius: 4px;
  margin-bottom: 20px;
  color: #1565c0;
}

.version-note {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.version-note h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.version-note table {
  width: 100%;
}

.version-note td {
  padding: 8px;
  border-bottom: 1px solid #ddd;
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

.auth-note {
  margin-top: 20px;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 8px;
}

.auth-note h4 {
  color: #1976d2;
  margin: 0 0 10px 0;
}

.auth-note pre {
  margin: 0;
}

.comparison {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.compare-item {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px solid #ddd;
}

.compare-item.recommended {
  border-color: #42b883;
  background: #e8f5e9;
}

.compare-item h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.compare-item.recommended h4 {
  color: #42b883;
}

.compare-item ul {
  margin: 0 0 15px 0;
  padding-left: 20px;
}

.compare-item li {
  margin: 8px 0;
  color: #666;
}

.verdict {
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  text-align: center;
}

.verdict.warning {
  background: #fff3e0;
  color: #e67e22;
}

.verdict.good {
  background: #e3f2fd;
  color: #1976d2;
}

.verdict.best {
  background: #42b883;
  color: white;
}

@media (max-width: 900px) {
  .comparison {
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

html.dark .warning-box {
  background: #422006;
  color: #fbbf24;
}

html.dark .warning-box strong {
  color: #f59e0b;
}

html.dark .info-box {
  background: #1e3a5f;
  color: #60a5fa;
}

html.dark .version-note {
  background: #27272a;
}

html.dark .version-note h4 {
  color: #e4e4e7;
}

html.dark .version-note td {
  border-color: #3f3f46;
}

html.dark .methods-table th {
  background: #27272a;
}

html.dark .auth-note {
  background: #1e3a5f;
}

html.dark .auth-note h4 {
  color: #60a5fa;
}

html.dark .compare-item {
  background: #27272a;
  border-color: #3f3f46;
}

html.dark .compare-item.recommended {
  background: #14532d;
  border-color: #42b883;
}

html.dark .compare-item h4 {
  color: #e4e4e7;
}

html.dark .compare-item li {
  color: #a1a1aa;
}
</style>
