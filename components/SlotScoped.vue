<template>
  <ul class="slot-scoped">
    <li v-for="(item, index) in items" :key="index">
      <slot name="item" :item="item" :index="index">
        <!-- 폴백: 기본 렌더링 -->
        {{ item }}
      </slot>
    </li>
  </ul>
</template>

<script>
export default {
  name: 'SlotScoped',
  props: {
    items: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style scoped>
.slot-scoped {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.slot-scoped li {
  /* 스타일은 슬롯 콘텐츠에서 정의 */
}
</style>
