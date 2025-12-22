<template>
  <div>
    <h1>Props & $emit (부모-자식 통신)</h1>

    <!-- 개념 설명 -->
    <Card title="통신 방향">
      <div class="flow-diagram">
        <div class="flow-item parent">
          <span>부모 컴포넌트</span>
        </div>
        <div class="flow-arrows">
          <div class="arrow down">
            <span>props</span>
            <span class="arrow-icon">↓</span>
          </div>
          <div class="arrow up">
            <span class="arrow-icon">↑</span>
            <span>$emit</span>
          </div>
        </div>
        <div class="flow-item child">
          <span>자식 컴포넌트</span>
        </div>
      </div>
    </Card>

    <!-- Props 예제 -->
    <Card title="Props: 부모 → 자식">
      <p class="description">
        부모가 자식에게 데이터를 전달합니다.
      </p>

      <div class="demo-box">
        <h4>부모 (이 페이지)</h4>
        <div class="controls">
          <div class="input-group">
            <label>제목:</label>
            <input v-model="cardTitle" type="text" class="input">
          </div>
          <div class="input-group">
            <label>색상:</label>
            <select v-model="cardColor" class="input">
              <option value="green">초록</option>
              <option value="blue">파랑</option>
              <option value="red">빨강</option>
            </select>
          </div>
        </div>

        <div class="child-area">
          <h4>자식 (PropsDemo 컴포넌트)</h4>
          <PropsDemo :title="cardTitle" :color="cardColor" />
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
&lt;!-- 부모에서 사용 --&gt;
&lt;PropsDemo :title="cardTitle" :color="cardColor" /&gt;

&lt;!-- 자식 컴포넌트 (PropsDemo.vue) --&gt;
&lt;script&gt;
export default {
  props: {
    title: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'green'
    }
  }
}
&lt;/script&gt;</pre>
      </div>
    </Card>

    <!-- $emit 예제 -->
    <Card title="$emit: 자식 → 부모">
      <p class="description">
        자식이 부모에게 이벤트를 전달합니다.
      </p>

      <div class="demo-box">
        <h4>부모 상태</h4>
        <p class="parent-state">
          받은 메시지: <strong>{{ receivedMessage || '(없음)' }}</strong>
        </p>
        <p class="parent-state">
          총 클릭 수: <strong>{{ totalClicks }}</strong>
        </p>

        <div class="child-area">
          <h4>자식 (EmitDemo 컴포넌트)</h4>
          <EmitDemo
            @send-message="handleMessage"
            @click-button="handleClick"
          />
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
&lt;!-- 부모에서 사용 --&gt;
&lt;EmitDemo
  @send-message="handleMessage"
  @click-button="handleClick"
/&gt;

&lt;script&gt;
methods: {
  handleMessage(msg) {
    this.receivedMessage = msg
  }
}
&lt;/script&gt;

&lt;!-- 자식 컴포넌트 (EmitDemo.vue) --&gt;
&lt;script&gt;
methods: {
  sendMessage() {
    this.$emit('send-message', this.message)
  },
  onClick() {
    this.$emit('click-button')
  }
}
&lt;/script&gt;</pre>
      </div>
    </Card>

    <!-- Props + Emit 조합 -->
    <Card title="실용 예제: 카운터 컴포넌트">
      <p class="description">
        props로 초기값을 받고, $emit으로 변경을 알립니다.
      </p>

      <div class="demo-box">
        <h4>부모 상태</h4>
        <p>카운터 A: <strong>{{ counterA }}</strong></p>
        <p>카운터 B: <strong>{{ counterB }}</strong></p>
        <p>총합: <strong>{{ counterA + counterB }}</strong></p>

        <div class="counters">
          <div class="counter-wrapper">
            <h4>카운터 A</h4>
            <CounterBox
              :value="counterA"
              label="A"
              @update="counterA = $event"
            />
          </div>
          <div class="counter-wrapper">
            <h4>카운터 B</h4>
            <CounterBox
              :value="counterB"
              label="B"
              @update="counterB = $event"
            />
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
&lt;!-- 부모 --&gt;
&lt;CounterBox
  :value="counterA"
  @update="counterA = $event"
/&gt;

&lt;!-- 자식 (CounterBox.vue) --&gt;
&lt;template&gt;
  &lt;div&gt;
    &lt;button @click="$emit('update', value - 1)"&gt;-&lt;/button&gt;
    &lt;span&gt;{{ value }}&lt;/span&gt;
    &lt;button @click="$emit('update', value + 1)"&gt;+&lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script&gt;
export default {
  props: {
    value: { type: Number, required: true }
  }
}
&lt;/script&gt;</pre>
      </div>
    </Card>

    <!-- Props 검증 -->
    <Card title="Props 검증 옵션">
      <div class="props-table">
        <table>
          <thead>
            <tr>
              <th>옵션</th>
              <th>설명</th>
              <th>예시</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>type</code></td>
              <td>타입 지정</td>
              <td>String, Number, Boolean, Array, Object, Function</td>
            </tr>
            <tr>
              <td><code>required</code></td>
              <td>필수 여부</td>
              <td>true / false</td>
            </tr>
            <tr>
              <td><code>default</code></td>
              <td>기본값</td>
              <td>'기본값' 또는 () => []</td>
            </tr>
            <tr>
              <td><code>validator</code></td>
              <td>커스텀 검증</td>
              <td>(value) => value > 0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'PropsEmitPage',
  head() {
    return {
      title: 'Props & Emit - Vue Tutorial'
    }
  },
  data() {
    return {
      // Props 예제
      cardTitle: 'Hello Vue!',
      cardColor: 'green',

      // Emit 예제
      receivedMessage: '',
      totalClicks: 0,

      // 카운터 예제
      counterA: 0,
      counterB: 0
    }
  },
  methods: {
    handleMessage(msg) {
      this.receivedMessage = msg
    },
    handleClick() {
      this.totalClicks++
    }
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */
.flow-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.flow-item {
  padding: 20px 40px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
}

.flow-item.parent {
  background: #e3f2fd;
  border: 2px solid #2196f3;
  color: #1976d2;
}

.flow-item.child {
  background: #e8f5e9;
  border: 2px solid #42b883;
  color: #2e7d32;
}

.flow-arrows {
  display: flex;
  gap: 60px;
  padding: 15px 0;
}

.arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: bold;
  font-size: 14px;
}

.arrow.down {
  color: #2196f3;
}

.arrow.up {
  color: #f44336;
}

.arrow-icon {
  font-size: 24px;
}

.demo-box h4 {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.controls {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.child-area {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  border: 2px dashed #42b883;
}

.parent-state {
  margin: 10px 0;
  padding: 10px;
  background: #fff;
  border-radius: 4px;
}

.counters {
  display: flex;
  gap: 30px;
  margin-top: 20px;
}

.counter-wrapper {
  flex: 1;
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  border: 2px dashed #42b883;
  text-align: center;
}

.counter-wrapper h4 {
  margin-bottom: 15px;
}

.code-example {
  margin-top: 15px;
}

.code-example pre {
  font-size: 12px;
  margin: 0;
}

.props-table {
  overflow-x: auto;
}

.props-table table {
  width: 100%;
  border-collapse: collapse;
}

.props-table th,
.props-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.props-table th {
  background: #f8f9fa;
  font-weight: bold;
}

.props-table tr:hover {
  background: #f8f9fa;
}

@media (max-width: 768px) {
  .controls {
    flex-direction: column;
  }

  .counters {
    flex-direction: column;
  }
}
</style>
