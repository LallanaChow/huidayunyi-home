<template>
  <div class="product-detail-page">
    
    <section class="detail-hero">
      <div class="container">
        <button @click="goBack" class="back-button">
          <ArrowLeft :size="20" />
          返回产品中心
        </button>
        <div class="hero-content">
          <span class="product-category">{{ product.category }}</span>
          <h1 class="product-name">{{ product.name }}</h1>
          <p class="product-description">{{ product.description }}</p>
        </div>
      </div>
    </section>

    <section class="detail-content">
      <div class="container">
        <div class="images-section">
          <div class="main-image">
            <img 
              v-if="getMainImageUrl()" 
              :src="getMainImageUrl()" 
              :alt="product.name" 
            />
            <div v-else class="no-image-placeholder">
              <span class="no-image-icon">📷</span>
              <span class="no-image-text">暂无产品图片</span>
            </div>
          </div>
          <div v-if="product.images && product.images.length > 0" class="gallery-images">
            <div 
              v-for="(img, index) in product.images" 
              :key="index" 
              class="gallery-image"
              @click="changeMainImage(img)"
            >
              <img :src="getProductImageUrl(img)" :alt="`产品图片${index + 1}`" />
            </div>
          </div>
        </div>

        <div class="product-info">
          <h2 class="info-title">产品详情</h2>
          <div class="specs-table">
            <div v-for="spec in product.specs" :key="spec.label" class="spec-row">
              <div class="spec-content-wrapper">
                <div class="spec-label">{{ spec.label }}</div>
                <div class="spec-value" v-html="spec.value"></div>
              </div>
            </div>
          </div>

          <div v-if="product.features && product.features.length > 0" class="features-section">
            <h3 class="features-title">产品特点</h3>
            <div class="features-list">
              <span v-for="feature in product.features" :key="feature" class="feature-tag">
                {{ feature }}
              </span>
            </div>
          </div>

          <div class="action-section">
            <button class="contact-btn" @click="handleContact">
              <Phone :size="18" />
              联系我们
            </button>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft, Phone } from 'lucide-vue-next'
import { productApi } from '@/api'

const router = useRouter()
const route = useRoute()
const product = ref({})

const loadProduct = async () => {
  try {
    const productId = parseInt(route.params.id)
    const productsData = await productApi.getProducts()
    
    product.value = productsData.find(p => p.id === productId) || {}
  } catch (error) {
    console.error('加载产品详情失败:', error)
  }
}

const goBack = () => {
  router.push('/products')
}

const viewProduct = (id) => {
  window.open(`/product/${id}`, '_blank')
}

const getProductImageUrl = (image) => {
  if (!image) return ''
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }
  return `http://localhost:3000${image}`
}

const getMainImageUrl = () => {
  if (product.value.image) {
    return getProductImageUrl(product.value.image)
  }
  if (product.value.images && product.value.images.length > 0) {
    return getProductImageUrl(product.value.images[0])
  }
  return ''
}

const changeMainImage = (image) => {
  product.value.image = image
}

const handleContact = () => {
  router.push('/contact')
}

onMounted(() => {
  loadProduct()
})
</script>

<style scoped>
.product-detail-page {
  background: #0A1628;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.detail-hero {
  padding: 120px 0 60px;
  background: linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%);
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 30px;
  color: #C0C0C0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 30px;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.hero-content {
  text-align: center;
}

.product-category {
  display: inline-block;
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 20px;
  font-size: 12px;
  color: #D4AF37;
  margin-bottom: 20px;
}

.product-name {
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
}

.product-description {
  font-size: 18px;
  color: #C0C0C0;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

.detail-content {
  padding: 80px 0;
}

.product-info {
  padding: 20px 0;
  margin-top: 60px;
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}

.images-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  max-width: 1000px;
  margin: 0 auto;
}

.main-image {
  border-radius: 16px;
  overflow: hidden;
  background: #1A1A1A;
  width: 100%;
  display: block;
}

.main-image img {
  width: 100%;
  height: auto;
  display: block;
}

.no-image-placeholder {
  width: 100%;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #1A1A1A;
  color: #666;
}

.no-image-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.no-image-text {
  font-size: 14px;
}

.gallery-images {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.gallery-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s;
}

.gallery-image:hover {
  border-color: #D4AF37;
  transform: scale(1.05);
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  padding: 20px 0;
  margin-bottom: 60px;
}

.info-title {
  font-size: 36px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 30px;
}

.specs-table {
  background: #1A1A1A;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.specs-table img {
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  display: block;
  box-sizing: border-box;
}

.spec-row {
  display: flex;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  width: 100%;
  box-sizing: border-box;
}

.spec-row:last-child {
  border-bottom: none;
}

.spec-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.spec-label {
  font-size: 14px;
  color: #C0C0C0;
  font-weight: 600;
}

.spec-value {
  font-size: 14px;
  color: #fff;
  line-height: 1.6;
  width: 100%;
  max-width: 100%;
  word-wrap: break-word;
  box-sizing: border-box;
}

.spec-value :deep(p),
.spec-value :deep(div),
.spec-value :deep(section),
.spec-value :deep(figure) {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box;
}

.spec-value :deep(img) {
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  display: block;
  border-radius: 8px;
  margin: 10px 0;
  box-sizing: border-box;
}

.spec-value :deep(table) {
  border-collapse: collapse;
  width: 100%;
  margin: 10px 0;
  font-size: 12px;
}

.spec-value :deep(table th),
.spec-value :deep(table td) {
  border: 1px solid #333;
  padding: 8px 12px;
  text-align: left;
}

.spec-value :deep(table th) {
  background: rgba(212, 175, 55, 0.15);
  color: #D4AF37;
}

.spec-value :deep(p) {
  margin: 5px 0;
}

.spec-value :deep(h1),
.spec-value :deep(h2),
.spec-value :deep(h3),
.spec-value :deep(h4) {
  color: #fff;
  margin: 10px 0;
}

.spec-value :deep(span) {
  color: inherit;
}

.features-section {
  margin-bottom: 30px;
}

.features-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 15px;
}

.features-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.feature-tag {
  padding: 8px 16px;
  background: rgba(212, 175, 55, 0.15);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 20px;
  font-size: 13px;
  color: #D4AF37;
}

.contact-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 30px;
  background: #D4AF37;
  border: none;
  border-radius: 30px;
  color: #0A1628;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.contact-btn:hover {
  background: #C09B2E;
  transform: translateY(-2px);
}

.action-section {
  padding-top: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 15px;
}

@media (max-width: 768px) {
  .product-name {
    font-size: 32px;
  }

  .main-image img {
    height: auto;
  }

  .gallery-image {
    width: 60px;
    height: 60px;
  }

  .product-info {
    padding: 0 20px;
    margin-top: 40px;
  }

  .section-title {
    font-size: 24px;
  }
}
</style>
