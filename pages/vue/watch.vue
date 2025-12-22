<template>
  <div>
    <h1>Watch (감시자)</h1>

    <!-- 기본 watch -->
    <Card title="기본 Watch">
      <p class="description">
        데이터가 변경될 때 특정 작업을 수행합니다.<br>
        입력하면 콘솔에서 이전값 → 새값 변화를 확인하세요.
      </p>

      <div class="demo-box">
        <div class="input-group">
          <label>이름:</label>
          <input v-model="name" type="text" class="input" placeholder="이름을 입력하세요">
        </div>
        <p class="result">입력된 이름: <strong>{{ name }}</strong></p>
        <p class="log">마지막 변경: {{ lastChange }}</p>
      </div>
    </Card>

    <!-- 검색 디바운스 -->
    <Card title="실용 예제: 검색 디바운스">
      <p class="description">
        입력이 멈춘 후 500ms 뒤에 검색을 실행합니다.<br>
        API 호출 최적화에 자주 사용됩니다.
      </p>

      <div class="demo-box">
        <div class="input-group">
          <label>검색어:</label>
          <input
            v-model="searchQuery"
            type="text"
            class="input input-wide"
            placeholder="검색어를 입력하세요..."
          >
        </div>

        <div class="search-status">
          <span v-if="isSearching" class="searching">검색 중...</span>
          <span v-else-if="searchResult" class="searched">
            "{{ searchResult }}" 검색 완료!
          </span>
          <span v-else class="waiting">검색어를 입력하세요</span>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
watch: {
  searchQuery(newVal) {
    // 이전 타이머 취소
    clearTimeout(this.searchTimer)

    // 500ms 후 검색 실행
    this.searchTimer = setTimeout(() => {
      this.doSearch(newVal)
    }, 500)
  }
}</pre>
      </div>
    </Card>

    <!-- deep watch -->
    <Card title="Deep Watch (객체 감시)">
      <p class="description">
        객체 내부 속성 변경을 감시하려면 <code>deep: true</code>가 필요합니다.
      </p>

      <div class="demo-box">
        <h4>사용자 정보</h4>
        <div class="user-form">
          <div class="input-group">
            <label>이름:</label>
            <input v-model="user.name" type="text" class="input">
          </div>
          <div class="input-group">
            <label>나이:</label>
            <input v-model.number="user.age" type="number" class="input">
          </div>
          <div class="input-group">
            <label>이메일:</label>
            <input v-model="user.email" type="text" class="input input-wide">
          </div>
        </div>

        <div class="change-log">
          <h4>변경 로그 (최근 5개)</h4>
          <ul v-if="userChangeLogs.length">
            <li v-for="(log, index) in userChangeLogs" :key="index">
              {{ log }}
            </li>
          </ul>
          <p v-else class="no-log">아직 변경 없음</p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
watch: {
  user: {
    handler(newVal, oldVal) {
      console.log('user 변경됨!', newVal)
    },
    deep: true  // 내부 속성까지 감시
  }
}</pre>
      </div>
    </Card>

    <!-- immediate -->
    <Card title="Immediate (즉시 실행)">
      <p class="description">
        <code>immediate: true</code>를 사용하면 컴포넌트 생성 시 즉시 실행됩니다.<br>
        초기 데이터 로딩에 유용합니다.
      </p>

      <div class="demo-box">
        <div class="input-group">
          <label>카테고리:</label>
          <select v-model="selectedCategory" class="input">
            <option value="all">전체</option>
            <option value="tech">기술</option>
            <option value="life">생활</option>
            <option value="food">음식</option>
          </select>
        </div>

        <div class="category-result">
          <p v-if="isCategoryLoading">카테고리 로딩 중...</p>
          <div v-else>
            <p>선택된 카테고리: <strong>{{ selectedCategory }}</strong></p>
            <p>항목 수: <strong>{{ categoryItems.length }}개</strong></p>
            <ul>
              <li v-for="item in categoryItems" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>
