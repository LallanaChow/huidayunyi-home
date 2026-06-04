<template>
  <div class="news-page">
    <section class="news-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">新闻资讯</h1>
          <p class="hero-description">了解公司最新动态和行业资讯</p>
        </div>
      </div>
    </section>

    <section class="news-content">
      <div class="container">
        <div class="news-sidebar">
          <div class="sidebar-section">
            <h3 class="sidebar-title">资讯分类</h3>
            <ul class="category-list">
              <li 
                v-for="cat in categories" 
                :key="cat.id"
                :class="{ 'active': activeCategory === cat.id }"
                @click="activeCategory = cat.id"
              >
                {{ cat.label }}
                <span class="category-count">{{ cat.count }}</span>
              </li>
            </ul>
          </div>
          <div class="sidebar-section">
            <h3 class="sidebar-title">热门标签</h3>
            <div class="tags-list">
              <span 
                v-for="tag in tags" 
                :key="tag" 
                class="tag-item"
                :class="{ 'active': activeTag === tag }"
                @click="toggleTag(tag)"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div class="news-main">
          <div v-if="selectedNews" class="news-detail">
            <button class="back-button" @click="selectedNews = null">
              <ArrowLeft :size="18" />
              返回列表
            </button>
            <div class="detail-header">
              <span class="detail-category">{{ selectedNews.category }}</span>
              <h1 class="detail-title">{{ selectedNews.title }}</h1>
              <div class="detail-meta">
                <span class="detail-date">{{ formatDate(selectedNews.createdAt) }}</span>
                <span class="detail-author">{{ selectedNews.author }}</span>
              </div>
            </div>
            <div class="detail-image">
              <img :src="selectedNews.image" :alt="selectedNews.title" />
            </div>
            <div class="detail-body">
              <p v-for="(paragraph, index) in selectedNews.content" :key="index">
                {{ paragraph }}
              </p>
            </div>
          </div>

          <div v-else class="news-list">
            <div 
              v-for="news in filteredNews" 
              :key="news.id" 
              class="news-card"
              @click="selectedNews = news"
            >
              <div class="news-image">
                <img :src="news.image" :alt="news.title" />
              </div>
              <div class="news-info">
                <span class="news-category">{{ news.category }}</span>
                <h3 class="news-title">{{ news.title }}</h3>
                <p class="news-summary">{{ news.summary }}</p>
                <div class="news-meta">
                  <span class="news-date">{{ formatDate(news.createdAt) }}</span>
                  <span class="news-author">{{ news.author }}</span>
                </div>
              </div>
            </div>

            <div class="pagination">
              <button 
                class="page-btn" 
                :class="{ 'disabled': currentPage === 1 }"
                :disabled="currentPage === 1"
                @click="prevPage"
              >
                <ChevronLeft :size="18" />
              </button>
              <button 
                v-for="page in totalPages" 
                :key="page"
                class="page-btn"
                :class="{ 'active': currentPage === page }"
                @click="currentPage = page"
              >
                {{ page }}
              </button>
              <button 
                class="page-btn" 
                :class="{ 'disabled': currentPage === totalPages }"
                :disabled="currentPage === totalPages"
                @click="nextPage"
              >
                <ChevronRight :size="18" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { newsApi, newsCategoriesApi, newsTagsApi } from '@/api'

const route = useRoute()
const activeCategory = ref('all')
const activeTag = ref(null)
const currentPage = ref(1)
const selectedNews = ref(null)
const newsData = ref([])
const total = ref(0)
const limit = 5
const categories = ref([])
const tags = ref([])

const categoryMap = {
  company: '公司动态',
  industry: '行业新闻',
  certification: '荣誉资质',
  exhibition: '展会活动'
}

const newsList = computed(() => newsData.value)

const totalPages = computed(() => Math.ceil(total.value / limit))

const loadNews = async () => {
  try {
    const category = activeCategory.value === 'all' ? null : categoryMap[activeCategory.value]
    const result = await newsApi.getNews({ page: currentPage.value, limit, category })
    newsData.value = result.data
    total.value = result.total
  } catch (error) {
    console.error('加载新闻数据失败:', error)
  }
}

