<template>
  <div class="messages-admin">
    <div class="toolbar">
      <select v-model="filterRead" @change="loadData" class="filter-select">
        <option value="">全部留言</option>
        <option value="false">未读</option>
        <option value="true">已读</option>
      </select>
      <button @click="loadData" class="btn-refresh">刷新</button>
    </div>
    

    
    <div v-if="error" class="error-message">{{ error }}</div>
    
    <div v-if="loading" class="loading">加载中...</div>
    
    <div v-if="!loading && !error && messages.length === 0" class="empty-message">暂无留言数据</div>
    
    <!-- 直接显示表格，不再用 v-else -->
    <div v-if="messages.length > 0" class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>公司</th>
            <th>电话</th>
            <th>邮箱</th>
            <th>咨询主题</th>
            <th>状态</th>
            <th>时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in messages" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.company || '-' }}</td>
            <td>{{ item.phone }}</td>
            <td>{{ item.email || '-' }}</td>
            <td>{{ item.subject || '-' }}</td>
            <td>
              <span :class="['status', item.isRead ? 'read' : 'unread']">
                {{ item.isRead ? '已读' : '未读' }}
              </span>
            </td>
            <td>{{ formatDate(item.createdAt) }}</td>
            <td>
              <button @click="viewItem(item)" class="btn-view">查看</button>
              <button @click="deleteItem(item.id)" class="btn-delete">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal">
      <div class="modal-content">
        <h2>留言详情</h2>
        <div class="detail-info">
          <div class="detail-row">
            <label>姓名：</label>
            <span>{{ currentItem.name }}</span>
          </div>
          <div class="detail-row">
            <label>公司：</label>
            <span>{{ currentItem.company || '-' }}</span>
          </div>
          <div class="detail-row">
            <label>电话：</label>
            <span>{{ currentItem.phone }}</span>
          </div>
          <div class="detail-row">
            <label>邮箱：</label>
            <span>{{ currentItem.email || '-' }}</span>
          </div>
          <div class="detail-row">
            <label>咨询主题：</label>
            <span>{{ currentItem.subject || '-' }}</span>
          </div>
          <div class="detail-row">
            <label>留言时间：</label>
            <span>{{ formatDate(currentItem.createdAt) }}</span>
          </div>
          <div class="detail-row">
            <label>留言内容：</label>
            <p class="message-content">{{ currentItem.message }}</p>
          </div>
          <div v-if="currentItem.reply" class="detail-row">
            <label>回复内容：</label>
            <p class="reply-content">{{ currentItem.reply }}</p>
          </div>
        </div>
        <div class="modal-actions">
          <button @click="closeModal" class="btn-cancel">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { messageApi } from '@/api'
import { useMessageStore } from '@/stores/messageStore'

const messages = ref([])
const showModal = ref(false)
const currentItem = ref({})
const filterRead = ref('')
const error = ref('')
const loading = ref(false)
const { decreaseUnreadCount, fetchUnreadCount } = useMessageStore()

const loadData = async () => {
  error.value = ''
  loading.value = true
  try {
    const params = {}
    if (filterRead.value !== '') {
      params.isRead = filterRead.value
    }
    const data = await messageApi.getMessages(params)
    
    // 更智能的数据提取
    let extractedData = []
    if (Array.isArray(data)) {
      extractedData = data
    } else if (data && Array.isArray(data.data)) {
      extractedData = data.data
    } else if (data && Array.isArray(data.list)) {
      extractedData = data.list
    } else if (data && Array.isArray(data.items)) {
      extractedData = data.items
    }
    
    messages.value = extractedData
  } catch (err) {
    error.value = '加载数据失败'
    console.error('加载数据失败:', err)
  } finally {
    loading.value = false
  }
}

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleString('zh-CN')
}

const viewItem = async (item) => {
  currentItem.value = item
  showModal.value = true
  
  if (!item.isRead) {
    try {
      await messageApi.markAsRead(item.id)
      item.isRead = true
      decreaseUnreadCount(1)
    } catch (err) {
      console.error('标记已读失败:', err)
    }
  }
}

const deleteItem = async (id) => {
  try {
    const item = messages.value.find(m => m.id === id)
    await ElMessageBox.confirm('确定要删除这条留言吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await messageApi.deleteMessage(id)
    ElMessage.success('删除成功')
    
    // 如果删除的是未读留言，更新未读计数
    if (item && !item.isRead) {
      decreaseUnreadCount(1)
    }
    
    loadData()
  } catch (err) {
    if (err !== 'cancel') {
      ElMessage.error('删除失败')
      console.error('删除失败:', err)
    }
  }
}

const closeModal = () => {
  showModal.value = false
  currentItem.value = {}
}

onMounted(loadData)
</script>

<style scoped>
.messages-admin {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.toolbar {
  margin-bottom: 20px;
  display: flex;
  gap: 12px;
  align-items: center;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.btn-refresh {
  padding: 8px 16px;
  background: #1E3A5F;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn-refresh:hover {
  background: #2D5A87;
}

.error-message {
  padding: 16px;
  background: #fef0f0;
  color: #f56c6c;
  border-radius: 6px;
  margin-bottom: 20px;
}

.loading {
  padding: 40px;
  text-align: center;
  color: #999;
  font-size: 16px;
}

.empty-message {
  padding: 40px;
  text-align: center;
  color: #999;
  font-size: 16px;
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
  color: #000 !important;  /* 强制黑色文字 */
  font-size: 14px !important;
}

.data-table td {
  background: #fff !important;  /* 确保td背景为白色 */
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

.status.unread {
  background: #fef0f0;
  color: #f56c6c;
}

.status.read {
  background: #f4f4f4;
  color: #999;
}

.btn-view,
.btn-delete {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 8px;
}

.btn-view {
  background: #e8f4fd;
  color: #1E3A5F;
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
}

.modal-content h2 {
  margin: 0 0 24px 0;
  color: #333;
}

.detail-info {
  margin-bottom: 24px;
}

.detail-row {
  margin-bottom: 16px;
}

.detail-row label {
  display: block;
  color: #666;
  font-size: 14px;
  margin-bottom: 4px;
}

.detail-row span {
  color: #333;
  font-size: 14px;
}

.message-content,
.reply-content {
  background: #f9f9f9;
  padding: 16px;
  border-radius: 8px;
  margin: 8px 0 0 0;
  color: #333;
  line-height: 1.6;
}

.reply-content {
  background: #e8f4fd;
}

.modal-actions {
  display: flex;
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
