<template>
  <div class="settings-admin">
    <div class="settings-section">
      <h2>公司信息</h2>
      <form @submit.prevent="saveCompanyInfo">
        <div class="form-group">
          <label>公司名称</label>
          <input v-model="form.companyName" type="text" />
        </div>
        <div class="form-group">
          <label>公司简称</label>
          <input v-model="form.companyShortName" type="text" />
        </div>
        <div class="form-group">
          <label>地址</label>
          <input v-model="form.address" type="text" />
        </div>
        <div class="form-group">
          <label>联系电话</label>
          <input v-model="form.phone" type="text" />
        </div>
        <div class="form-group">
          <label>备用电话</label>
          <input v-model="form.phone2" type="text" />
        </div>
        <div class="form-group">
          <label>邮箱</label>
          <input v-model="form.email" type="email" />
        </div>
        <div class="form-group">
          <label>销售邮箱</label>
          <input v-model="form.salesEmail" type="email" />
        </div>
        <div class="form-group">
          <label>工作时间</label>
          <input v-model="form.workingHours" type="text" />
        </div>
        <div class="form-group">
          <label>周末工作时间</label>
          <input v-model="form.workingHoursWeekend" type="text" />
        </div>
        <div class="form-group">
          <label>公司简介</label>
          <textarea v-model="form.description" rows="4"></textarea>
        </div>
        <button type="submit" class="btn-primary">保存设置</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  companyName: '',
  companyShortName: '',
  address: '',
  phone: '',
  phone2: '',
  email: '',
  salesEmail: '',
  workingHours: '',
  workingHoursWeekend: '',
  description: ''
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
    const res = await fetch('http://localhost:3000/api/company-info', { headers: getHeaders() })
    const data = await res.json()
    form.value = { ...form.value, ...data }
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

const saveCompanyInfo = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/admin/company-info', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(form.value)
    })
    
    if (res.ok) {
      ElMessage.success('保存成功')
    } else {
      ElMessage.error('保存失败')
    }
  } catch (error) {
    ElMessage.error('网络错误')
  }
}

onMounted(loadData)
</script>

<style scoped>
.settings-admin {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.settings-section {
  max-width: 800px;
}

.settings-section h2 {
  font-size: 18px;
  margin: 0 0 24px 0;
  color: #333;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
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

.btn-primary {
  padding: 12px 24px;
  background: #1E3A5F;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn-primary:hover {
  background: #2D5A87;
}
</style>
