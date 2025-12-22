// 전역 필터 플러그인
// Vue 2에서는 필터를 사용해서 템플릿에서 값을 변환할 수 있음
// 사용법: {{ value | filterName }}

import Vue from 'vue'

// 화폐 포맷 (한국 원화)
// {{ 10000 | currency }} → ₩10,000
Vue.filter('currency', (value, currency = 'KRW') => {
  if (value === null || value === undefined) return ''

  const num = Number(value)
  if (isNaN(num)) return value

  const options = {
    KRW: { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 },
    USD: { style: 'currency', currency: 'USD' },
    EUR: { style: 'currency', currency: 'EUR' },
    JPY: { style: 'currency', currency: 'JPY', maximumFractionDigits: 0 }
  }

  return new Intl.NumberFormat('ko-KR', options[currency] || options.KRW).format(num)
})

// 숫자 포맷 (천 단위 콤마)
// {{ 1234567 | number }} → 1,234,567
Vue.filter('number', (value, decimals = 0) => {
  if (value === null || value === undefined) return ''

  const num = Number(value)
  if (isNaN(num)) return value

  return new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(num)
})

// 퍼센트 포맷
// {{ 0.156 | percent }} → 15.6%
Vue.filter('percent', (value, decimals = 1) => {
  if (value === null || value === undefined) return ''

  const num = Number(value)
  if (isNaN(num)) return value

  return (num * 100).toFixed(decimals) + '%'
})

// 텍스트 자르기
// {{ longText | truncate(20) }} → "긴 텍스트가 있..."
Vue.filter('truncate', (value, length = 30, suffix = '...') => {
  if (!value) return ''

  const str = String(value)
  if (str.length <= length) return str

  return str.substring(0, length) + suffix
})

// 첫 글자 대문자
// {{ 'hello' | capitalize }} → Hello
Vue.filter('capitalize', (value) => {
  if (!value) return ''

  const str = String(value)
  return str.charAt(0).toUpperCase() + str.slice(1)
})

// 전체 대문자
// {{ 'hello' | uppercase }} → HELLO
Vue.filter('uppercase', (value) => {
  if (!value) return ''
  return String(value).toUpperCase()
})

// 전체 소문자
// {{ 'HELLO' | lowercase }} → hello
Vue.filter('lowercase', (value) => {
  if (!value) return ''
  return String(value).toLowerCase()
})

// 날짜 포맷 (간단 버전)
// {{ date | date }} → 2024.01.15
Vue.filter('date', (value, format = 'default') => {
  if (!value) return ''

  const d = new Date(value)
  if (isNaN(d.getTime())) return value

  const formats = {
    default: d.toLocaleDateString('ko-KR'),
    long: d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
    time: d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
    datetime: d.toLocaleString('ko-KR')
  }

  return formats[format] || formats.default
})

// 파일 크기 포맷
// {{ 1536000 | fileSize }} → 1.5 MB
Vue.filter('fileSize', (bytes) => {
  if (bytes === 0) return '0 Bytes'
  if (!bytes) return ''

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
})

// 전화번호 포맷
// {{ '01012345678' | phone }} → 010-1234-5678
Vue.filter('phone', (value) => {
  if (!value) return ''

  const num = String(value).replace(/[^0-9]/g, '')

  if (num.length === 11) {
    return num.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  } else if (num.length === 10) {
    return num.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')
  }

  return value
})

// 마스킹 (개인정보 보호)
// {{ 'email@example.com' | mask('email') }} → em***@example.com
Vue.filter('mask', (value, type = 'default') => {
  if (!value) return ''

  const str = String(value)

  switch (type) {
    case 'email': {
      const [local, domain] = str.split('@')
      if (!domain) return str
      return local.substring(0, 2) + '***@' + domain
    }
    case 'phone': {
      const num = str.replace(/[^0-9]/g, '')
      if (num.length >= 7) {
        return num.substring(0, 3) + '-****-' + num.substring(num.length - 4)
      }
      return str
    }
    case 'name': {
      if (str.length <= 1) return str
      if (str.length === 2) return str[0] + '*'
      return str[0] + '*'.repeat(str.length - 2) + str[str.length - 1]
    }
    default:
      return str.substring(0, 2) + '*'.repeat(Math.max(0, str.length - 2))
  }
})

// 복수형 처리 (영어)
// {{ count | pluralize('item') }} → 1 item / 2 items
Vue.filter('pluralize', (count, word, pluralWord) => {
  const num = Number(count) || 0
  if (num === 1) return `${num} ${word}`
  return `${num} ${pluralWord || word + 's'}`
})

console.log('[Filters] 전역 필터가 등록되었습니다.')
