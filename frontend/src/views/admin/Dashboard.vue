<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📰</div>
        <div class="stat-info">
          <h3>{{ stats.news }}</h3>
          <p>新闻数量</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📦</div>
        <div class="stat-info">
          <h3>{{ stats.products }}</h3>
          <p>产品数量</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🖼️</div>
        <div class="stat-info">
          <h3>{{ stats.carousels }}</h3>
          <p>轮播图数量</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">💬</div>
        <div class="stat-info">
          <h3>{{ stats.messages }}</h3>
          <p>留言数量</p>
        </div>
      </div>
    </div>
    <div class="recent-section">
      <h2>最新留言</h2>
      <div class="recent-list">
        <div v-for="msg in recentMessages" :key="msg.id" class="message-item">
          <div class="message-info">
            <strong>{{ msg.name }}</strong>
            <span>{{ msg.phone }}</span>
          </div>
          <p>{{ msg.message }}</p>
          <small>{{ formatDate(msg.createdAt) }}</small>
        </div>
        <div v-if="recentMessages.length === 0" class="empty-message">
          暂无留言
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const stats = ref({
  news: 0,
  products: 0,
  carousels: 0,
  messages: 0
})

const recentMessages = ref([])

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

onMounted(async () => {
  const token = localStorage.getItem('adminToken')
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`
  
  try {
    const [newsRes, productsRes, carouselsRes, messagesRes] = await Promise.all([
      fetch('http://localhost:3000/api/news?limit=100', { headers }),
      fetch('http://localhost:3000/api/products', { headers }),
      fetch('http://localhost:3000/api/carousels', { headers }),
      fetch('http://localhost:3000/api/admin/messages?limit=5', { headers })
    ])
    
    const newsData = await newsRes.json()
    const productsData = await productsRes.json()
    const carouselsData = await carouselsRes.json()
    const messagesData = await messagesRes.json()
    
    stats.value = {
      news: newsData.total || newsData.length || 0,
      products: Array.isArray(productsData) ? productsData.length : 0,
      carousels: Array.isArray(carouselsData) ? carouselsData.length : 0,
      messages: messagesData.total || messagesData.length || 0
    }
    
    recentMessages.value = messagesData.data || messagesData.slice(0, 5) || []
  } catch (error) {
    console.error('获取数据失败:', error)
  }
})
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  font-size: 40px;
}

.stat-info h3 {
  font-size: 32px;
  color: #1E3A5F;
  margin: 0 0 4px 0;
}

.stat-info p {
  color: #666;
  margin: 0;
  font-size: 14px;
}

.recent-section {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.recent-section h2 {
  font-size: 18px;
  margin: 0 0 20px 0;
  color: #333;
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message-item {
  padding: 16px;
  background: #f9f9f9;
  border-radius: 8px;
}

.message-info {
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
}

.message-info strong {
  color: #333;
}

.message-info span {
  color: #666;
  font-size: 14px;
}

.message-item p {
  margin: 0 0 8px 0;
  color: #555;
  font-size: 14px;
}

.message-item small {
  color: #999;
}

.empty-message {
  text-align: center;
  color: #999;
  padding: 40px;
}
</style>
