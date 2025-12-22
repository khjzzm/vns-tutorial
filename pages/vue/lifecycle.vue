<template>
  <div>
    <h1>Lifecycle Hooks (생명주기)</h1>

    <!-- 생명주기 다이어그램 -->
    <Card title="Vue 2 생명주기">
      <div class="lifecycle-diagram">
        <div class="phase">
          <div class="phase-title">생성</div>
          <div class="hook-box create">beforeCreate</div>
          <div class="hook-arrow">↓</div>
          <div class="hook-box create">created</div>
        </div>

        <div class="phase-arrow">→</div>

        <div class="phase">
          <div class="phase-title">마운트</div>
          <div class="hook-box mount">beforeMount</div>
          <div class="hook-arrow">↓</div>
          <div class="hook-box mount active">mounted</div>
        </div>

        <div class="phase-arrow">→</div>

        <div class="phase">
          <div class="phase-title">업데이트</div>
          <div class="hook-box update">beforeUpdate</div>
          <div class="hook-arrow">↓</div>
          <div class="hook-box update">updated</div>
        </div>

        <div class="phase-arrow">→</div>

        <div class="phase">
          <div class="phase-title">제거</div>
          <div class="hook-box destroy">beforeDestroy</div>
          <div class="hook-arrow">↓</div>
          <div class="hook-box destroy">destroyed</div>
        </div>
      </div>
    </Card>

    <!-- 각 Hook 설명 -->
    <Card title="Lifecycle Hooks 설명">
      <div class="hooks-table">
        <table>
          <thead>
            <tr>
              <th>Hook</th>
              <th>시점</th>
              <th>용도</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>beforeCreate</code></td>
              <td>인스턴스 초기화 직후</td>
              <td>data, methods 접근 불가</td>
            </tr>
            <tr>
              <td><code>created</code></td>
              <td>인스턴스 생성 완료</td>
              <td>API 호출, 데이터 초기화 (DOM 접근 불가)</td>
            </tr>
            <tr class="highlight">
              <td><code>beforeMount</code></td>
              <td>DOM 마운트 직전</td>
              <td>거의 사용 안 함</td>
            </tr>
            <tr class="highlight">
              <td><code>mounted</code></td>
              <td>DOM 마운트 완료</td>
              <td>DOM 조작, 외부 라이브러리 초기화, API 호출</td>
            </tr>
            <tr>
              <td><code>beforeUpdate</code></td>
              <td>데이터 변경 후, DOM 업데이트 전</td>
              <td>업데이트 전 상태 저장</td>
            </tr>
            <tr>
              <td><code>updated</code></td>
              <td>DOM 업데이트 완료</td>
              <td>DOM 의존 작업 (주의: 무한 루프)</td>
            </tr>
            <tr>
              <td><code>beforeDestroy</code></td>
              <td>인스턴스 제거 직전</td>
              <td>타이머 정리, 이벤트 리스너 해제</td>
            </tr>
            <tr>
              <td><code>destroyed</code></td>
              <td>인스턴스 제거 완료</td>
              <td>최종 정리 작업</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <!-- 실시간 로그 -->
    <Card title="실시간 Lifecycle 로그">
      <p class="description">
        아래 컴포넌트를 토글하면서 Lifecycle 로그를 확인하세요.
      </p>

      <div class="demo-box">
        <div class="toggle-section">
          <button class="btn" @click="showDemo = !showDemo">
            {{ showDemo ? '컴포넌트 제거' : '컴포넌트 생성' }}
          </button>
          <button class="btn btn-secondary" @click="clearLogs">
            로그 지우기
          </button>
        </div>

        <div class="demo-area">
          <div class="component-area">
            <h4>컴포넌트 영역</h4>
            <LifecycleDemo
              v-if="showDemo"
              :initial-count="5"
              @log="addLog"
            />
            <p v-else class="no-component">(컴포넌트 없음)</p>
          </div>

          <div class="log-area">
            <h4>Lifecycle 로그</h4>
            <ul v-if="logs.length" class="log-list">
              <li
                v-for="(log, index) in logs"
                :key="index"
                :class="log.type"
              >
                <span class="time">{{ log.time }}</span>
                <span class="hook">{{ log.hook }}</span>
                <span class="message">{{ log.message }}</span>
              </li>
            </ul>
            <p v-else class="no-log">로그가 없습니다</p>
          </div>
        </div>
      </div>
    </Card>

    <!-- 코드 예제 -->
    <Card title="코드 예제">
      <div class="code-example">
        <pre v-pre>
