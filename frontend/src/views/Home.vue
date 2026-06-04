<template>
  <div class="home-page">
    <section class="hero-section">
      <div class="carousel-container">
        <div 
          v-for="(slide, index) in slides" 
          :key="slide.id || index"
          class="carousel-item"
          :class="{ active: currentSlide === index }"
        >
          <div class="hero-bg" :style="{ background: slide.gradient }">
            <img :src="slide.image" class="hero-bg-image" @error="handleImageError" />
            <div class="gradient-overlay"></div>
          </div>
          <div class="hero-content">
            <div class="hero-text">
              <p class="hero-tagline">{{ slide.tagline }}</p>
              <h1 class="hero-title">{{ slide.title }}</h1>
              <p class="hero-description">{{ slide.description }}</p>
              <div class="hero-buttons">
                <button class="btn-primary" @click="scrollToProducts">
                  {{ slide.buttonText }}
                  <ArrowRight :size="18" />
                </button>
                <button class="btn-secondary" @click="scrollToAbout">
                  了解更多
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div class="carousel-indicators">
          <button 
            v-for="(_, index) in slides" 
            :key="index"
            class="indicator-btn"
            :class="{ active: currentSlide === index }"
            @click="currentSlide = index"
          />
        </div>
        
        <button class="carousel-arrow left" @click="prevSlide">
          <span>&lt;</span>
        </button>
        <button class="carousel-arrow right" @click="nextSlide">
          <span>&gt;</span>
        </button>
      </div>
      <div class="scroll-indicator">
        <ChevronDown :size="24" />
      </div>
    </section>

    <section class="products-section" id="products">
      <div class="container">
        <div class="section-header">
          <p class="section-tagline">核心产品</p>
          <h2 class="section-title">填补国内空白的尖端技术</h2>
        </div>
        <div class="products-grid">
          <div 
            v-for="product in products" 
            :key="product.id" 
            class="product-card"
            @mouseenter="hoveredProduct = product.id"
            @mouseleave="hoveredProduct = null"
            @click="goToProduct(product.id)"
          >
            <div class="product-image-wrapper">
              <img :src="getProductImageUrl(product.image)" :alt="product.name" />
              <div class="product-tag">{{ product.category }}</div>
            </div>
            <div class="product-content">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <ul class="product-features">
                <li v-for="feature in product.features" :key="feature">
                  <CheckCircle :size="14" />
                  {{ feature }}
                </li>
              </ul>
              <button class="product-more">
                了解详情 <ArrowRight :size="16" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-section" id="about">
      <div class="container">
        <div class="stats-grid">
          <div v-for="(stat, index) in stats" :key="index" class="stat-card">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="applications-section">
      <div class="container">
        <div class="section-header">
          <p class="section-tagline">应用领域</p>
          <h2 class="section-title">多元化应用场景</h2>
        </div>
        <div class="applications-tabs">
          <button 
            v-for="app in Object.values(applications)" 
            :key="app.id"
            :class="['tab-btn', { active: activeTab === app.id.toString() }]"
            @click="activeTab = app.id.toString()"
          >
            {{ app.name }}
          </button>
        </div>
        <div class="application-content">
          <div class="application-image">
            <img :src="currentApplication.image" :alt="currentApplication.title" />
          </div>
          <div class="application-info">
            <h3>{{ currentApplication.title }}</h3>
            <p>{{ currentApplication.description }}</p>
            <ul class="application-features">
              <li v-for="feature in currentApplication.features" :key="feature">
                <CheckCircle :size="16" />
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="news-section">
      <div class="container">
        <div class="section-header">
          <p class="section-tagline">新闻动态</p>
          <h2 class="section-title">最新资讯</h2>
          <button class="view-more" @click="goToNewsPage">
            查看更多 <ArrowRight :size="16" />
          </button>
        </div>
        <div class="news-grid">
          <div 
            v-for="news in newsItems" 
            :key="news.id" 
            class="news-card"
            @click="goToNews(news.id)"
          >
            <div class="news-image-wrapper">
              <img :src="news.image" :alt="news.title" />
              <div class="news-category">{{ news.category }}</div>
            </div>
            <div class="news-content">
              <h3 class="news-title">{{ news.title }}</h3>
              <p class="news-summary">{{ news.summary }}</p>
              <div class="news-date">{{ news.date }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>携手合作，共创未来</h2>
          <p>欢迎与我们联系，了解更多关于航空航天管路系统的解决方案</p>
          <button class="btn-primary" @click="goToContact">
            立即联系
            <ArrowRight :size="18" />
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, ChevronDown, CheckCircle } from 'lucide-vue-next'
import { carouselApi, productApi, newsApi, applicationApi, statsApi } from '@/api'

