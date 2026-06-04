<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>汇达云翼管理后台</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/admin" class="nav-item">
          <span class="nav-icon">📊</span>
          <span>仪表盘</span>
        </router-link>
        <router-link to="/admin/news" class="nav-item">
          <span class="nav-icon">📰</span>
          <span>新闻管理</span>
        </router-link>
        <router-link to="/admin/products" class="nav-item">
          <span class="nav-icon">📦</span>
          <span>产品管理</span>
        </router-link>
        <router-link to="/admin/carousels" class="nav-item">
          <span class="nav-icon">🖼️</span>
          <span>轮播图管理</span>
        </router-link>
        <router-link to="/admin/applications" class="nav-item">
          <span class="nav-icon">🎯</span>
          <span>应用领域</span>
        </router-link>
        <router-link to="/admin/messages" class="nav-item">
          <span class="nav-icon">💬</span>
          <span>留言管理</span>
          <span v-if="unreadCount > 0" class="nav-badge">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
        </router-link>
        <router-link to="/admin/settings" class="nav-item">
          <span class="nav-icon">⚙️</span>
          <span>系统设置</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <button @click="handleLogout" class="logout-btn">
          退出登录
        </button>
      </div>
    </aside>
    <main class="main-content">
      <header class="content-header">
        <h1>{{ pageTitle }}</h1>
        <div class="user-info">
          <span>欢迎，{{ username }}</span>
        </div>
      </header>
      <div class="content-body">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMessageStore } from '@/stores/messageStore'

const route = useRoute()
const router = useRouter()
const username = ref(localStorage.getItem('adminUser') ? JSON.parse(localStorage.getItem('adminUser')).username : '管理员')
const { unreadCount, startPolling, stopPolling } = useMessageStore()

const pageTitle = computed(() => {
  const titles = {
    '/admin': '仪表盘',
    '/admin/news': '新闻管理',
    '/admin/products': '产品管理',
    '/admin/carousels': '轮播图管理',
    '/admin/applications': '应用领域管理',
    '/admin/messages': '留言管理',
    '/admin/settings': '系统设置'
  }
  return titles[route.path] || '管理后台'
})

const handleLogout = () => {
  stopPolling()
  localStorage.removeItem('adminToken')
  localStorage.removeItem('adminUser')
  router.push('/admin/login')
}

onMounted(() => {
  startPolling()
})

onUnmounted(() => {
  stopPolling()
})
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  background: #1E3A5F;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
}

.sidebar-header h2 {
  font-size: 20px;
  margin: 0;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s;
  position: relative;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-icon {
  font-size: 18px;
}

.nav-badge {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: #ff4757;
  color: #fff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  min-width: 20px;
  text-align: center;
  font-weight: bold;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.sidebar-footer {
  padding: 16px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.logout-btn {
  width: 100%;
  padding: 12px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.main-content {
  flex: 1;
  background: #f5f5f5;
}

.content-header {
  background: #fff;
  padding: 20px 30px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.content-header h1 {
  font-size: 24px;
  color: #333;
  margin: 0;
}

.user-info {
  color: #666;
  font-size: 14px;
}

.content-body {
  padding: 30px;
}
</style>