export default {
  data() {
    return { count: 0 }
  },

  // 1. 생성 단계
  beforeCreate() {
    // data, methods 접근 불가
    console.log('beforeCreate')
  },

  created() {
    // data, methods 사용 가능, DOM 접근 불가
    console.log('created', this.count)
    // API 호출 가능
    // this.fetchData()
  },

  // 2. 마운트 단계
  beforeMount() {
    // DOM 마운트 직전
    console.log('beforeMount')
  },

  mounted() {
    // DOM 접근 가능! (가장 많이 사용)
    console.log('mounted', this.$el)
    // 외부 라이브러리 초기화
    // 이벤트 리스너 등록
    window.addEventListener('resize', this.onResize)
  },

  // 3. 업데이트 단계
  beforeUpdate() {
    console.log('beforeUpdate')
  },

  updated() {
    console.log('updated')
  },

  // 4. 제거 단계
  beforeDestroy() {
    // 정리 작업! (타이머, 이벤트 리스너)
    console.log('beforeDestroy')
    window.removeEventListener('resize', this.onResize)
  },

  destroyed() {
    console.log('destroyed')
  }
}</pre>
      </div>
    </Card>

    <!-- 자주 쓰는 패턴 -->
    <Card title="자주 쓰는 패턴">
      <div class="patterns">
        <div class="pattern">
          <h4>API 호출</h4>
          <pre v-pre>
async created() {
  this.loading = true
  this.data = await fetchData()
  this.loading = false
}</pre>
        </div>

        <div class="pattern">
          <h4>이벤트 리스너</h4>
          <pre v-pre>
mounted() {
  window.addEventListener('scroll', this.onScroll)
},
beforeDestroy() {
  window.removeEventListener('scroll', this.onScroll)
}</pre>
        </div>

        <div class="pattern">
          <h4>타이머 정리</h4>
          <pre v-pre>
mounted() {
  this.timer = setInterval(() => {
    this.tick()
  }, 1000)
},
beforeDestroy() {
  clearInterval(this.timer)
}</pre>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'LifecyclePage',
  head() {
    return {
      title: 'Lifecycle - Vue Tutorial'
    }
  },
  data() {
    return {
      showDemo: false,
      logs: []
    }
  },
  methods: {
    addLog(log) {
      this.logs.unshift(log)
      // 최대 20개만 유지
      if (this.logs.length > 20) {
        this.logs.pop()
      }
    },
    clearLogs() {
      this.logs = []
    }
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */

/* Lifecycle Diagram */
.lifecycle-diagram {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
  padding: 20px;
  overflow-x: auto;
}

.phase {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.phase-title {
  font-weight: bold;
  margin-bottom: 10px;
  color: #666;
  font-size: 12px;
  text-transform: uppercase;
}

.hook-box {
  padding: 10px 15px;
  border-radius: 4px;
  font-size: 12px;
  font-family: monospace;
  color: white;
  min-width: 100px;
  text-align: center;
}

.hook-box.create { background: #9b59b6; }
.hook-box.mount { background: #42b883; }
.hook-box.update { background: #f39c12; }
.hook-box.destroy { background: #e74c3c; }
.hook-box.active { box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.5); }

.hook-arrow, .phase-arrow {
  color: #999;
  font-size: 18px;
  padding: 5px;
}

.phase-arrow {
  margin-top: 30px;
}

/* Table */
.hooks-table {
  overflow-x: auto;
}

.hooks-table table {
  width: 100%;
  border-collapse: collapse;
}

.hooks-table th,
.hooks-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.hooks-table th {
  background: #f8f9fa;
}

.hooks-table tr.highlight {
  background: #e8f5e9;
}

/* Demo */
.toggle-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  background: #42b883;
  color: white;
}

.btn:hover {
  background: #3aa876;
}

.btn-secondary {
  background: #95a5a6;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

.demo-area {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.component-area,
.log-area {
  background: #fff;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.component-area h4,
.log-area h4 {
  margin: 0 0 15px 0;
  color: #2c3e50;
  font-size: 14px;
}

.no-component,
.no-log {
  color: #999;
  font-style: italic;
  text-align: center;
  padding: 20px;
}

.log-list {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 300px;
  overflow-y: auto;
}

.log-list li {
  display: flex;
  gap: 10px;
  padding: 8px;
  border-radius: 4px;
  margin-bottom: 5px;
  font-size: 12px;
  font-family: monospace;
}

.log-list li.create { background: #f3e5f5; }
.log-list li.mount { background: #e8f5e9; }
.log-list li.update { background: #fff3e0; }
.log-list li.destroy { background: #ffebee; }

.log-list .time {
  color: #999;
  min-width: 70px;
}

.log-list .hook {
  font-weight: bold;
  min-width: 100px;
}

.log-list .message {
  color: #666;
}

/* Code */
.code-example pre {
  font-size: 12px;
  margin: 0;
}

.patterns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.pattern h4 {
  margin: 0 0 10px 0;
  color: #42b883;
}

.pattern pre {
  font-size: 11px;
  line-height: 1.4;
  margin: 0;
}

@media (max-width: 768px) {
  .lifecycle-diagram {
    flex-direction: column;
    align-items: center;
  }

  .phase-arrow {
    transform: rotate(90deg);
    margin: 10px 0;
  }

  .demo-area {
    grid-template-columns: 1fr;
  }
}
</style>
