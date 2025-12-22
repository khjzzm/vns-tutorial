<template>
  <div>
    <h1>Computed vs Methods 비교</h1>

    <!-- 실행 횟수 확인 -->
    <Card title="캐싱 차이 확인">
      <p class="description">
        <strong>F12 → Console</strong>을 열고 버튼을 클릭해보세요.<br>
        computed는 의존 데이터가 변경될 때만, methods는 매번 실행됩니다.
      </p>

      <div class="demo-box">
        <div class="result">
          <div class="result-item">
            <span class="label">computed 결과:</span>
            <span class="value">{{ fullNameComputed }}</span>
          </div>
          <div class="result-item">
            <span class="label">methods 결과:</span>
            <span class="value">{{ fullNameMethod() }}</span>
          </div>
        </div>

        <div class="counter">
          <p>관련 없는 count 값: <strong>{{ count }}</strong></p>
          <button class="btn-demo" @click="count++">count++ (리렌더링 발생)</button>
        </div>
      </div>

      <div class="explanation">
        <p><strong>콘솔 결과:</strong></p>
        <ul>
          <li>버튼 클릭 → <code>methods 실행!</code> 출력 (매번)</li>
          <li>버튼 클릭 → <code>computed 실행!</code> 출력 안 됨 (캐싱)</li>
          <li>이름 변경 → 둘 다 출력</li>
        </ul>
      </div>
    </Card>

    <!-- 이름 변경 테스트 -->
    <Card title="의존 데이터 변경 시">
      <p class="description">
        이름을 변경하면 computed도 다시 실행됩니다. (콘솔 확인)
      </p>

      <div class="inputs">
        <div class="input-group">
          <label>성:</label>
          <input v-model="firstName" type="text" class="input">
        </div>
        <div class="input-group">
          <label>이름:</label>
          <input v-model="lastName" type="text" class="input">
        </div>
      </div>
    </Card>

    <!-- 실용적인 예제 -->
    <Card title="실용 예제: 쇼핑 카트">
      <div class="cart">
        <h4>상품 목록</h4>
        <div
          v-for="item in products"
          :key="item.id"
          class="product"
        >
          <span>{{ item.name }} - {{ item.price.toLocaleString() }}원</span>
          <div class="quantity">
            <button @click="decreaseQty(item)">-</button>
            <span>{{ item.qty }}</span>
            <button @click="increaseQty(item)">+</button>
          </div>
        </div>

        <div class="cart-summary">
          <p>총 수량: <strong>{{ totalQty }}개</strong> (computed)</p>
          <p>총 금액: <strong>{{ totalPrice.toLocaleString() }}원</strong> (computed)</p>
          <p>배송비: <strong>{{ shippingFee.toLocaleString() }}원</strong> (5만원 이상 무료)</p>
          <p class="total">최종 금액: <strong>{{ finalPrice.toLocaleString() }}원</strong></p>
        </div>
      </div>
    </Card>

    <!-- 언제 뭘 쓰나 -->
    <Card title="정리: 언제 뭘 쓰나?">
      <div class="summary">
        <div class="summary-item computed">
          <h4>computed</h4>
          <p>데이터 기반 계산</p>
          <ul>
            <li>필터링된 목록</li>
            <li>합계, 평균 계산</li>
            <li>포맷팅 (날짜, 가격)</li>
          </ul>
          <code v-pre>{{ totalPrice }}</code>
        </div>
        <div class="summary-item methods">
          <h4>methods</h4>
          <p>이벤트 핸들러, 액션</p>
          <ul>
            <li>버튼 클릭 처리</li>
            <li>API 호출</li>
            <li>폼 제출</li>
          </ul>
          <code>@click="handleSubmit"</code>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'ComputedVsMethodsPage',
  head() {
    return {
      title: 'Computed vs Methods - Vue Tutorial'
    }
  },
  data() {
    return {
      firstName: '김',
      lastName: '철수',
      count: 0,
      products: [
        { id: 1, name: '노트북', price: 1200000, qty: 1 },
        { id: 2, name: '마우스', price: 35000, qty: 2 },
        { id: 3, name: '키보드', price: 89000, qty: 1 }
      ]
    }
  },
  computed: {
    fullNameComputed() {
      console.log('computed 실행!')
      return this.firstName + this.lastName
    },
    totalQty() {
      return this.products.reduce((sum, p) => sum + p.qty, 0)
    },
    totalPrice() {
      return this.products.reduce((sum, p) => sum + (p.price * p.qty), 0)
    },
    shippingFee() {
      return this.totalPrice >= 50000 ? 0 : 3000
    },
    finalPrice() {
      return this.totalPrice + this.shippingFee
    }
  },
  methods: {
    fullNameMethod() {
      console.log('methods 실행!')
      return this.firstName + this.lastName
    },
    increaseQty(item) {
      item.qty++
    },
    decreaseQty(item) {
      if (item.qty > 0) {
        item.qty--
      }
    }
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */

.result {
  margin-bottom: 20px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  margin-bottom: 10px;
}

.result-item .label {
  font-weight: bold;
  min-width: 120px;
}

.result-item .value {
  color: #42b883;
  font-size: 1.2rem;
}

.counter {
  text-align: center;
  padding-top: 15px;
  border-top: 1px dashed #ddd;
}

.counter p {
  margin-bottom: 10px;
}

.btn-demo {
  padding: 10px 20px;
  font-size: 14px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-demo:hover {
  background-color: #3aa876;
}

.inputs {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
}

.inputs .input {
  width: 100px;
}

.cart h4 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.product {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 8px;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity button {
  width: 30px;
  height: 30px;
  border: none;
  background: #42b883;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.quantity button:hover {
  background: #3aa876;
}

.quantity span {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

.cart-summary {
  margin-top: 20px;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 4px;
}

.cart-summary p {
  margin: 8px 0;
}

.cart-summary .total {
  font-size: 1.2rem;
  color: #1976d2;
  padding-top: 10px;
  border-top: 1px solid #90caf9;
  margin-top: 10px;
}

.summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.summary-item {
  padding: 20px;
  border-radius: 8px;
}

.summary-item.computed {
  background: #e8f5e9;
  border: 2px solid #42b883;
}

.summary-item.methods {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.summary-item h4 {
  margin: 0 0 10px 0;
}

.summary-item.computed h4 {
  color: #42b883;
}

.summary-item.methods h4 {
  color: #2196f3;
}

.summary-item p {
  margin: 0 0 10px 0;
  color: #666;
}

.summary-item ul {
  margin: 0 0 15px 0;
  padding-left: 20px;
}

.summary-item li {
  margin: 5px 0;
}

.summary-item code {
  display: block;
  text-align: center;
}

@media (max-width: 768px) {
  .summary {
    grid-template-columns: 1fr;
  }
}

/* 페이지 고유 다크모드 */
html.dark .cart h4 {
  color: #e4e4e7;
}

html.dark .quantity span {
  color: #e4e4e7;
}

html.dark .cart-summary .total {
  color: #60a5fa;
  border-top-color: #3b82f6;
}
</style>
