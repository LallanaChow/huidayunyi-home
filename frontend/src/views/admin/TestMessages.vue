<template>
  <div class="test-page">
    <h1>留言数据测试</h1>
    
    <div class="buttons">
      <button @click="testPublicAPI">测试公共API</button>
      <button @click="testAdminAPI">测试管理员API（需登录）</button>
    </div>

    <div v-if="publicData" class="data-section">
      <h3>公共API数据：</h3>
      <pre>{{ JSON.stringify(publicData, null, 2) }}</pre>
    </div>

    <div v-if="adminData" class="data-section">
      <h3>管理员API数据：</h3>
      <pre>{{ JSON.stringify(adminData, null, 2) }}</pre>
    </div>

    <div v-if="error" class="error">{{ error }}</div>

    <h3>直接渲染测试（从公共API获取）：</h3>
    <table v-if="testMessages.length > 0" border="1" cellpadding="10" cellspacing="0">
      <tr>
        <th>ID</th>
        <th>姓名</th>
        <th>公司</th>
        <th>电话</th>
        <th>邮箱</th>
        <th>咨询主题</th>
        <th>是否已读</th>
      </tr>
      <tr v-for="item in testMessages" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.company || '-' }}</td>
        <td>{{ item.phone }}</td>
        <td>{{ item.email || '-' }}</td>
        <td>{{ item.subject || '-' }}</td>
        <td>{{ item.isRead ? '是' : '否' }}</td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const publicData = ref(null)
const adminData = ref(null)
const testMessages = ref([])
const error = ref('')

const testPublicAPI = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/test/messages')
    const data = await res.json()
    publicData.value = data
    if (data.success && data.data) {
      testMessages.value = data.data
    }
    console.log('公共API响应:', data)
  } catch (err) {
    error.value = '公共API测试失败: ' + err.message
    console.error(err)
  }
}

const testAdminAPI = async () => {
  try {
    const token = localStorage.getItem('adminToken')
    const headers = {
      'Content-Type': 'application/json'
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const res = await fetch('http://localhost:3000/api/admin/messages', { headers })
    const data = await res.json()
    adminData.value = data
    console.log('管理员API响应:', data)
  } catch (err) {
    error.value = '管理员API测试失败: ' + err.message
    console.error(err)
  }
}

onMounted(() => {
  testPublicAPI()
})
</script>

<style scoped>
.test-page {
  padding: 24px;
  background: #fff;
  min-height: 100vh;
}

.buttons {
  margin: 20px 0;
  display: flex;
  gap: 12px;
}

.buttons button {
  padding: 10px 20px;
  background: #1E3A5F;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.data-section {
  margin: 20px 0;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

.data-section pre {
  white-space: pre-wrap;
  word-wrap: break-word;
}

.error {
  color: red;
  padding: 20px;
  background: #ffebee;
  margin: 20px 0;
}

table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}

table th, table td {
  text-align: left;
  border: 1px solid #ddd;
}
</style>
