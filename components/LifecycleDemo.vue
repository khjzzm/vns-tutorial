<template>
  <div class="lifecycle-demo">
    <p>카운트: <strong>{{ count }}</strong></p>
    <div class="buttons">
      <button @click="count--">-</button>
      <button @click="count++">+</button>
    </div>
    <p class="hint">버튼을 클릭하면 update 로그가 출력됩니다</p>
  </div>
</template>

<script>
export default {
  name: 'LifecycleDemo',
  props: {
    initialCount: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      count: this.initialCount
    }
  },
  beforeCreate() {
    // beforeCreate에서는 methods 접근 불가 → $emit 직접 호출
    const time = new Date().toLocaleTimeString()
    this.$emit('log', { time, hook: 'beforeCreate', type: 'create', message: '인스턴스 초기화 (data/methods 접근 불가)' })
  },
  created() {
    this.emitLog('created', 'create', `data 접근 가능: count = ${this.count}`)
  },
  beforeMount() {
    this.emitLog('beforeMount', 'mount', 'DOM 마운트 직전')
  },
  mounted() {
    this.emitLog('mounted', 'mount', 'DOM 마운트 완료!')
  },
  beforeUpdate() {
    this.emitLog('beforeUpdate', 'update', `업데이트 전: count = ${this.count}`)
  },
  updated() {
    this.emitLog('updated', 'update', `업데이트 후: count = ${this.count}`)
  },
  beforeDestroy() {
    this.emitLog('beforeDestroy', 'destroy', '컴포넌트 제거 직전')
  },
  destroyed() {
    this.emitLog('destroyed', 'destroy', '컴포넌트 제거 완료')
  },
  methods: {
    emitLog(hook, type, message) {
      const time = new Date().toLocaleTimeString()
      this.$emit('log', { time, hook, type, message })
    }
  }
}
</script>

<style scoped>
.lifecycle-demo {
  padding: 20px;
  background: linear-gradient(135deg, #42b883, #35495e);
  border-radius: 8px;
  color: white;
  text-align: center;
}

.lifecycle-demo p {
  margin: 10px 0;
}

.lifecycle-demo strong {
  font-size: 2rem;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin: 15px 0;
}

.buttons button {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: white;
  color: #35495e;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;
}

.buttons button:hover {
  transform: scale(1.1);
}

.hint {
  font-size: 12px;
  opacity: 0.8;
}
</style>