const router = useRouter()
const hoveredProduct = ref(null)
const statsVisible = ref(false)
const activeTab = ref('aviation')
const currentSlide = ref(0)
let slideInterval = null

const slides = ref([])
const products = ref([])
const newsItems = ref([])
const stats = ref([])
const applications = ref({})

const currentApplication = computed(() => {
  const apps = Object.values(applications.value)
  if (apps.length === 0) {
    return { title: '', description: '', features: [], image: '' }
  }
  const current = apps.find(app => app.id === parseInt(activeTab.value)) || apps[0]
  return {
    title: current.name,
    description: current.description,
    features: current.highlights || [],
    image: current.image
  }
})

const handleImageError = (e) => {
  e.target.style.display = 'none'
}

const scrollToProducts = () => {
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToAbout = () => {
  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
}

const getProductImageUrl = (image) => {
  if (!image) return ''
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }
  return `http://localhost:3000${image}`
}

const goToProduct = (id) => {
  router.push(`/product/${id}`)
}

const goToNews = (id) => {
  window.location.href = `/news/${id}`
}

const goToNewsPage = () => {
  window.location.href = '/news'
}

const goToContact = () => {
  window.location.href = '/contact'
}

const nextSlide = () => {
  if (slides.value.length > 0) {
    currentSlide.value = (currentSlide.value + 1) % slides.value.length
  }
}

const prevSlide = () => {
  if (slides.value.length > 0) {
    currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length
  }
}

const startAutoPlay = () => {
  if (slideInterval) clearInterval(slideInterval)
  slideInterval = setInterval(nextSlide, 5000)
}

onMounted(async () => {
  try {
    const [carouselData, productData, newsData, statsData, applicationsData] = await Promise.all([
      carouselApi.getCarousels(),
      productApi.getProducts({ limit: 4 }),
      newsApi.getNews({ limit: 3 }),
      statsApi.getStats(),
      applicationApi.getApplications()
    ])
    slides.value = carouselData
    products.value = productData
    newsItems.value = newsData.data || newsData
    stats.value = statsData
    applicationsData.forEach(app => {
      applications.value[app.id] = app
    })
    if (applicationsData.length > 0) {
      activeTab.value = applicationsData[0].id.toString()
    }
    
    startAutoPlay()
  } catch (error) {
    console.error('加载首页数据失败:', error)
  }

  window.scrollTo(0, 0)
})
</script>

<style scoped>
.home-page {
  background: #0A1628;
  color: #fff;
}

.hero-section {
  position: relative;
  height: calc(100vh - 80px);
  overflow: hidden;
}

.carousel-container {
  position: relative;
  width: 100%;
  height: calc(100vh - 80px);
}

.carousel-item {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100vh - 80px);
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
  z-index: 0;
}

.carousel-item.active {
  opacity: 1;
  z-index: 1;
}

.hero-section :deep(.el-carousel__item) {
  height: 100vh !important;
  position: relative !important;
  transform: none !important;
}

.hero-section :deep(.el-carousel__item .hero-text) {
  visibility: visible !important;
  opacity: 1 !important;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.hero-bg-image {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
}

.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(10, 22, 40, 0.8) 0%, rgba(10, 22, 40, 0.55) 50%, rgba(10, 22, 40, 0.8) 100%);
}

.carousel-indicators {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 10;
}

