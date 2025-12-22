<template>
  <div>
    <h1>Directives (디렉티브)</h1>

    <!-- 디렉티브 소개 -->
    <Card title="Vue 디렉티브란?">
      <p class="description">
        디렉티브는 <code>v-</code> 접두사가 붙은 특수 속성입니다.<br>
        DOM 요소에 반응형 동작을 추가합니다.
      </p>

      <div class="directive-list">
        <div class="directive-item">
          <code>v-model</code>
          <span>양방향 데이터 바인딩</span>
        </div>
        <div class="directive-item">
          <code>v-for</code>
          <span>리스트 렌더링</span>
        </div>
        <div class="directive-item">
          <code>v-if / v-else</code>
          <span>조건부 렌더링</span>
        </div>
        <div class="directive-item">
          <code>v-show</code>
          <span>CSS display 토글</span>
        </div>
        <div class="directive-item">
          <code>v-bind (:)</code>
          <span>속성 바인딩</span>
        </div>
        <div class="directive-item">
          <code>v-on (@)</code>
          <span>이벤트 리스너</span>
        </div>
      </div>
    </Card>

    <!-- v-model 예제 -->
    <Card title="v-model (양방향 바인딩)">
      <div class="demo-box">
        <div class="input-row">
          <label>텍스트:</label>
          <input v-model="textInput" type="text" class="input" placeholder="입력하세요">
          <span class="result">{{ textInput }}</span>
        </div>

        <div class="input-row">
          <label>체크박스:</label>
          <input v-model="isChecked" type="checkbox">
          <span class="result">{{ isChecked ? '체크됨' : '체크 안됨' }}</span>
        </div>

        <div class="input-row">
          <label>셀렉트:</label>
          <select v-model="selected" class="input">
            <option value="vue">Vue</option>
            <option value="react">React</option>
            <option value="angular">Angular</option>
          </select>
          <span class="result">{{ selected }}</span>
        </div>
      </div>

      <pre v-pre>
&lt;input v-model="textInput" /&gt;
&lt;input v-model="isChecked" type="checkbox" /&gt;
&lt;select v-model="selected"&gt;...&lt;/select&gt;

// v-model 수식어
v-model.trim     // 앞뒤 공백 제거
v-model.number   // 숫자로 변환
v-model.lazy     // change 이벤트 시 동기화</pre>
    </Card>

    <!-- v-for 예제 -->
    <Card title="v-for (리스트 렌더링)">
      <div class="demo-box">
        <h4>사용자 추가</h4>
        <div class="controls">
          <input
            v-model="newUserName"
            type="text"
            placeholder="이름 입력"
            class="input"
            @keyup.enter="addUser"
          >
          <button class="btn" @click="addUser">추가</button>
        </div>

        <h4>사용자 목록 (v-for)</h4>
        <div class="user-list">
          <div
            v-for="(user, index) in users"
            :key="user.id"
            class="user-item"
          >
            <span class="index">{{ index + 1 }}</span>
            <span class="name">{{ user.name }}</span>
            <span class="email">{{ user.email }}</span>
            <button class="btn-small btn-danger" @click="removeUser(index)">삭제</button>
          </div>
        </div>
      </div>

      <pre v-pre>
&lt;div v-for="(user, index) in users" :key="user.id"&gt;
  {{ index }}: {{ user.name }}
&lt;/div&gt;

// :key는 필수! (고유 식별자)
// index 사용 가능하지만 id 권장</pre>
    </Card>

    <!-- v-if / v-show 예제 -->
    <Card title="v-if vs v-show">
      <div class="demo-box">
        <div class="toggle-buttons">
          <button class="btn" @click="showBox = !showBox">
            토글 (현재: {{ showBox ? 'ON' : 'OFF' }})
          </button>
        </div>

        <div class="compare-boxes">
          <div class="compare-item">
            <h4>v-if</h4>
            <div v-if="showBox" class="box green">v-if 박스</div>
            <p class="note">DOM에서 완전히 제거됨</p>
          </div>

          <div class="compare-item">
            <h4>v-show</h4>
            <div v-show="showBox" class="box blue">v-show 박스</div>
            <p class="note">display: none 처리</p>
          </div>
        </div>
      </div>

      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>v-if</th>
              <th>v-show</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>렌더링</td>
              <td>조건 true일 때만</td>
              <td>항상 렌더링</td>
            </tr>
            <tr>
              <td>토글 비용</td>
              <td>높음 (DOM 생성/제거)</td>
              <td>낮음 (CSS만 변경)</td>
            </tr>
            <tr>
              <td>초기 비용</td>
              <td>낮음</td>
              <td>높음</td>
            </tr>
            <tr>
              <td>사용</td>
              <td>자주 안 바뀔 때</td>
              <td>자주 바뀔 때</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre v-pre>
