<template>
  <div class="news-admin">
    <div class="toolbar">
      <button @click="showModal = true" class="btn-primary">添加新闻</button>
    </div>
    
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>标题</th>
            <th>分类</th>
            <th>作者</th>
            <th>浏览量</th>
            <th>发布时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in newsList" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.title }}</td>
            <td><span class="tag">{{ item.category }}</span></td>
            <td>{{ item.author }}</td>
            <td>{{ item.viewCount }}</td>
            <td>{{ formatDate(item.createdAt) }}</td>
            <td>
              <button @click="editItem(item)" class="btn-edit">编辑</button>
              <button @click="deleteItem(item.id)" class="btn-delete">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal">
      <div class="modal-content">
        <h2>{{ isEdit ? '编辑新闻' : '添加新闻' }}</h2>
        <form @submit.prevent="saveItem">
          <div class="form-group">
            <label>标题</label>
            <input v-model="form.title" type="text" required />
          </div>
          <div class="form-group">
            <label>分类</label>
            <select v-model="form.category" required>
              <option value="公司动态">公司动态</option>
              <option value="行业新闻">行业新闻</option>
              <option value="荣誉资质">荣誉资质</option>
              <option value="展会活动">展会活动</option>
            </select>
          </div>
          <div class="form-group">
            <label>摘要</label>
            <textarea v-model="form.summary" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label>内容（每段一行）</label>
            <textarea v-model="form.content" rows="6" placeholder="每段内容一行"></textarea>
          </div>
          <div class="form-group">
            <label>图片</label>
            <ImageUploader v-model="form.image" />
          </div>
          <div class="form-group">
            <label>作者</label>
            <input v-model="form.author" type="text" />
          </div>
          <div class="form-group">
            <label>标签（逗号分隔）</label>
            <input v-model="form.tags" type="text" placeholder="航空,航天,技术创新" />
          </div>
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn-cancel">取消</button>
            <button type="submit" class="btn-primary">保存</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import ImageUploader from '@/components/ImageUploader.vue'

const newsList = ref([])
const showModal = ref(false)
const isEdit = ref(false)
const editingId = ref(null)

const form = ref({
  title: '',
  category: '公司动态',
  summary: '',
  content: '',
  image: '',
  author: '汇达云翼',
  tags: ''
})

const getHeaders = () => {
  const token = localStorage.getItem('adminToken')
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
}

const loadData = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/news?limit=100', { headers: getHeaders() })
    const data = await res.json()
    newsList.value = data.data || data
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const editItem = (item) => {
  isEdit.value = true
  editingId.value = item.id
  form.value = {
    title: item.title,
    category: item.category,
    summary: item.summary,
    content: Array.isArray(item.content) ? item.content.join('\n') : item.content,
    image: item.image || '',
    author: item.author,
    tags: Array.isArray(item.tags) ? item.tags.join(',') : item.tags
  }
  showModal.value = true
}

const saveItem = async () => {
  try {
    const payload = {
      ...form.value,
      content: form.value.content.split('\n').filter(c => c.trim()),
      tags: form.value.tags.split(',').map(t => t.trim()).filter(t => t)
    }
    
    const url = isEdit.value 
      ? `http://localhost:3000/api/admin/news/${editingId.value}`
      : 'http://localhost:3000/api/admin/news'
    
    const method = isEdit.value ? 'PUT' : 'POST'
    
    const res = await fetch(url, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(payload)
    })
    
    if (res.ok) {
      ElMessage.success(isEdit.value ? '更新成功' : '添加成功')
      closeModal()
      loadData()
    } else {
      const data = await res.json()
      ElMessage.error(data.error || '操作失败')
    }
  } catch (error) {
    ElMessage.error('网络错误')
  }
}

const deleteItem = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条新闻吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    const res = await fetch(`http://localhost:3000/api/admin/news/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    })
    
    if (res.ok) {
      ElMessage.success('删除成功')
      loadData()
    } else {
      ElMessage.error('删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const closeModal = () => {
  showModal.value = false
  isEdit.value = false
  editingId.value = null
  form.value = {
    title: '',
    category: '公司动态',
    summary: '',
    content: '',
    image: '',
    author: '汇达云翼',
    tags: ''
  }
}

onMounted(loadData)
</script>

<style scoped>
.news-admin {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.toolbar {
  margin-bottom: 20px;
}

.btn-primary {
  padding: 10px 20px;
  background: #1E3A5F;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary:hover {
  background: #2D5A87;
}

.table-container {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
  color: #000 !important;
  font-size: 14px !important;
}

.data-table td {
  background: #fff !important;
}

.data-table th {
  background: #f9f9f9;
  font-weight: 600;
  color: #333;
}

.tag {
  display: inline-block;
  padding: 4px 10px;
  background: #e8f4fd;
  color: #1E3A5F;
  border-radius: 4px;
  font-size: 12px;
}

.btn-edit,
.btn-delete {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 8px;
}

.btn-edit {
  background: #f0f9eb;
  color: #67c23a;
}

.btn-delete {
  background: #fef0f0;
  color: #f56c6c;
}

.modal {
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

.modal-content {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h2 {
  margin: 0 0 24px 0;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #1E3A5F;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-cancel {
  padding: 10px 20px;
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>