const loadCategoriesAndTags = async () => {
  try {
    const [categoriesData, tagsData] = await Promise.all([
      newsCategoriesApi.getCategories(),
      newsTagsApi.getTags()
    ])
    categories.value = categoriesData
    tags.value = tagsData
  } catch (error) {
    console.error('加载分类和标签数据失败:', error)
  }
}

watch([activeCategory, currentPage], () => {
  loadNews()
})

onMounted(async () => {
  await loadNews()
  loadCategoriesAndTags()
  const newsId = route.query.id
  if (newsId) {
    try {
      const res = await newsApi.getNewsById(parseInt(newsId))
      if (res) selectedNews.value = res
    } catch (e) {
      console.error('获取新闻详情失败:', e)
    }
  }
})

const filteredNews = computed(() => {
  return newsList.value
})

const filteredTotalPages = computed(() => totalPages.value)

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const toggleTag = (tag) => {
  activeTag.value = activeTag.value === tag ? null : tag
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
</script>

<style scoped>
.news-page {
  background: #0A1628;
  min-height: 100vh;
}

.news-hero {
  padding: 120px 0 60px;
  background: linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%);
}

.hero-content {
  text-align: center;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #fff, #C0C0C0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 18px;
  color: #C0C0C0;
  max-width: 600px;
  margin: 0 auto;
}

.news-content {
  padding: 60px 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.news-content .container {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

.news-sidebar {
  position: sticky;
  top: 120px;
  height: fit-content;
}

.sidebar-section {
  background: #1A1A1A;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 20px;
}

.sidebar-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  color: #C0C0C0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  padding: 12px 15px;
}

.category-list li:hover {
  background: rgba(212, 175, 55, 0.1);
  color: #D4AF37;
}

.category-list li.active {
  background: rgba(212, 175, 55, 0.15);
  color: #D4AF37;
}

.category-count {
  background: rgba(255, 255, 255, 0.1);
  padding: 3px 10px;
  border-radius: 10px;
  font-size: 12px;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag-item {
  padding: 6px 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  font-size: 13px;
  color: #C0C0C0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tag-item:hover {
  background: rgba(212, 175, 55, 0.2);
  color: #D4AF37;
}

.tag-item.active {
  background: rgba(212, 175, 55, 0.2);
  color: #D4AF37;
}

.news-main {
  min-height: 600px;
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.news-card {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 25px;
  background: #1A1A1A;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.news-card:hover {
  transform: translateY(-3px);
}

.news-image {
  height: 180px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-card:hover .news-image img {
  transform: scale(1.05);
}

.news-info {
  padding: 20px 0;
}

.news-category {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 15px;
  font-size: 12px;
  color: #D4AF37;
  margin-bottom: 12px;
}

.news-title {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
  line-height: 1.4;
}

.news-summary {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-meta {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: #666;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 40px;
}

.page-btn {
  width: 40px;
  height: 40px;
  background: #1A1A1A;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: #C0C0C0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.page-btn:hover:not(.disabled) {
  border-color: #D4AF37;
  color: #D4AF37;
}

.page-btn.active {
  background: rgba(212, 175, 55, 0.2);
  border-color: #D4AF37;
  color: #D4AF37;
}

.page-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.news-detail {
  background: #1A1A1A;
  border-radius: 12px;
  padding: 30px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  color: #C0C0C0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 30px;
}

.back-button:hover {
  border-color: #D4AF37;
  color: #D4AF37;
}

.detail-header {
  margin-bottom: 30px;
}

.detail-category {
  display: inline-block;
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 20px;
  font-size: 12px;
  color: #D4AF37;
  margin-bottom: 15px;
}

.detail-title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 15px;
}

.detail-meta {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: #666;
}

.detail-image {
  margin-bottom: 30px;
  border-radius: 12px;
  overflow: hidden;
}

.detail-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.detail-body {
  font-size: 16px;
  color: #C0C0C0;
  line-height: 1.8;
}

.detail-body p {
  margin-bottom: 20px;
}

@media (max-width: 992px) {
  .news-content .container {
    grid-template-columns: 1fr;
  }
  
  .news-sidebar {
    position: static;
  }
  
  .news-card {
    grid-template-columns: 1fr;
  }
  
  .news-image {
    height: 200px;
  }
  
  .detail-image img {
    height: 280px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .detail-title {
    font-size: 24px;
  }
}
</style>