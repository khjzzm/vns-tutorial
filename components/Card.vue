<template>
  <div class="card">
    <div v-if="title" class="card-header">
      <h3>{{ title }}</h3>
    </div>
    <div class="card-body">
      <!-- slot: 부모에서 전달하는 내용이 여기에 렌더링됨 -->
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Card',
  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 20px;
}

.card-header {
  background-color: #42b883;
  color: white;
  padding: 15px 20px;
}

.card-header h3 {
  margin: 0;
  font-size: 1.1rem;
}

.card-body {
  padding: 20px;
}

/* 다크모드 */
:root.dark .card,
html.dark .card {
  background: #27272a;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

:root.dark .card-body,
html.dark .card-body {
  color: #e4e4e7;
}

:root.dark .card-body p,
html.dark .card-body p {
  color: #d4d4d8;
}
</style>
