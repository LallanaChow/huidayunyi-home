<template>
  <div class="carousels-admin">
    <div class="toolbar">
      <button @click="showModal = true" class="btn-primary">添加轮播图</button>
    </div>
    
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>标题</th>
            <th>标语</th>
            <th>按钮文字</th>
            <th>排序</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in carousels" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.title }}</td>
            <td>{{ item.tagline }}</td>
            <td>{{ item.buttonText }}</td>
            <td>{{ item.order }}</td>
            <td>
              <span :class="['status', item.isActive ? 'active' : 'inactive']">
                {{ item.isActive ? '启用' : '禁用' }}
              </span>
            </td>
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
        <h2>{{ isEdit ? '编辑轮播图' : '添加轮播图' }}</h2>
        <form @submit.prevent="saveItem">
          <div class="form-group">
            <label>标语</label>
            <input v-model="form.tagline" type="text" required />
          </div>
          <div class="form-group">
            <label>标题</label>
            <input v-model="form.title" type="text" required />
          </div>
          <div class="form-group">
            <label>描述</label>
            <textarea v-model="form.description" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label>按钮文字</label>
            <input v-model="form.buttonText" type="text" />
          </div>
          <div class="form-group">
            <label>按钮链接</label>
            <input v-model="form.buttonLink" type="text" placeholder="/products" />
          </div>
          <div class="form-group">
            <label>图片</label>
            <ImageUploader v-model="form.image" />
          </div>
          <div class="form-group">
            <label>背景渐变</label>
            <input v-model="form.gradient" type="text" placeholder="linear-gradient(...)" />
          </div>
          <div class="form-group">
            <label>排序</label>
            <input v-model.number="form.order" type="number" />
          </div>
          <div class="form-group">
            <label>
              <input v-model="form.isActive" type="checkbox" />
              启用
            </label>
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

const carousels = ref([])
const showModal = ref(false)
const isEdit = ref(false)
const editingId = ref(null)

const form = ref({
  tagline: '',
  title: '',
  description: '',
  buttonText: '',
  buttonLink: '',
  image: '',
  gradient: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)',
  order: 0,
  isActive: true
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
    const res = await fetch('http://localhost:3000/api/carousels', { headers: getHeaders() })
    carousels.value = await res.json()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const editItem = (item) => {
  isEdit.value = true
  editingId.value = item.id
  form.value = {
    tagline: item.tagline,
    title: item.title,
    description: item.description,
    buttonText: item.buttonText || '',
    buttonLink: item.buttonLink || '',
    image: item.image || '',
    gradient: item.gradient || '',
    order: item.order || 0,
    isActive: item.isActive
  }
  showModal.value = true
}

const saveItem = async () => {
  try {
    const url = isEdit.value 
      ? `http://localhost:3000/api/admin/carousels/${editingId.value}`
      : 'http://localhost:3000/api/admin/carousels'
    
    const method = isEdit.value ? 'PUT' : 'POST'
    
    const res = await fetch(url, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(form.value)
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
    await ElMessageBox.confirm('确定要删除这个轮播图吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    const res = await fetch(`http://localhost:3000/api/admin/carousels/${id}`, {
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
    tagline: '',
    title: '',
    description: '',
    buttonText: '',
    buttonLink: '',
    image: '',
    gradient: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)',
    order: 0,
    isActive: true
  }
}

onMounted(loadData)
</script>

<style scoped>
.carousels-admin {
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

.status {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
}

.status.active {
  background: #f0f9eb;
  color: #67c23a;
}

.status.inactive {
  background: #f4f4f4;
  color: #999;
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
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #1E3A5F;
}

.form-group input[type="checkbox"] {
  width: auto;
  margin-right: 8px;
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
