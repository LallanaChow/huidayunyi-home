<template>
  <div class="products-page">
    <NavBar />
    
    <section class="products-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">产品中心</h1>
          <p class="hero-description">专注于航空、航天、船舶领域管路系统研发，提供高性能产品解决方案</p>
        </div>
      </div>
    </section>

    <section class="products-category">
      <div class="container">
        <div class="category-tabs">
          <button 
            v-for="tab in categoryTabs" 
            :key="tab.id"
            class="category-tab"
            :class="{ 'active': activeCategory === tab.id }"
            @click="activeCategory = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </section>

    <section class="products-list">
      <div class="container">
        <div class="products-grid">
          <div 
            v-for="product in currentProducts" 
            :key="product.id" 
            class="product-card"
          >
            <div class="product-image">
              <img :src="getProductImageUrl(product.image)" :alt="product.name" />
            </div>
            <div class="product-info">
              <span class="product-category">{{ product.category }}</span>
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <button class="view-details" @click="viewProduct(product.id)">
                查看详情
                <ArrowRight :size="16" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="products-features">
      <div class="container">
        <h2 class="section-title">产品优势</h2>
        <div class="features-grid">
          <div v-for="feature in productFeatures" :key="feature.title" class="feature-card">
            <component :is="feature.icon" :size="40" />
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Shield, Zap, Award, Settings } from 'lucide-vue-next'
import { productApi, capabilitiesApi } from '@/api'
import NavBar from '@/components/NavBar.vue'

const activeCategory = ref('core')
const products = ref([])
const categoryTabs = ref([])
const productFeatures = ref([])
const router = useRouter()

const iconMap = {
  Shield,
  Zap,
  Award,
  Settings
}

const categoryMap = {
  core: '核心产品',
  accessories: '管路附件',
  equipment: '设备服务',
  maintenance: '维修产品'
}

const currentProducts = computed(() => {
  const category = categoryMap[activeCategory.value]
  return products.value.filter(p => p.category === category)
})

onMounted(async () => {
  try {
    const [productsData, featuresData] = await Promise.all([
      productApi.getProducts(),
      capabilitiesApi.getCapabilities()
    ])
    products.value = productsData
    productFeatures.value = featuresData.map(feature => ({
      ...feature,
      icon: iconMap[feature.icon] || Shield
    }))
    categoryTabs.value = [
        { id: 'core', label: '核心产品' },
        { id: 'accessories', label: '管路附件' },
        { id: 'equipment', label: '设备服务' },
        { id: 'maintenance', label: '维修产品' }
      ]
  } catch (error) {
    console.error('加载数据失败:', error)
  }
})

const getProductImageUrl = (image) => {
  if (!image) return ''
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }
  return `http://localhost:3000${image}`
}

const viewProduct = (id) => {
  router.push(`/product/${id}`)
}
</script>

<style scoped>
.products-page {
  background: #0A1628;
  min-height: 100vh;
}

.products-hero {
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

.products-category {
  padding: 30px 0;
  background: #1A1A1A;
}

.category-tabs {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.category-tab {
  padding: 12px 35px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 30px;
  color: #C0C0C0;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-tab:hover {
  border-color: #D4AF37;
  color: #D4AF37;
}

.category-tab.active {
  background: rgba(212, 175, 55, 0.15);
  border-color: #D4AF37;
  color: #D4AF37;
}

.products-list {
  padding: 80px 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.product-card {
  background: #1A1A1A;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.product-image {
  height: 220px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 30px;
}

.product-category {
  display: inline-block;
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 20px;
  font-size: 12px;
  color: #D4AF37;
  margin-bottom: 15px;
}

.product-name {
  font-size: 22px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.product-description {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 4.8em;
}

.view-details {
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

.view-details:hover {
  background: #2D5A87;
  transform: translateX(5px);
}

.products-features {
  padding: 80px 0;
  background: #1A1A1A;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  text-align: center;
  margin-bottom: 50px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.feature-card {
  text-align: center;
  padding: 40px 30px;
  background: #0A1628;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.feature-card svg {
  color: #D4AF37;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.feature-description {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .product-specs {
    grid-template-columns: 1fr;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>