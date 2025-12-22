// 날짜 포맷터 플러그인
// 서버 + 클라이언트 모두에서 실행

export default ({ app }, inject) => {
  const formatDate = (date, format = 'default') => {
    if (!date) return ''

    const d = new Date(date)

    // 유효하지 않은 날짜 체크
    if (isNaN(d.getTime())) {
      return '유효하지 않은 날짜'
    }

    const formats = {
      // 2024.01.15
      default: () => {
        return d.toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).replace(/\s/g, '')
      },

      // 2024년 1월 15일
      long: () => {
        return d.toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      },

      // 2024년 1월 15일 월요일
      full: () => {
        return d.toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          weekday: 'long'
        })
      },

      // 01/15
      short: () => {
        return d.toLocaleDateString('ko-KR', {
          month: '2-digit',
          day: '2-digit'
        }).replace(/\s/g, '')
      },

      // 14:30
      time: () => {
        return d.toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        })
      },

      // 오후 2:30
      time12: () => {
        return d.toLocaleTimeString('ko-KR', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        })
      },

      // 2024.01.15 14:30
      datetime: () => {
        return d.toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).replace(/\s/g, ' ')
      },

      // 방금 전, 5분 전, 1시간 전, 어제, 3일 전...
      relative: () => {
        const now = new Date()
        const diff = now - d
        const seconds = Math.floor(diff / 1000)
        const minutes = Math.floor(seconds / 60)
        const hours = Math.floor(minutes / 60)
        const days = Math.floor(hours / 24)
        const weeks = Math.floor(days / 7)
        const months = Math.floor(days / 30)
        const years = Math.floor(days / 365)

        if (seconds < 60) return '방금 전'
        if (minutes < 60) return `${minutes}분 전`
        if (hours < 24) return `${hours}시간 전`
        if (days === 1) return '어제'
        if (days < 7) return `${days}일 전`
        if (weeks < 4) return `${weeks}주 전`
        if (months < 12) return `${months}개월 전`
        return `${years}년 전`
      },

      // ISO 형식: 2024-01-15T14:30:00.000Z
      iso: () => {
        return d.toISOString()
      },

      // YYYY-MM-DD
      dash: () => {
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
      }
    }

    // 포맷 함수 실행
    const formatter = formats[format]
    if (formatter) {
      return formatter()
    }

    // 알 수 없는 포맷이면 기본 반환
    return formats.default()
  }

  // this.$formatDate(date, 'long') 형태로 사용
  inject('formatDate', formatDate)
}