.indicator-btn {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.indicator-btn.active {
  background: #D4AF37;
  transform: scale(1.2);
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(10, 22, 40, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  color: #fff;
  font-size: 20px;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  opacity: 0;
}

.carousel-container:hover .carousel-arrow {
  opacity: 1;
}

.carousel-arrow:hover {
  background: rgba(10, 22, 40, 0.8);
}

.carousel-arrow.left {
  left: 20px;
}

.carousel-arrow.right {
  right: 20px;
}

.hero-content {
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
}

.hero-text {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-tagline {
  font-size: 18px;
  color: #E8C872;
  letter-spacing: 4px;
  margin-bottom: 20px;
  font-weight: 500;
}

.hero-title {
  font-size: 56px;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.2;
  color: #FFFFFF;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.hero-description {
  font-size: 20px;
  color: #E8E8E8;
  max-width: 700px;
  margin: 0 auto 40px;
  line-height: 1.8;
  text-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
}

.hero-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 35px;
  background: linear-gradient(135deg, #1E3A5F 0%, #2D5A87 100%);
  border: none;
  border-radius: 40px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(30, 58, 95, 0.4);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 35px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 40px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
}

.scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.5);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(10px);
  }
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.section-tagline {
  font-size: 14px;
  color: #D4AF37;
  letter-spacing: 3px;
  margin-bottom: 15px;
  font-weight: 500;
  width: 100%;
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
}

.view-more {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 30px;
  background: transparent;
  border: 1px solid #D4AF37;
  border-radius: 30px;
  color: #D4AF37;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.view-more:hover {
  background: rgba(212, 175, 55, 0.1);
  transform: translateY(-2px);
}

.products-section {
  padding: 100px 0;
  background: #0A1628;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
}

.product-card {
  background: #1A1A1A;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.4s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.product-image-wrapper {
  position: relative;
  height: 250px;
  overflow: hidden;
}

.product-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.product-card:hover .product-image-wrapper img {
  transform: scale(1.1);
}

.product-tag {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.9);
  border-radius: 20px;
  font-size: 12px;
  color: #0A1628;
}

.product-content {
  padding: 30px;
}

.product-name {
  font-size: 24px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.product-description {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.7;
  margin-bottom: 20px;
}

.product-features {
  list-style: none;
  padding: 0;
  margin: 0 0 25px 0;
}

.product-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  color: #C0C0C0;
  font-size: 14px;
}

.product-more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 25px;
  background: #1E3A5F;
  border: none;
  border-radius: 30px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.product-more:hover {
  background: #2D5A87;
  transform: translateX(5px);
}

.stats-section {
  padding: 80px 0;
  background: linear-gradient(135deg, #1E3A5F 0%, #0A1628 100%);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
}

.stat-card {
  text-align: center;
}

.stat-value {
  font-size: 56px;
  font-weight: 700;
  color: #D4AF37;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 16px;
  color: #C0C0C0;
}

.applications-section {
  padding: 100px 0;
  background: #0A1628;
}

.applications-tabs {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 12px 30px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 30px;
  color: #C0C0C0;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  border-color: #D4AF37;
  color: #D4AF37;
}

.tab-btn.active {
  background: rgba(212, 175, 55, 0.15);
  border-color: #D4AF37;
  color: #D4AF37;
}

.application-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.application-image {
  border-radius: 16px;
  overflow: hidden;
}

.application-image img {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.application-info h3 {
  font-size: 28px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
}

.application-info p {
  font-size: 16px;
  color: #C0C0C0;
  line-height: 1.8;
  margin-bottom: 25px;
}

.application-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.application-features li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  color: #C0C0C0;
  font-size: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.application-features li:last-child {
  border-bottom: none;
}

.application-features svg {
  color: #2ECC71;
}

.news-section {
  padding: 100px 0;
  background: #1A1A1A;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.news-card {
  background: #0A1628;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.news-card:hover {
  transform: translateY(-5px);
}

.news-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.news-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.news-card:hover .news-image-wrapper img {
  transform: scale(1.05);
}

.news-category {
  position: absolute;
  top: 15px;
  left: 15px;
  padding: 4px 12px;
  background: rgba(212, 175, 55, 0.9);
  border-radius: 10px;
  font-size: 12px;
  color: #0A1628;
}

.news-content {
  padding: 25px;
}

.news-title {
  font-size: 18px;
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
}

.news-date {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.cta-section {
  padding: 100px 0;
  background: linear-gradient(135deg, #1E3A5F 0%, #0A1628 100%);
  text-align: center;
}

.cta-content {
  max-width: 800px;
  margin: 0 auto;
}

.cta-content h2 {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
}

.cta-content p {
  font-size: 16px;
  color: #C0C0C0;
  line-height: 1.8;
  margin-bottom: 40px;
}

@media (max-width: 992px) {
  .hero-title {
    font-size: 40px;
  }
  
  .hero-description {
    font-size: 16px;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-value {
    font-size: 40px;
  }
  
  .application-content {
    grid-template-columns: 1fr;
  }
  
  .application-image img {
    height: 250px;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 28px;
  }
  
  .section-title {
    font-size: 26px;
  }
  
  .tab-btn {
    padding: 10px 20px;
    font-size: 13px;
  }
}
</style>