watch: {
  selectedCategory: {
    handler(category) {
      this.loadCategory(category)
    },
    immediate: true  // 생성 시 즉시 실행
  }
}</pre>
      </div>
    </Card>

    <!-- computed vs watch -->
    <Card title="Computed vs Watch 비교">
      <div class="comparison">
        <div class="compare-item">
          <h4>computed</h4>
          <ul>
            <li>값을 <strong>반환</strong>해야 함</li>
            <li>템플릿에서 바로 사용</li>
            <li>캐싱됨</li>
            <li>동기적</li>
          </ul>
          <div class="use-case">
            <strong>사용:</strong> 데이터 가공, 필터링, 포맷팅
          </div>
        </div>
        <div class="compare-item">
          <h4>watch</h4>
          <ul>
            <li>값을 반환하지 않음</li>
            <li>사이드 이펙트 처리</li>
            <li>캐싱 없음</li>
            <li>비동기 가능</li>
          </ul>
          <div class="use-case">
            <strong>사용:</strong> API 호출, 디바운스, 로깅
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'WatchPage',
  head() {
    return {
      title: 'Watch - Vue Tutorial'
    }
  },
  data() {
    return {
      // 기본 watch
      name: '',
      lastChange: '-',

      // 검색 디바운스
      searchQuery: '',
      searchResult: '',
      isSearching: false,
      searchTimer: null,

      // deep watch
      user: {
        name: '홍길동',
        age: 25,
        email: 'hong@example.com'
      },
      userChangeLogs: [],

      // immediate
      selectedCategory: 'all',
      categoryItems: [],
      isCategoryLoading: false
    }
  },
  watch: {
    // 기본 watch
    name(newVal, oldVal) {
      console.log(`name 변경: "${oldVal}" → "${newVal}"`)
      this.lastChange = `"${oldVal || '(없음)'}" → "${newVal || '(없음)'}"`
    },

    // 검색 디바운스
    searchQuery(newVal) {
      // 이전 타이머 취소
      if (this.searchTimer) {
        clearTimeout(this.searchTimer)
      }

      if (!newVal) {
        this.searchResult = ''
        this.isSearching = false
        return
      }

      this.isSearching = true

      // 500ms 디바운스
      this.searchTimer = setTimeout(() => {
        this.doSearch(newVal)
      }, 500)
    },

    // deep watch - 객체 내부 감시
    user: {
      handler(newVal) {
        const log = `${new Date().toLocaleTimeString()} - 이름: ${newVal.name}, 나이: ${newVal.age}, 이메일: ${newVal.email}`
        this.userChangeLogs.unshift(log)

        // 최근 5개만 유지
        if (this.userChangeLogs.length > 5) {
          this.userChangeLogs.pop()
        }

        console.log('user 변경됨:', newVal)
      },
      deep: true
    },

    // immediate - 즉시 실행
    selectedCategory: {
      handler(category) {
        this.loadCategory(category)
      },
      immediate: true
    }
  },
  methods: {
    doSearch(query) {
      // 실제로는 API 호출
      console.log(`검색 실행: "${query}"`)
      this.searchResult = query
      this.isSearching = false
    },

    async loadCategory(category) {
      this.isCategoryLoading = true

      // API 호출 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 300))

      const data = {
        all: ['Vue.js 시작하기', '맛집 탐방', '스마트폰 리뷰', '집밥 레시피'],
        tech: ['Vue.js 시작하기', '스마트폰 리뷰', 'React vs Vue'],
        life: ['주말 여행 코스', '인테리어 팁', '운동 루틴'],
        food: ['맛집 탐방', '집밥 레시피', '카페 추천']
      }

      this.categoryItems = data[category] || []
      this.isCategoryLoading = false
      console.log(`카테고리 "${category}" 로드 완료`)
    }
  },
  beforeDestroy() {
    // 컴포넌트 제거 시 타이머 정리
    if (this.searchTimer) {
      clearTimeout(this.searchTimer)
    }
  }
}
</script>

<style scoped>
/* 페이지 고유 스타일 */

.input {
  width: 150px;
}

.input-wide {
  width: 250px;
}

select.input {
  cursor: pointer;
}

.result {
  margin: 10px 0;
  color: #2c3e50;
}

.log {
  color: #666;
  font-size: 14px;
  background: #fff;
  padding: 10px;
  border-radius: 4px;
  border-left: 3px solid #42b883;
}

.search-status {
  padding: 15px;
  text-align: center;
  border-radius: 4px;
  margin-top: 10px;
}

.searching {
  color: #f39c12;
  font-weight: bold;
}

.searched {
  color: #42b883;
  font-weight: bold;
}

.waiting {
  color: #999;
}

.user-form {
  margin-bottom: 20px;
}

.change-log {
  background: #fff;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.change-log h4 {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #666;
}

.change-log ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.change-log li {
  padding: 8px;
  background: #f0f0f0;
  margin-bottom: 5px;
  border-radius: 4px;
  font-size: 13px;
  font-family: monospace;
}

.no-log {
  color: #999;
  font-style: italic;
  margin: 0;
}

.category-result {
  margin-top: 15px;
  padding: 15px;
  background: #fff;
  border-radius: 4px;
}

.category-result ul {
  margin: 10px 0 0 0;
  padding-left: 20px;
}

.category-result li {
  padding: 5px 0;
}

.code-example {
  margin-top: 15px;
}

.code-example pre {
  margin: 0;
}

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.compare-item {
  padding: 20px;
  border-radius: 8px;
  background: #f8f9fa;
}

.compare-item:first-child {
  border: 2px solid #42b883;
}

.compare-item:last-child {
  border: 2px solid #9b59b6;
}

.compare-item h4 {
  margin: 0 0 15px 0;
}

.compare-item:first-child h4 {
  color: #42b883;
}

.compare-item:last-child h4 {
  color: #9b59b6;
}

.compare-item ul {
  margin: 0 0 15px 0;
  padding-left: 20px;
}

.compare-item li {
  margin: 8px 0;
}

.use-case {
  padding: 10px;
  background: #fff;
  border-radius: 4px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .comparison {
    grid-template-columns: 1fr;
  }

  .input-wide {
    width: 100%;
  }
}
</style>
