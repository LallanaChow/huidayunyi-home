<template>
  <nav 
    class="navbar" 
    :class="{ 'navbar-scrolled': isNavScrolled, 'navbar-mobile-open': isMobileMenuOpen }"
  >
    <div class="navbar-container">
      <div class="navbar-logo" @click="goHome">
        <img src="@/assets/logo.png" alt="汇达云翼" class="logo-image" />
        <div class="logo-text-wrapper">
          <span class="logo-text">汇达云翼</span>
          <span class="logo-subtitle">航空科技</span>
        </div>
      </div>

      <div class="navbar-menu">
        <router-link 
          v-for="item in navItems" 
          :key="item.name"
          :to="item.path"
          class="nav-item"
          :class="{ 'nav-item-active': activeNavItem === item.name }"
          @click="handleNavClick(item.name)"
        >
          {{ item.label }}
        </router-link>
      </div>

      <div class="navbar-search" @click="openSearch">
        <Search class="search-icon" :size="20" />
      </div>

      <button class="navbar-toggle" @click="toggleMobileMenu">
        <Menu v-if="!isMobileMenuOpen" :size="24" />
        <X v-else :size="24" />
      </button>
    </div>

    <div v-if="isMobileMenuOpen" class="mobile-menu">
      <router-link 
        v-for="item in navItems" 
        :key="item.name"
        :to="item.path"
        class="mobile-nav-item"
        :class="{ 'mobile-nav-item-active': activeNavItem === item.name }"
        @click="handleMobileNavClick(item.name)"
      >
        {{ item.label }}
      </router-link>
    </div>
  </nav>

  <div v-if="showSearch" class="search-overlay" @click.self="closeSearch">
    <div class="search-modal">
      <div class="search-input-wrapper">
        <Search :size="20" class="search-input-icon" />
        <input
          ref="searchInputRef"
          v-model="searchQuery"
          type="text"
          placeholder="搜索产品、新闻..."
          class="search-input"
          @input="onSearchInput"
          @keydown.escape="closeSearch"
        />
        <button v-if="searchQuery" class="search-clear" @click="clearSearch">×</button>
      </div>
      <div class="search-results" v-if="searchQuery">
        <div v-if="searchLoading" class="search-loading">
          <span class="loading-dot"></span>
          <span class="loading-dot"></span>
          <span class="loading-dot"></span>
        </div>
        <template v-else>
          <div v-if="searchResults.products.length > 0" class="search-result-group">
            <div class="result-group-title">产品</div>
            <div
              v-for="product in searchResults.products"
              :key="'p-' + product.id"
              class="result-item"
              @click="goToProduct(product.id)"
            >
              <div class="result-item-icon">📦</div>
              <div class="result-item-info">
                <div class="result-item-name">{{ product.name }}</div>
                <div class="result-item-meta">{{ product.category }}</div>
              </div>
            </div>
          </div>
          <div v-if="searchResults.news.length > 0" class="search-result-group">
            <div class="result-group-title">新闻</div>
            <div
              v-for="article in searchResults.news"
              :key="'n-' + article.id"
              class="result-item"
              @click="goToNews(article.id)"
            >
              <div class="result-item-icon">📰</div>
              <div class="result-item-info">
                <div class="result-item-name">{{ article.title }}</div>
                <div class="result-item-meta">{{ article.category }}</div>
              </div>
            </div>
          </div>
          <div v-if="searchResults.products.length === 0 && searchResults.news.length === 0" class="search-no-results">
            未找到相关结果
          </div>
        </template>
      </div>
      <div v-else class="search-hint">输入关键词搜索产品与新闻</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { Search, Menu, X } from 'lucide-vue-next'
import { productApi, newsApi } from '@/api'

const router = useRouter()
const route = useRoute()
const store = useAppStore()

const nameMap = {
  Home: 'Home',
  Products: 'Products',
  ProductDetail: 'Products',
  Applications: 'Applications',
  News: 'News',
  System: 'System',
  Contact: 'Contact',
}

const getActiveNavItemName = () => {
  const routeName = route.name || ''
  return nameMap[routeName] || 'Home'
}

const isNavScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeNavItem = ref(getActiveNavItemName())

const showSearch = ref(false)
const searchQuery = ref('')
const searchLoading = ref(false)
const searchResults = ref({ products: [], news: [] })
const searchInputRef = ref(null)

let searchTimer = null

const navItems = [
  { name: 'Home', label: '首页', path: '/' },
  { name: 'Products', label: '产品中心', path: '/products' },
  { name: 'Applications', label: '应用领域', path: '/applications' },
  { name: 'News', label: '新闻资讯', path: '/news' },
  { name: 'System', label: '公司详情', path: '/system' },
  { name: 'Contact', label: '联系我们', path: '/contact' },
]

const handleScroll = () => {
  isNavScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  store.toggleMobileMenu()
}

const goHome = () => {
  router.push('/')
  activeNavItem.value = 'Home'
}

const handleNavClick = (name) => {
  activeNavItem.value = name
  store.setActiveNavItem(name)
}

const handleMobileNavClick = (name) => {
  activeNavItem.value = name
  store.setActiveNavItem(name)
  isMobileMenuOpen.value = false
  store.closeMobileMenu()
}

