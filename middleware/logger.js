// 페이지 이동을 로깅하는 미들웨어
export default function ({ route, from, store }) {
  const timestamp = new Date().toLocaleTimeString('ko-KR')
  const fromPath = from?.path || '(직접 접속)'
  const toPath = route.path

  // 콘솔에 로깅
  console.log(`%c[${timestamp}] 페이지 이동`, 'color: #00dc82; font-weight: bold')
  console.log(`  From: ${fromPath}`)
  console.log(`  To: ${toPath}`)

  // store에 로그 저장 (있으면)
  if (store && store.commit) {
    store.commit('addLog', {
      time: timestamp,
      from: fromPath,
      to: toPath
    })
  }
}
