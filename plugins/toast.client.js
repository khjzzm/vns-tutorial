// 토스트 알림 플러그인 (클라이언트 전용)
// 파일명에 .client.js 붙이면 브라우저에서만 실행됨

export default ({ app }, inject) => {
  // 토스트 컨테이너 생성
  const createContainer = () => {
    let container = document.getElementById('toast-container')
    if (!container) {
      container = document.createElement('div')
      container.id = 'toast-container'
      container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
      `
      document.body.appendChild(container)
    }
    return container
  }

  // 토스트 표시 함수
  const showToast = (message, type = 'info', duration = 3000) => {
    const container = createContainer()

    // 토스트 요소 생성
    const toast = document.createElement('div')
    toast.style.cssText = `
      padding: 14px 20px;
      border-radius: 8px;
      color: white;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      animation: slideIn 0.3s ease;
      max-width: 350px;
    `

    // 타입별 색상
    const colors = {
      success: '#4caf50',
      error: '#f44336',
      warning: '#ff9800',
      info: '#2196f3'
    }

    // 타입별 아이콘
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    }

    toast.style.backgroundColor = colors[type] || colors.info
    toast.innerHTML = `<span style="font-size: 18px;">${icons[type] || icons.info}</span> ${message}`

    container.appendChild(toast)

    // 애니메이션 스타일 추가 (한 번만)
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style')
      style.id = 'toast-styles'
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }

    // 자동 제거
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease forwards'
      setTimeout(() => {
        toast.remove()
      }, 300)
    }, duration)

    return toast
  }

  // inject로 전역에서 사용 가능하게 등록
  // this.$toast.success('메시지') 형태로 사용
  inject('toast', {
    show: showToast,
    success: (msg, duration) => showToast(msg, 'success', duration),
    error: (msg, duration) => showToast(msg, 'error', duration),
    warning: (msg, duration) => showToast(msg, 'warning', duration),
    info: (msg, duration) => showToast(msg, 'info', duration)
  })
}
