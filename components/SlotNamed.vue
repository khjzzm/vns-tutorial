<template>
  <div class="slot-named">
    <div class="card-header">
      <slot name="header">기본 헤더</slot>
    </div>
    <div class="card-body">
      <slot>기본 본문 내용</slot>
    </div>
    <div class="card-footer">
      <slot name="footer">기본 푸터</slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SlotNamed'
}
</script>

<style scoped>
.slot-named {
  border: 2px solid #8e75ff;
  border-radius: 8px;
  overflow: hidden;
}

.card-header {
  background: #8e75ff;
  color: white;
  padding: 15px;
}

.card-header h3 {
  margin: 0;
  font-size: 16px;
}

.card-body {
  padding: 20px;
  background: #f8f9fa;
  min-height: 80px;
}

.card-body p {
  margin: 0 0 10px 0;
  color: #666;
}

.card-body p:last-child {
  margin-bottom: 0;
}

.card-footer {
  background: #f0f0f0;
  padding: 12px 15px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* 다크모드 */
html.dark .card-body {
  background: #27272a;
}

html.dark .card-body p {
  color: #a1a1aa;
}

html.dark .card-footer {
  background: #3f3f46;
}
</style>
