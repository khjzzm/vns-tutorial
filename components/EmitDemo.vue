<template>
  <div class="emit-demo">
    <div class="input-section">
      <input
        v-model="message"
        type="text"
        placeholder="메시지를 입력하세요"
        class="input"
      >
      <button class="btn btn-primary" @click="sendMessage">
        메시지 전송 ($emit)
      </button>
    </div>

    <div class="button-section">
      <button class="btn btn-secondary" @click="onClick">
        클릭 이벤트 전송
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmitDemo',
  data() {
    return {
      message: ''
    }
  },
  methods: {
    sendMessage() {
      if (this.message) {
        this.$emit('send-message', this.message)
        this.message = ''
      }
    },
    onClick() {
      this.$emit('click-button')
    }
  }
}
</script>

<style scoped>
.emit-demo {
  padding: 15px;
}

.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.input {
  flex: 1;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: #42b883;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-primary {
  background: #42b883;
  color: white;
}

.btn-primary:hover {
  background: #3aa876;
}

.btn-secondary {
  background: #35495e;
  color: white;
}

.btn-secondary:hover {
  background: #2c3e50;
}

.button-section {
  text-align: center;
}
</style>
