<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <slot name="header">
          <h3>모달 제목</h3>
        </slot>
        <button class="close-btn" @click="$emit('close')">&times;</button>
      </div>
      <div class="modal-body">
        <slot name="body">
          <p>모달 내용을 입력하세요.</p>
        </slot>
      </div>
      <div class="modal-footer">
        <slot name="footer">
          <button class="btn" @click="$emit('close')">닫기</button>
        </slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SlotModal'
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 450px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

.close-btn:hover {
  color: #e74c3c;
}

.modal-body {
  padding: 20px;
}

.modal-body p {
  margin: 0 0 10px 0;
  color: #666;
  line-height: 1.6;
}

.modal-body p:last-child {
  margin-bottom: 0;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 15px 20px;
  background: #f8f9fa;
  border-top: 1px solid #eee;
}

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

/* 다크모드 */
html.dark .modal {
  background: #27272a;
}

html.dark .modal-header {
  background: #3f3f46;
  border-color: #52525b;
}

html.dark .modal-header h3 {
  color: #e4e4e7;
}

html.dark .modal-body p {
  color: #a1a1aa;
}

html.dark .modal-footer {
  background: #3f3f46;
  border-color: #52525b;
}
</style>
