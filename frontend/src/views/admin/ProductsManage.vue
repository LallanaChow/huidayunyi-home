<template>
  <div class="products-admin">
    <div class="toolbar">
      <button @click="showModal = true" class="btn-primary">添加产品</button>
    </div>
    
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>名称</th>
            <th>分类</th>
            <th>描述</th>
            <th>排序</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in products" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td><span class="tag">{{ item.category }}</span></td>
            <td class="desc-cell">{{ item.description }}</td>
            <td>{{ item.order }}</td>
            <td>
              <button @click="editItem(item)" class="btn-edit">编辑</button>
              <button @click="manageSpecs(item)" class="btn-details">详情管理</button>
              <button @click="deleteItem(item.id)" class="btn-delete">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal">
      <div class="modal-content">
        <h2>{{ isEdit ? '编辑产品' : '添加产品' }}</h2>
        <form @submit.prevent="saveItem">
          <div class="form-group">
            <label>产品名称</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="form-group">
            <label>分类</label>
            <select v-model="form.category" required>
              <option value="核心产品">核心产品</option>
              <option value="管路附件">管路附件</option>
              <option value="设备服务">设备服务</option>
              <option value="维修产品">维修产品</option>
            </select>
          </div>
          <div class="form-group">
            <label>描述</label>
            <textarea v-model="form.description" rows="3" required></textarea>
          </div>
          <div class="form-group">
            <label>图片</label>
            <ImageUploader v-model="form.image" />
          </div>
          <div class="form-group">
            <label>特点（逗号分隔）</label>
            <input v-model="form.features" type="text" placeholder="耐高压,耐腐蚀,轻量化" />
          </div>
          <div class="form-group">
            <label>排序</label>
            <input v-model.number="form.order" type="number" />
          </div>
          <div class="form-actions">
            <button type="button" @click="closeModal" class="btn-cancel">取消</button>
            <button type="submit" class="btn-primary">保存</button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="showSpecsModal" class="modal">
      <div class="modal-content modal-large">
        <h2>产品详情管理 - {{ currentProduct?.name }}</h2>
        <div class="specs-manager">
          <div class="add-spec-form">
            <h3>添加详情项</h3>
            <div class="form-row">
              <div class="form-group spec-label-group">
                <label>名称</label>
                <input v-model="specForm.label" type="text" placeholder="例如：工作压力" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group spec-value-group">
                <label>内容（支持富文本）</label>
                <RichTextEditor v-model="specForm.value" />
              </div>
            </div>
            <div class="form-row justify-end">
              <button @click="addSpec" class="btn-primary">添加</button>
            </div>
          </div>
          
          <div class="specs-list">
            <h3>现有详情</h3>
            <div v-if="specs.length === 0" class="empty-message">暂无详情项，请添加</div>
            <div v-else class="spec-item" v-for="(spec, index) in specs" :key="index">
              <div class="spec-header" @click="toggleExpand(index)">
                <span class="spec-label">{{ spec.label }}</span>
                <span class="expand-icon">{{ expandedStates[index] ? '▼' : '▶' }}</span>
              </div>
              <div v-show="expandedStates[index]" class="spec-body">
                <div class="spec-value" v-html="spec.value"></div>
                <div class="spec-actions">
                  <button @click.stop="editSpec(index)" class="btn-edit-small">编辑</button>
                  <button @click.stop="deleteSpec(index)" class="btn-delete-small">删除</button>
                </div>
              </div>
            </div>
          </div>
          
          <div v-if="editingSpecIndex !== null" class="edit-spec-form">
            <h3>编辑详情项</h3>
            <div class="form-row">
              <div class="form-group spec-label-group">
                <label>名称</label>
                <input v-model="specForm.label" type="text" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group spec-value-group">
                <label>内容（支持富文本）</label>
                <RichTextEditor v-model="specForm.value" />
              </div>
            </div>
            <div class="form-row">
              <button @click="updateSpec" class="btn-primary">更新</button>
              <button @click="cancelEditSpec" class="btn-cancel-small">取消</button>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button @click="closeSpecsModal" class="btn-cancel">关闭</button>
          <button @click="saveSpecs" class="btn-primary">保存详情</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import ImageUploader from '@/components/ImageUploader.vue'
import RichTextEditor from '@/components/RichTextEditor.vue'

const products = ref([])
const showModal = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const showSpecsModal = ref(false)
const currentProduct = ref(null)
const specs = ref([])
const editingSpecIndex = ref(null)
const expandedStates = ref([])

const toggleExpand = (index) => {
  expandedStates.value[index] = !expandedStates.value[index]
}

const form = ref({
  name: '',
  category: '核心产品',
  description: '',
  image: '',
  features: '',
  order: 0
})

