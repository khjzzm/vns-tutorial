<template>
  <div class="counter-box">
    <button class="btn decrease" @click="$emit('update', value - 1)">-</button>
    <span class="value">{{ value }}</span>
    <button class="btn increase" @click="$emit('update', value + 1)">+</button>
  </div>
</template>

<script>
export default {
  name: 'CounterBox',
  props: {
    value: {
      type: Number,
      required: true
    },
    label: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.counter-box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}

.btn.decrease {
  background: #e74c3c;
  color: white;
}

.btn.decrease:hover {
  background: #c0392b;
  transform: scale(1.1);
}

.btn.increase {
  background: #42b883;
  color: white;
}

.btn.increase:hover {
  background: #3aa876;
  transform: scale(1.1);
}

.value {
  font-size: 2rem;
  font-weight: bold;
  min-width: 60px;
  text-align: center;
  color: #2c3e50;
}
</style>
