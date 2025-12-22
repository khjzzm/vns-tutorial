<template>
  <div class="slot-basic">
    <div class="header">기본 슬롯 데모</div>
    <div class="content">
      <slot>기본 콘텐츠입니다 (폴백)</slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SlotBasic'
}
</script>

<style scoped>
.slot-basic {
  border: 2px solid #42b883;
  border-radius: 8px;
  overflow: hidden;
}

.header {
  background: #42b883;
  color: white;
  padding: 10px 15px;
  font-weight: bold;
  font-size: 14px;
}

.content {
  padding: 15px;
  background: #f8f9fa;
}

/* 다크모드 */
html.dark .content {
  background: #27272a;
}
</style>