const specForm = ref({
  label: '',
  value: ''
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
    const res = await fetch('http://localhost:3000/api/products', { headers: getHeaders() })
    products.value = await res.json()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const editItem = (item) => {
  isEdit.value = true
  editingId.value = item.id
  form.value = {
    name: item.name,
    category: item.category,
    description: item.description,
    image: item.image || '',
    features: Array.isArray(item.features) ? item.features.join(',') : '',
    order: item.order || 0
  }
  showModal.value = true
}

const saveItem = async () => {
  try {
    const payload = {
      ...form.value,
      features: form.value.features.split(',').map(f => f.trim()).filter(f => f)
    }
    
    const url = isEdit.value 
      ? `http://localhost:3000/api/admin/products/${editingId.value}`
      : 'http://localhost:3000/api/admin/products'
    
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
    await ElMessageBox.confirm('确定要删除这个产品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    const res = await fetch(`http://localhost:3000/api/admin/products/${id}`, {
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

const manageSpecs = (item) => {
  currentProduct.value = item
  specs.value = item.specs ? [...item.specs] : []
  expandedStates.value = specs.value.map(() => true)
  showSpecsModal.value = true
}

const addSpec = () => {
  if (specForm.value.label && specForm.value.value) {
    specs.value.push({
      label: specForm.value.label,
      value: specForm.value.value
    })
    expandedStates.value.push(true)
    specForm.value.label = ''
    specForm.value.value = ''
    ElMessage.success('详情项已添加')
  } else {
    ElMessage.warning('请填写完整的详情信息')
  }
}

const editSpec = (index) => {
  editingSpecIndex.value = index
  specForm.value.label = specs.value[index].label
  specForm.value.value = specs.value[index].value
}

const updateSpec = () => {
  if (specForm.value.label && specForm.value.value) {
    specs.value[editingSpecIndex.value].label = specForm.value.label
    specs.value[editingSpecIndex.value].value = specForm.value.value
    editingSpecIndex.value = null
    specForm.value.label = ''
    specForm.value.value = ''
    ElMessage.success('详情项已更新')
  }
}

const cancelEditSpec = () => {
  editingSpecIndex.value = null
  specForm.value.label = ''
  specForm.value.value = ''
}

const deleteSpec = (index) => {
  specs.value.splice(index, 1)
  expandedStates.value.splice(index, 1)
  ElMessage.success('详情项已删除')
}

const saveSpecs = async () => {
  try {
    const res = await fetch(`http://localhost:3000/api/admin/products/${currentProduct.value.id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({
        ...currentProduct.value,
        specs: specs.value
      })
    })
    
    if (res.ok) {
      ElMessage.success('详情保存成功')
      closeSpecsModal()
      loadData()
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    ElMessage.error('网络错误')
  }
}

const closeSpecsModal = () => {
  showSpecsModal.value = false
  currentProduct.value = null
  specs.value = []
  expandedStates.value = []
  editingSpecIndex.value = null
  specForm.value.label = ''
  specForm.value.value = ''
}

const closeModal = () => {
  showModal.value = false
  isEdit.value = false
  editingId.value = null
  form.value = {
    name: '',
    category: '核心产品',
    description: '',
    image: '',
    features: '',
    order: 0
  }
}

onMounted(loadData)
</script>

<style scoped>
.products-admin {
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

.desc-cell {
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
.btn-delete,
.btn-details {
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

.btn-details {
  background: #ecf5ff;
  color: #409eff;
}

.btn-delete {
  background: #fef0f0;
  color: #f56c6c;
}

.modal-content.modal-large {
  max-width: 80vw;
}

.specs-manager {
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.add-spec-form,
.edit-spec-form {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.add-spec-form h3,
.edit-spec-form h3 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #333;
}

.form-row {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
}

.form-row.justify-end {
  justify-content: flex-end;
  margin-top: 15px;
}

.specs-list {
  margin-top: 20px;
}

.specs-list h3 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #333;
}

.spec-item {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 6px;
  margin-bottom: 10px;
  overflow: hidden;
}

.spec-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  user-select: none;
  transition: background 0.2s;
}

.spec-header:hover {
  background: #f5f5f5;
}

.spec-label {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.expand-icon {
  font-size: 12px;
  color: #999;
  transition: transform 0.2s;
}

.spec-body {
  padding: 0 15px 15px 15px;
  border-top: 1px solid #eee;
}

.spec-body .spec-value {
  padding: 12px 0;
  color: #666;
}

.spec-value img {
  max-width: 100%;
  height: auto;
  display: block;
  border-radius: 4px;
  margin: 5px 0;
}

.spec-actions {
  display: flex;
  gap: 8px;
}

.btn-edit-small,
.btn-delete-small,
.btn-cancel-small {
  padding: 4px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.btn-edit-small {
  background: #f0f9eb;
  color: #67c23a;
}

.btn-delete-small {
  background: #fef0f0;
  color: #f56c6c;
}

.btn-cancel-small {
  background: #f5f5f5;
  color: #666;
}

.empty-message {
  text-align: center;
  padding: 40px;
  color: #999;
  background: #fff;
  border: 1px dashed #ddd;
  border-radius: 6px;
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
