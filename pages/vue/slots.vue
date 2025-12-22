<template>
  <div>
    <h1>Slots (슬롯)</h1>

    <!-- 슬롯 개념 -->
    <Card title="Slots란?">
      <p class="description">
        슬롯은 부모 컴포넌트에서 자식 컴포넌트로 <strong>콘텐츠</strong>를 전달하는 방법입니다.<br>
        Props가 데이터를 전달한다면, Slots는 <strong>HTML/컴포넌트</strong>를 전달합니다.
      </p>

      <div class="concept-compare">
        <div class="compare-box">
          <h4>Props</h4>
          <p>데이터 전달</p>
          <code>:title="제목"</code>
        </div>
        <div class="compare-arrow">vs</div>
        <div class="compare-box highlight">
          <h4>Slots</h4>
          <p>콘텐츠(HTML) 전달</p>
          <code>&lt;Card&gt;내용&lt;/Card&gt;</code>
        </div>
      </div>
    </Card>

    <!-- 기본 슬롯 -->
    <Card title="기본 슬롯 (Default Slot)">
      <p class="description">
        컴포넌트 태그 사이에 넣은 콘텐츠가 <code>&lt;slot&gt;</code> 위치에 렌더링됩니다.
      </p>

      <div class="demo-box">
        <h4>예제</h4>
        <SlotBasic>
          <p>이 내용이 슬롯에 들어갑니다!</p>
          <button class="btn">버튼도 가능</button>
        </SlotBasic>
      </div>

      <div class="code-example">
        <div class="code-split">
          <div class="code-block">
            <h4>부모 (사용하는 곳)</h4>
            <pre v-pre>&lt;SlotBasic&gt;
  &lt;p&gt;이 내용이 슬롯에 들어갑니다!&lt;/p&gt;
  &lt;button&gt;버튼도 가능&lt;/button&gt;
&lt;/SlotBasic&gt;</pre>
          </div>
          <div class="code-block">
            <h4>자식 (SlotBasic.vue)</h4>
            <pre v-pre>&lt;template&gt;
  &lt;div class="slot-basic"&gt;
    &lt;div class="header"&gt;기본 슬롯 데모&lt;/div&gt;
    &lt;div class="content"&gt;
      &lt;slot&gt;&lt;/slot&gt;  &lt;!-- 여기에 렌더링 --&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;</pre>
          </div>
        </div>
      </div>
    </Card>

    <!-- 폴백 콘텐츠 -->
    <Card title="폴백 콘텐츠 (Fallback)">
      <p class="description">
        슬롯에 콘텐츠가 없을 때 보여줄 기본값을 설정할 수 있습니다.
      </p>

      <div class="demo-box">
        <div class="demo-row">
          <div class="demo-item">
            <h4>콘텐츠 있음</h4>
            <SlotBasic>
              <span>전달된 콘텐츠</span>
            </SlotBasic>
          </div>
          <div class="demo-item">
            <h4>콘텐츠 없음 (폴백)</h4>
            <SlotBasic></SlotBasic>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;!-- 자식 컴포넌트 --&gt;
&lt;slot&gt;
  기본 콘텐츠입니다 (폴백)
&lt;/slot&gt;</pre>
      </div>
    </Card>

    <!-- 이름 있는 슬롯 -->
    <Card title="이름 있는 슬롯 (Named Slots)">
      <p class="description">
        여러 슬롯을 구분하려면 <code>name</code> 속성을 사용합니다.<br>
        <code>v-slot:이름</code> 또는 단축 문법 <code>#이름</code>으로 지정합니다.
      </p>

      <div class="demo-box">
        <SlotNamed>
          <template #header>
            <h3>카드 제목입니다</h3>
          </template>

          <template #default>
            <p>본문 내용이 여기에 들어갑니다.</p>
            <p>여러 줄도 가능합니다.</p>
          </template>

          <template #footer>
            <button class="btn btn-sm">확인</button>
            <button class="btn btn-sm btn-secondary">취소</button>
          </template>
        </SlotNamed>
      </div>

      <div class="code-example">
        <div class="code-split">
          <div class="code-block">
            <h4>부모 (사용)</h4>
            <pre v-pre>&lt;SlotNamed&gt;
  &lt;template #header&gt;
    &lt;h3&gt;카드 제목&lt;/h3&gt;
  &lt;/template&gt;

  &lt;template #default&gt;
    &lt;p&gt;본문 내용&lt;/p&gt;
  &lt;/template&gt;

  &lt;template #footer&gt;
    &lt;button&gt;확인&lt;/button&gt;
  &lt;/template&gt;