const openSearch = () => {
  showSearch.value = true
  document.body.style.overflow = 'hidden'
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const closeSearch = () => {
  showSearch.value = false
  document.body.style.overflow = ''
  searchQuery.value = ''
  searchResults.value = { products: [], news: [] }
}

const clearSearch = () => {
  searchQuery.value = ''
  searchResults.value = { products: [], news: [] }
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const onSearchInput = () => {
  if (searchTimer) clearTimeout(searchTimer)
  if (!searchQuery.value.trim()) {
    searchResults.value = { products: [], news: [] }
    return
  }
  searchTimer = setTimeout(performSearch, 300)
}

const performSearch = async () => {
  const query = searchQuery.value.trim()
  if (!query) return

  searchLoading.value = true
  try {
    const [productsRes, newsRes] = await Promise.all([
      productApi.searchProducts(query),
      newsApi.searchNews(query)
    ])
    searchResults.value = {
      products: Array.isArray(productsRes) ? productsRes : [],
      news: newsRes?.data || []
    }
  } catch (error) {
    console.error('搜索失败:', error)
    searchResults.value = { products: [], news: [] }
  } finally {
    searchLoading.value = false
  }
}

const goToProduct = (id) => {
  closeSearch()
  router.push(`/product/${id}`)
}

const goToNews = (id) => {
  closeSearch()
  router.push(`/news?id=${id}`)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  activeNavItem.value = getActiveNavItemName()
  store.setActiveNavItem(activeNavItem.value)
})

watch(() => route.name, () => {
  activeNavItem.value = getActiveNavItemName()
  store.setActiveNavItem(activeNavItem.value)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (searchTimer) clearTimeout(searchTimer)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: transparent;
  transition: all 0.3s ease;
  padding: 0 20px;
}

.navbar-scrolled {
  background: rgba(10, 22, 40, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.navbar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.logo-image {
  height: 45px;
  width: auto;
}

.logo-text-wrapper {
  display: flex;
  flex-direction: column;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 2px;
  line-height: 1.2;
}

.logo-subtitle {
  font-size: 11px;
  color: #C0C0C0;
  letter-spacing: 3px;
}

@media (max-width: 768px) {
  .logo-image {
    height: 36px;
  }
  
  .logo-text {
    font-size: 16px;
  }
  
  .logo-subtitle {
    font-size: 9px;
  }
}

.navbar-menu {
  display: flex;
  gap: 40px;
}

.nav-item {
  position: relative;
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s ease;
  padding: 10px 0;
}

.nav-item:hover {
  color: #D4AF37;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #D4AF37;
  transition: width 0.3s ease;
}

.nav-item:hover::after,
.nav-item-active::after {
  width: 100%;
}

.nav-item-active {
  color: #D4AF37;
}

.navbar-search {
  color: #fff;
  cursor: pointer;
  padding: 10px;
  transition: color 0.3s ease;
}

.navbar-search:hover {
  color: #D4AF37;
}

.navbar-toggle {
  display: none;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 10px;
}

.mobile-menu {
  display: none;
  background: rgba(10, 22, 40, 0.98);
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-nav-item {
  display: block;
  color: #fff;
  padding: 15px 20px;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.3s ease;
  border-radius: 8px;
}

.mobile-nav-item:hover,
.mobile-nav-item-active {
  background: rgba(212, 175, 55, 0.1);
  color: #D4AF37;
}

@media (max-width: 992px) {
  .navbar-menu {
    display: none;
  }
  
  .navbar-toggle {
    display: block;
  }
  
  .mobile-menu {
    display: block;
  }
}

.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: flex;
  justify-content: center;
  padding-top: 120px;
}

.search-modal {
  width: 600px;
  max-width: 90vw;
  max-height: 70vh;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: searchSlideIn 0.2s ease;
}

@keyframes searchSlideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
}

.search-input-icon {
  color: #999;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: #333;
  background: transparent;
}

.search-input::placeholder {
  color: #bbb;
}

.search-clear {
  background: none;
  border: none;
  font-size: 22px;
  color: #999;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
}

.search-clear:hover {
  color: #333;
}

.search-results {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

.search-result-group {
  padding: 12px 0;
}

.result-group-title {
  font-size: 12px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 0 20px 8px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  cursor: pointer;
  transition: background 0.15s;
}

.result-item:hover {
  background: #f5f5f5;
}

.result-item-icon {
  font-size: 20px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.result-item-info {
  flex: 1;
  min-width: 0;
}

.result-item-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-item-meta {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.search-no-results {
  padding: 40px 20px;
  text-align: center;
  color: #999;
  font-size: 14px;
}

.search-loading {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding: 40px 20px;
}

.loading-dot {
  width: 8px;
  height: 8px;
  background: #D4AF37;
  border-radius: 50%;
  animation: dotBounce 1.4s ease-in-out infinite;
}

.loading-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes dotBounce {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.search-hint {
  padding: 40px 20px;
  text-align: center;
  color: #ccc;
  font-size: 14px;
}

@media (max-width: 768px) {
  .search-overlay {
    padding-top: 80px;
  }

  .search-modal {
    max-height: 80vh;
  }

  .search-input {
    font-size: 15px;
  }
}
</style>