&lt;div v-if="show"&gt;조건부 렌더링&lt;/div&gt;
&lt;div v-else-if="other"&gt;다른 조건&lt;/div&gt;
&lt;div v-else&gt;기본값&lt;/div&gt;

&lt;div v-show="show"&gt;CSS 토글&lt;/div&gt;</pre>
    </Card>

    <!-- v-bind / v-on 예제 -->
    <Card title="v-bind (:) & v-on (@)">
      <div class="demo-box">
        <div class="bind-demo">
          <h4>v-bind (속성 바인딩)</h4>
          <img :src="imageUrl" :alt="imageAlt" class="demo-image">
          <p>
            <button class="btn-small" @click="changeImage">이미지 변경</button>
          </p>
        </div>

        <div class="on-demo">
          <h4>v-on (이벤트)</h4>
          <button class="btn" @click="clickCount++">
            클릭: {{ clickCount }}
          </button>
          <button class="btn" @click.once="onceCount++">
            .once: {{ onceCount }}
          </button>
        </div>
      </div>

      <pre v-pre>
// v-bind 축약
:src="imageUrl"      // v-bind:src
:class="{ active }"  // 동적 클래스
:style="{ color }"   // 동적 스타일

// v-on 축약 & 수식어
@click="handler"     // v-on:click
@click.stop          // 이벤트 전파 중단
@click.prevent       // 기본 동작 방지
@click.once          // 한 번만 실행
@keyup.enter         // Enter 키</pre>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'DirectivesPage',
  head() {
    return {
      title: 'Directives - Vue Tutorial'
    }
  },
  data() {
    return {
      // v-model
      textInput: '',
      isChecked: false,
      selected: 'vue',

      // v-for
      newUserName: '',
      users: [
        { id: 1, name: '김철수', email: 'chulsoo@example.com' },
        { id: 2, name: '이영희', email: 'younghee@example.com' },
        { id: 3, name: '박민수', email: 'minsu@example.com' }
      ],

      // v-if / v-show
      showBox: true,

      // v-bind / v-on
      imageUrl: '/avatar1.svg',
      imageAlt: 'Avatar 1',
      imageIndex: 1,
      clickCount: 0,
      onceCount: 0
    }
  },
  methods: {
    addUser() {
      if (!this.newUserName.trim()) return

      const newId = Math.max(...this.users.map(u => u.id), 0) + 1
      this.users.push({
        id: newId,
        name: this.newUserName,
        email: `${this.newUserName.toLowerCase().replace(/\s/g, '')}@example.com`
      })
      this.newUserName = ''
    },
    removeUser(index) {
      this.users.splice(index, 1)
    },
    changeImage() {
      this.imageIndex = (this.imageIndex % 3) + 1
      this.imageUrl = `/avatar${this.imageIndex}.svg`
      this.imageAlt = `Avatar ${this.imageIndex}`
    }
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */

.directive-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-top: 15px;
}

.directive-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 15px;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 3px solid #42b883;
}

.directive-item code {
  font-weight: bold;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.input-row label {
  min-width: 80px;
  font-weight: bold;
}

.result {
  color: #42b883;
  font-weight: bold;
}

.controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.controls .input {
  flex: 1;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #42b883;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

.btn:hover {
  background: #3aa876;
}

.btn-small {
  padding: 4px 10px;
  font-size: 12px;
  border: none;
  border-radius: 4px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

.btn-danger {
  background: #e74c3c;
}

.btn-danger:hover {
  background: #c0392b;
}

.user-list {
  margin-top: 10px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  margin-bottom: 8px;
}

.user-item .index {
  width: 25px;
  height: 25px;
  background: #42b883;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.user-item .name {
  font-weight: bold;
  min-width: 80px;
}

.user-item .email {
  color: #666;
  flex: 1;
}

.toggle-buttons {
  margin-bottom: 20px;
}

.compare-boxes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.compare-item {
  text-align: center;
}

.compare-item h4 {
  margin-bottom: 10px;
}

.box {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: white;
  font-weight: bold;
}

.box.green {
  background: #42b883;
}

.box.blue {
  background: #2196f3;
}

.note {
  margin-top: 10px;
  font-size: 12px;
  color: #666;
}

.comparison-table {
  margin: 20px 0;
  overflow-x: auto;
}

.comparison-table table {
  width: 100%;
  border-collapse: collapse;
}

.comparison-table th,
.comparison-table td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: center;
}

.comparison-table th {
  background: #f8f9fa;
}

.bind-demo,
.on-demo {
  margin-bottom: 20px;
}

.demo-image {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #eee;
}

.on-demo {
  display: flex;
  gap: 10px;
}

@media (max-width: 768px) {
  .compare-boxes {
    grid-template-columns: 1fr;
  }
}
</style>