&lt;/SlotNamed&gt;</pre>
          </div>
          <div class="code-block">
            <h4>자식 (SlotNamed.vue)</h4>
            <pre v-pre>&lt;template&gt;
  &lt;div class="card"&gt;
    &lt;div class="header"&gt;
      &lt;slot name="header"&gt;&lt;/slot&gt;
    &lt;/div&gt;
    &lt;div class="body"&gt;
      &lt;slot&gt;&lt;/slot&gt;  &lt;!-- default --&gt;
    &lt;/div&gt;
    &lt;div class="footer"&gt;
      &lt;slot name="footer"&gt;&lt;/slot&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;</pre>
          </div>
        </div>
      </div>

      <div class="syntax-note">
        <h4>문법 비교</h4>
        <table>
          <tr>
            <td><code>v-slot:header</code></td>
            <td>전체 문법</td>
          </tr>
          <tr>
            <td><code>#header</code></td>
            <td>단축 문법 (권장)</td>
          </tr>
          <tr>
            <td><code>#default</code> 또는 생략</td>
            <td>기본 슬롯</td>
          </tr>
        </table>
      </div>
    </Card>

    <!-- 범위 있는 슬롯 -->
    <Card title="범위 있는 슬롯 (Scoped Slots)">
      <p class="description">
        자식 컴포넌트의 데이터를 부모에서 사용할 수 있습니다.<br>
        <strong>리스트 렌더링을 커스터마이징</strong>할 때 자주 사용됩니다.
      </p>

      <div class="demo-box">
        <h4>사용자 목록 (Scoped Slot으로 커스터마이징)</h4>
        <SlotScoped :items="users">
          <template #item="{ item, index }">
            <div class="user-card">
              <span class="user-index">{{ index + 1 }}</span>
              <div class="user-info">
                <strong>{{ item.name }}</strong>
                <span class="user-role" :class="item.role">{{ item.role }}</span>
              </div>
              <span class="user-email">{{ item.email }}</span>
            </div>
          </template>
        </SlotScoped>
      </div>

      <div class="code-example">
        <div class="code-split">
          <div class="code-block">
            <h4>부모 (사용)</h4>
            <pre v-pre>&lt;SlotScoped :items="users"&gt;
  &lt;template #item="{ item, index }"&gt;
    &lt;div class="user-card"&gt;
      &lt;span&gt;{{ index + 1 }}&lt;/span&gt;
      &lt;strong&gt;{{ item.name }}&lt;/strong&gt;
      &lt;span&gt;{{ item.email }}&lt;/span&gt;
    &lt;/div&gt;
  &lt;/template&gt;
&lt;/SlotScoped&gt;</pre>
          </div>
          <div class="code-block">
            <h4>자식 (SlotScoped.vue)</h4>
            <pre v-pre>&lt;template&gt;
  &lt;ul class="list"&gt;
    &lt;li v-for="(item, index) in items" :key="index"&gt;
      &lt;!-- 자식 데이터를 부모에 전달 --&gt;
      &lt;slot name="item" :item="item" :index="index"&gt;
        {{ item }}  &lt;!-- 폴백 --&gt;
      &lt;/slot&gt;
    &lt;/li&gt;
  &lt;/ul&gt;
&lt;/template&gt;

&lt;script&gt;
export default {
  props: {
    items: Array
  }
}
&lt;/script&gt;</pre>
          </div>
        </div>
      </div>
    </Card>

    <!-- 실용 예제 -->
    <Card title="실용 예제: 모달 컴포넌트">
      <p class="description">
        슬롯을 활용한 재사용 가능한 모달 컴포넌트입니다.
      </p>

      <div class="demo-box">
        <button class="btn" @click="showModal = true">모달 열기</button>

        <SlotModal v-if="showModal" @close="showModal = false">
          <template #header>
            <h3>알림</h3>
          </template>

          <template #body>
            <p>슬롯을 사용하면 모달의 내용을 자유롭게 구성할 수 있습니다.</p>
            <p>헤더, 본문, 푸터를 각각 커스터마이징하세요!</p>
          </template>

          <template #footer>
            <button class="btn btn-sm btn-secondary" @click="showModal = false">닫기</button>
            <button class="btn btn-sm" @click="showModal = false">확인</button>
          </template>
        </SlotModal>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;SlotModal v-if="showModal" @close="showModal = false"&gt;
  &lt;template #header&gt;
    &lt;h3&gt;알림&lt;/h3&gt;
  &lt;/template&gt;

  &lt;template #body&gt;
    &lt;p&gt;모달 내용...&lt;/p&gt;
  &lt;/template&gt;

  &lt;template #footer&gt;
    &lt;button @click="showModal = false"&gt;닫기&lt;/button&gt;
    &lt;button @click="confirm"&gt;확인&lt;/button&gt;
  &lt;/template&gt;
