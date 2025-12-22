<template>
  <div>
    <h1>Vuex (상태관리)</h1>

    <Card title="Vuex Store 사용 예제">
      <p class="description">
        이 카운터는 <strong>Vuex Store</strong>를 사용합니다.
        페이지를 이동해도 상태가 유지됩니다!
      </p>

      <div class="counter-display">
        <span class="count">{{ count }}</span>
      </div>

      <div class="buttons">
        <Button variant="danger" @click="decrement">- 감소</Button>
        <Button variant="secondary" @click="reset">초기화</Button>
        <Button variant="primary" @click="increment">+ 증가</Button>
      </div>

      <div class="buttons">
        <Button variant="secondary" @click="incrementBy(5)">+5 증가</Button>
        <Button variant="secondary" @click="incrementBy(10)">+10 증가</Button>
      </div>
    </Card>

    <Card title="Vuex 코드 설명">
      <div class="code-block">
        <h4>store/index.js</h4>
        <pre>
export const state = () => ({
  count: 0
})

export const mutations = {
  INCREMENT(state) {
    state.count++
  }
}

export const actions = {
  increment({ commit }) {
    commit('INCREMENT')
  }
}</pre>
      </div>

      <div class="code-block">
        <h4>컴포넌트에서 사용</h4>
        <pre>
computed: {
  count() {
    return this.$store.state.count
  }
},
methods: {
  increment() {
    this.$store.dispatch('increment')
  }
}</pre>
      </div>
    </Card>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'CounterPage',
  head() {
    return {
      title: '카운터 - Vue Tutorial'
    }
  },
  computed: {
    ...mapState(['count'])
  },
  methods: {
    ...mapActions(['increment', 'decrement', 'reset', 'incrementBy'])
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */
.description {
  text-align: center;
}

.counter-display {
  text-align: center;
  margin: 30px 0;
}

.count {
  font-size: 4rem;
  font-weight: bold;
  color: #42b883;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 10px;
}
</style>
