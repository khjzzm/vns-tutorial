// Vuex Store
// Nuxt 2에서는 store/ 디렉토리에 파일을 만들면 자동으로 Vuex가 활성화됩니다.

// State: 애플리케이션의 상태 (데이터)
export const state = () => ({
  count: 0,
  // 페이지 이동 로그
  logs: []
})

// Getters: state에서 파생된 값을 계산
export const getters = {
  doubleCount(state) {
    return state.count * 2
  },
  isPositive(state) {
    return state.count > 0
  }
}

// Mutations: state를 직접 변경하는 유일한 방법 (동기적)
export const mutations = {
  INCREMENT(state) {
    state.count++
  },
  DECREMENT(state) {
    state.count--
  },
  RESET(state) {
    state.count = 0
  },
  SET_COUNT(state, value) {
    state.count = value
  },
  // 로그 관련
  addLog(state, log) {
    state.logs.unshift(log)
    // 최대 20개만 유지
    if (state.logs.length > 20) {
      state.logs.pop()
    }
  },
  clearLogs(state) {
    state.logs = []
  }
}

// Actions: 비동기 작업을 처리하고, mutations를 호출
export const actions = {
  increment({ commit }) {
    commit('INCREMENT')
  },
  decrement({ commit }) {
    commit('DECREMENT')
  },
  reset({ commit }) {
    commit('RESET')
  },
  incrementBy({ commit, state }, amount) {
    commit('SET_COUNT', state.count + amount)
  },
  // 비동기 예제: 1초 후에 증가
  async incrementAsync({ commit }) {
    await new Promise(resolve => setTimeout(resolve, 1000))
    commit('INCREMENT')
  }
}