&lt;/SlotModal&gt;</pre>
      </div>
    </Card>

    <!-- 정리 -->
    <Card title="Slots 정리">
      <div class="summary-grid">
        <div class="summary-item">
          <h4>기본 슬롯</h4>
          <code>&lt;slot&gt;&lt;/slot&gt;</code>
          <p>단일 콘텐츠 영역</p>
        </div>
        <div class="summary-item">
          <h4>이름 있는 슬롯</h4>
          <code>&lt;slot name="header"&gt;</code>
          <p>여러 영역 구분</p>
        </div>
        <div class="summary-item">
          <h4>범위 있는 슬롯</h4>
          <code>&lt;slot :item="item"&gt;</code>
          <p>자식 데이터 접근</p>
        </div>
        <div class="summary-item">
          <h4>폴백 콘텐츠</h4>
          <code>&lt;slot&gt;기본값&lt;/slot&gt;</code>
          <p>콘텐츠 없을 때 표시</p>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'SlotsPage',
  head() {
    return {
      title: 'Slots - Vue Tutorial'
    }
  },
  data() {
    return {
      showModal: false,
      users: [
        { name: '김철수', email: 'chulsoo@example.com', role: 'admin' },
        { name: '이영희', email: 'younghee@example.com', role: 'user' },
        { name: '박민수', email: 'minsu@example.com', role: 'user' }
      ]
    }
  }
}
</script>

<style scoped>
/* 개념 비교 */
.concept-compare {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 20px;
}

.compare-box {
  padding: 20px;
  background: white;
  border-radius: 8px;
  text-align: center;
  min-width: 150px;
  border: 2px solid #ddd;
}

.compare-box.highlight {
  border-color: #42b883;
  background: #e8f5e9;
}

.compare-box h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.compare-box p {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
}

.compare-arrow {
  font-weight: bold;
  color: #999;
  font-size: 18px;
}

/* 데모 박스 */
.demo-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.demo-item h4 {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #666;
}

/* 코드 예제 */
.code-example {
  margin-top: 20px;
}

.code-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.code-block h4 {
  margin: 0 0 10px 0;
  color: #42b883;
  font-size: 13px;
}

.code-block pre {
  margin: 0;
  font-size: 12px;
}

/* 문법 노트 */
.syntax-note {
  margin-top: 20px;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 8px;
}

.syntax-note h4 {
  margin: 0 0 10px 0;
  color: #1976d2;
  font-size: 14px;
}

.syntax-note table {
  width: 100%;
}

.syntax-note td {
  padding: 8px;
  border-bottom: 1px solid #90caf9;
}

.syntax-note td:first-child {
  font-family: monospace;
}

.syntax-note td:last-child {
  color: #666;
}

/* 사용자 카드 */
.user-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.user-index {
  width: 28px;
  height: 28px;
  background: #42b883;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: bold;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.user-info strong {
  color: #2c3e50;
}

.user-role {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  width: fit-content;
}

.user-role.admin {
  background: #ffebee;
  color: #c62828;
}

.user-role.user {
  background: #e3f2fd;
  color: #1565c0;
}

.user-email {
  margin-left: auto;
  color: #999;
  font-size: 13px;
}

/* 버튼 */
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

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.btn-secondary {
  background: #95a5a6;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

/* 요약 그리드 */
.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 15px;
}

.summary-item {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
  border-top: 3px solid #42b883;
}

.summary-item h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 14px;
}

.summary-item code {
  display: block;
  margin-bottom: 10px;
  font-size: 11px;
}

.summary-item p {
  margin: 0;
  color: #666;
  font-size: 13px;
}

@media (max-width: 768px) {
  .concept-compare {
    flex-direction: column;
  }

  .compare-arrow {
    transform: rotate(90deg);
  }

  .demo-row,
  .code-split {
    grid-template-columns: 1fr;
  }

  .user-card {
    flex-wrap: wrap;
  }

  .user-email {
    width: 100%;
    margin-left: 43px;
    margin-top: 5px;
  }
}

/* 다크모드 */
html.dark .concept-compare {
  background: #27272a;
}

html.dark .compare-box {
  background: #3f3f46;
  border-color: #52525b;
}

html.dark .compare-box.highlight {
  background: #14532d;
  border-color: #42b883;
}

html.dark .compare-box h4 {
  color: #e4e4e7;
}

html.dark .compare-box p {
  color: #a1a1aa;
}

html.dark .user-card {
  background: #3f3f46;
  border-color: #52525b;
}

html.dark .user-info strong {
  color: #e4e4e7;
}

html.dark .user-email {
  color: #71717a;
}

html.dark .syntax-note {
  background: #1e3a5f;
}

html.dark .syntax-note h4 {
  color: #60a5fa;
}

html.dark .syntax-note td {
  border-color: #3b82f6;
}

html.dark .summary-item {
  background: #27272a;
}

html.dark .summary-item h4 {
  color: #e4e4e7;
}

html.dark .summary-item p {
  color: #a1a1aa;
}
</style>
