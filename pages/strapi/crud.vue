<template>
  <div>
    <h1>CRUD 구현</h1>

    <!-- CREATE -->
    <Card title="Create - 게시글 작성">
      <form @submit.prevent="createPost" class="post-form">
        <div class="form-group">
          <label>제목 *</label>
          <input
            v-model="newPost.title"
            type="text"
            placeholder="제목을 입력하세요"
            required
            maxlength="200"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>작성자</label>
            <input
              v-model="newPost.author"
              type="text"
              placeholder="작성자"
            />
          </div>
          <div class="form-group">
            <label>카테고리</label>
            <select v-model="newPost.category">
              <option value="general">일반</option>
              <option value="tech">기술</option>
              <option value="life">생활</option>
              <option value="etc">기타</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>내용</label>
          <textarea
            v-model="newPost.content"
            placeholder="내용을 입력하세요"
            rows="4"
          ></textarea>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" :disabled="creating">
            {{ creating ? '작성 중...' : '게시글 작성' }}
          </button>
          <button type="button" class="btn btn-secondary" @click="resetForm">
            초기화
          </button>
        </div>
      </form>

      <div class="code-example">
        <h4>POST 요청 예시</h4>
        <pre class="code-block"><code>// $api 플러그인 사용
const response = await this.$api.post('/api/tutorial-posts', {
  data: {
    title: '제목',
    content: '내용',
    author: '작성자',
    category: 'tech'
  }
})

// 응답
{
  "data": {
    "id": 1,
    "documentId": "abc123xyz",
    "title": "제목",
    ...
  }
}</code></pre>
      </div>
    </Card>

    <!-- READ & UPDATE & DELETE -->
    <Card title="Read / Update / Delete - 게시글 관리">
      <div class="toolbar">
        <button class="btn" @click="fetchPosts" :disabled="loading">
          {{ loading ? '로딩 중...' : '새로고침' }}
        </button>
        <span class="post-count">총 {{ posts.length }}개</span>
      </div>

      <!-- 로딩 -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <span>데이터를 불러오는 중...</span>
      </div>

      <!-- 에러 -->
      <div v-else-if="error" class="error-state">
        <span class="error-icon">⚠️</span>
        <p>{{ error }}</p>
      </div>

      <!-- 게시글 목록 -->
      <div v-else class="crud-list">
        <div
          v-for="post in posts"
          :key="post.documentId"
          :class="['crud-item', { editing: editingId === post.documentId }]"
        >
          <!-- 보기 모드 -->
          <template v-if="editingId !== post.documentId">
            <div class="item-content">
              <div class="item-header">
                <span :class="['category-badge', post.category]">
                  {{ getCategoryLabel(post.category) }}
                </span>
                <span class="item-id">ID: {{ post.id }}</span>
              </div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.content || '(내용 없음)' }}</p>
              <div class="item-meta">
                <span>👤 {{ post.author }}</span>
                <span>👁️ {{ post.views || 0 }}</span>
                <span>📅 {{ $formatDate(post.createdAt, 'short') }}</span>
              </div>
            </div>
            <div class="item-actions">
              <button class="btn btn-sm btn-edit" @click="startEdit(post)">
                ✏️ 수정
              </button>
              <button class="btn btn-sm btn-delete" @click="confirmDelete(post)">
                🗑️ 삭제
              </button>
            </div>
          </template>

          <!-- 수정 모드 -->
          <template v-else>
            <form @submit.prevent="updatePost" class="edit-form">
              <div class="form-group">
                <label>제목</label>
                <input v-model="editData.title" type="text" required />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>작성자</label>
                  <input v-model="editData.author" type="text" />
                </div>
                <div class="form-group">
                  <label>카테고리</label>
                  <select v-model="editData.category">
                    <option value="general">일반</option>
                    <option value="tech">기술</option>
                    <option value="life">생활</option>
                    <option value="etc">기타</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label>내용</label>
                <textarea v-model="editData.content" rows="3"></textarea>
              </div>
              <div class="edit-actions">
                <button type="submit" class="btn btn-sm btn-primary" :disabled="updating">
                  {{ updating ? '저장 중...' : '저장' }}
                </button>
                <button type="button" class="btn btn-sm btn-secondary" @click="cancelEdit">
                  취소
                </button>
              </div>
            </form>
          </template>
        </div>

        <div v-if="posts.length === 0" class="empty-state">
          <span class="empty-icon">📭</span>
          <p>게시글이 없습니다. 위에서 첫 게시글을 작성해보세요!</p>
        </div>
      </div>
    </Card>

    <!-- UPDATE 코드 예시 -->
    <Card title="Update - 수정 요청">
      <div class="code-example">
        <pre class="code-block"><code>// PUT 요청 (/api/tutorial-posts/:documentId)
