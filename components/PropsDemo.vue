<template>
  <div class="props-demo" :class="`color-${color}`">
    <h3>{{ title }}</h3>
    <p>이 컴포넌트는 부모로부터 props를 받았습니다:</p>
    <ul>
      <li>title: "{{ title }}"</li>
      <li>color: "{{ color }}"</li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'PropsDemo',
  props: {
    title: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'green',
      validator(value) {
        return ['green', 'blue', 'red'].includes(value)
      }
    }
  }
}
</script>

<style scoped>
.props-demo {
  padding: 20px;
  border-radius: 8px;
  color: white;
}

.props-demo.color-green {
  background: linear-gradient(135deg, #42b883, #35495e);
}

.props-demo.color-blue {
  background: linear-gradient(135deg, #2196f3, #1565c0);
}

.props-demo.color-red {
  background: linear-gradient(135deg, #f44336, #c62828);
}

.props-demo h3 {
  margin: 0 0 10px 0;
}

.props-demo p {
  margin: 0 0 10px 0;
  opacity: 0.9;
}

.props-demo ul {
  margin: 0;
  padding-left: 20px;
}

.props-demo li {
  margin: 5px 0;
  font-family: monospace;
}
</style>