const response = await this.$api.put(`/api/tutorial-posts/${documentId}`, {
  data: {
    title: '수정된 제목',
    content: '수정된 내용',
    author: '수정된 작성자',
    category: 'life'
  }
})

// ⚠️ 주의: Strapi v5는 부분 업데이트 지원
// 변경할 필드만 보내도 됩니다
await this.$api.put(`/api/tutorial-posts/${documentId}`, {
  data: { title: '제목만 수정' }
})</code></pre>
      </div>
    </Card>

    <!-- DELETE 코드 예시 -->
    <Card title="Delete - 삭제 요청">
      <div class="code-example">
        <pre class="code-block"><code>// DELETE 요청 (/api/tutorial-posts/:documentId)
const response = await this.$api.delete(`/api/tutorial-posts/${documentId}`)

// 응답: 삭제된 데이터 반환
{
  "data": {
    "id": 1,
    "documentId": "abc123xyz",
    "title": "삭제된 글",
    ...
  }
}

// ⚠️ 주의: 삭제는 되돌릴 수 없습니다!
// 삭제 전 확인 다이얼로그 표시 권장</code></pre>
      </div>
    </Card>

    <!-- 삭제 확인 모달 -->
    <div v-if="deleteTarget" class="modal-overlay" @click.self="deleteTarget = null">
      <div class="modal">
        <h3>게시글 삭제</h3>
        <p>정말로 이 게시글을 삭제하시겠습니까?</p>
        <div class="delete-preview">
          <strong>{{ deleteTarget.title }}</strong>
          <span>by {{ deleteTarget.author }}</span>
        </div>
        <div class="modal-actions">
          <button class="btn btn-delete" @click="deletePost" :disabled="deleting">
            {{ deleting ? '삭제 중...' : '삭제' }}
          </button>
          <button class="btn btn-secondary" @click="deleteTarget = null">
            취소
          </button>
        </div>
      </div>
    </div>

    <!-- 다음 단계 -->
    <Card title="다음 단계">
      <div class="next-steps">
        <nuxt-link to="/strapi/auth" class="step-link">
          <span class="step-number">→</span>
          <div class="step-content">
            <h4>인증 처리</h4>
            <p>로그인/회원가입 연동하기</p>
          </div>
        </nuxt-link>
      </div>
    </Card>
  </div>
</template>

<script>
export default {
  name: 'StrapiCrudPage',
  head() {
    return {
      title: 'CRUD 구현 - Strapi Tutorial'
    }
  },

  data() {
    return {
      // 게시글 목록
      posts: [],
      loading: false,
      error: null,

      // 새 게시글
      newPost: {
        title: '',
        content: '',
        author: '',
        category: 'general'
      },
      creating: false,

      // 수정
      editingId: null,
      editData: {},
      updating: false,

      // 삭제
      deleteTarget: null,
      deleting: false
    }
  },

  mounted() {
    this.fetchPosts()
  },

  methods: {
    // 목록 조회
    async fetchPosts() {
      this.loading = true
      this.error = null

      try {
        const response = await this.$api.get('/api/tutorial-posts', {
          params: { 'sort[0]': 'createdAt:desc' }
        })
        this.posts = response.data || []
      } catch (err) {
        this.error = 'API 호출 실패: ' + (err.message || 'Strapi 연결 확인 필요')
      } finally {
        this.loading = false
      }
    },

    // 생성
    async createPost() {
      if (!this.newPost.title.trim()) {
        this.$toast?.warning('제목을 입력하세요')
        return
      }

      this.creating = true

      try {
        await this.$api.post('/api/tutorial-posts', {
          data: {
            title: this.newPost.title,
            content: this.newPost.content,
            author: this.newPost.author || 'Anonymous',
            category: this.newPost.category,
            views: 0
          }
        })

        this.$toast?.success('게시글이 작성되었습니다!')
        this.resetForm()
        this.fetchPosts()
      } catch (err) {
        this.$toast?.error('게시글 작성 실패: ' + err.message)
      } finally {
        this.creating = false
      }
    },

    resetForm() {
      this.newPost = {
        title: '',
        content: '',
        author: '',
        category: 'general'
      }
    },

    // 수정 시작
    startEdit(post) {
      this.editingId = post.documentId
      this.editData = {
        title: post.title,
        content: post.content || '',
        author: post.author || '',
        category: post.category || 'general'
      }
    },

    cancelEdit() {
      this.editingId = null
      this.editData = {}
    },

    // 수정 저장
    async updatePost() {
      this.updating = true

      try {
        await this.$api.put(`/api/tutorial-posts/${this.editingId}`, {
          data: this.editData
        })

        this.$toast?.success('게시글이 수정되었습니다!')
        this.cancelEdit()
        this.fetchPosts()
      } catch (err) {
        this.$toast?.error('수정 실패: ' + err.message)
      } finally {
        this.updating = false
      }
    },

    // 삭제 확인
    confirmDelete(post) {
      this.deleteTarget = post
    },

    // 삭제 실행
    async deletePost() {
      if (!this.deleteTarget) return

      this.deleting = true

      try {
        await this.$api.delete(`/api/tutorial-posts/${this.deleteTarget.documentId}`)

        this.$toast?.success('게시글이 삭제되었습니다!')
        this.deleteTarget = null
        this.fetchPosts()
      } catch (err) {
        this.$toast?.error('삭제 실패: ' + err.message)
      } finally {
        this.deleting = false
      }
    },

    getCategoryLabel(category) {
      const labels = {
        general: '일반',
        tech: '기술',
        life: '생활',
        etc: '기타'
      }
      return labels[category] || category
    }
  }
}
</script>

<style scoped>
h1 {
  color: #2c3e50;
  margin-bottom: 30px;
}

/* Form Styles */
.post-form,
.edit-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-group label {
  font-weight: 500;
  color: #2c3e50;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #8e75ff;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.form-actions,
.edit-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

/* Buttons */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: #8e75ff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #7c5ce7;
}

.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
}

.btn-secondary:hover:not(:disabled) {
  background: #e9ecef;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.btn-edit {
  background: #e3f2fd;
  color: #1976d2;
}

.btn-edit:hover {
  background: #bbdefb;
}

.btn-delete {
  background: #ffebee;
  color: #c62828;
}

.btn-delete:hover {
  background: #ffcdd2;
}

/* Toolbar */
.toolbar {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.post-count {
  color: #666;
  font-size: 14px;
}

/* States */
.loading-state,
.error-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #8e75ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-icon,
.empty-icon {
  font-size: 40px;
  margin-bottom: 10px;
}

.error-state {
  color: #dc3545;
}

/* CRUD List */
.crud-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.crud-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.crud-item:hover {
  border-color: #e9ecef;
}

.crud-item.editing {
  border-color: #8e75ff;
  background: #faf9ff;
}

.item-content {
  flex: 1;
}

.item-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.category-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
}

.category-badge.general { background: #e3f2fd; color: #1976d2; }
.category-badge.tech { background: #e8f5e9; color: #388e3c; }
.category-badge.life { background: #fff3e0; color: #f57c00; }
.category-badge.etc { background: #f3e5f5; color: #7b1fa2; }

.item-id {
  font-family: monospace;
  font-size: 12px;
  color: #999;
}

.item-content h3 {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 16px;
}

.item-content p {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}

.item-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #999;
}

.item-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 20px;
}

/* Edit Form in Item */
.crud-item .edit-form {
  width: 100%;
}

/* Code Example */
.code-example {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.code-example h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 14px;
}

.code-block {
  background: #2c3e50;
  color: #a8e6cf;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.5;
}

/* Modal */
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
  padding: 30px;
  border-radius: 12px;
  max-width: 400px;
  width: 90%;
}

.modal h3 {
  margin: 0 0 15px 0;
  color: #2c3e50;
}

.modal p {
  color: #666;
  margin-bottom: 15px;
}

.delete-preview {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  margin-bottom: 20px;
}

.delete-preview strong {
  display: block;
  color: #2c3e50;
  margin-bottom: 5px;
}

.delete-preview span {
  color: #999;
  font-size: 13px;
}

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

/* Next Steps */
.next-steps {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.step-link {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.step-link:hover {
  border-color: #8e75ff;
  transform: translateX(5px);
}

.step-number {
  font-size: 24px;
  color: #8e75ff;
}

.step-content h4 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.step-content p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .crud-item {
    flex-direction: column;
  }

  .item-actions {
    flex-direction: row;
    margin-left: 0;
    margin-top: 15px;
  }

  .item-meta {
    flex-wrap: wrap;
  }
}
</style>
