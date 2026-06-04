<template>
  <div class="applications-page">
    <NavBar />
    
    <section class="applications-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">应用领域</h1>
          <p class="hero-description">全方位覆盖航空、航天、船舶等高端装备制造领域</p>
        </div>
      </div>
    </section>

    <section class="applications-overview">
      <div class="container">
        <div class="overview-grid">
          <div 
            v-for="app in applications" 
            :key="app.id" 
            class="overview-card"
            :class="{ 'active': activeApplication === app.id }"
            @click="activeApplication = app.id"
          >
            <component :is="app.icon" :size="48" />
            <h3 class="overview-title">{{ app.name }}</h3>
            <p class="overview-description">{{ app.shortDesc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="application-detail" v-if="currentApplication">
      <div class="container">
        <div class="detail-content">
          <div class="detail-image">
            <img :src="currentApplication.image" :alt="currentApplication.name" />
          </div>
          <div class="detail-info">
            <h2 class="detail-title">{{ currentApplication.name }}</h2>
            <p class="detail-description">{{ currentApplication.description }}</p>
            <div class="detail-highlights">
              <h4>核心应用</h4>
              <ul>
                <li v-for="item in currentApplication.highlights" :key="item">
                  <CheckCircle :size="18" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="success-cases" v-if="successCases.length > 0">
      <div class="container">
        <h2 class="section-title">成功案例</h2>
        <div class="cases-grid">
          <div v-for="caseItem in successCases" :key="caseItem.id" class="case-card">
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title" />
            </div>
            <div class="case-info">
              <span class="case-category">{{ caseItem.category }}</span>
              <h3 class="case-title">{{ caseItem.title }}</h3>
              <p class="case-description">{{ caseItem.description }}</p>
              <button class="case-button">了解详情</button>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Plane, Rocket, Ship, Factory, CheckCircle } from 'lucide-vue-next'
import { applicationApi } from '@/api'
import NavBar from '@/components/NavBar.vue'

const activeApplication = ref(null)
const applications = ref([])
const successCases = ref([])

const iconMap = {
  Plane,
  Rocket,
  Ship,
  Factory
}

onMounted(async () => {
  try {
    const data = await applicationApi.getApplications()
    applications.value = data.map(app => ({
      ...app,
      icon: iconMap[app.icon] || Plane
    }))
    if (applications.value.length > 0) {
      activeApplication.value = applications.value[0].id
    }
  } catch (error) {
    console.error('加载应用领域数据失败:', error)
  }
})

const currentApplication = computed(() => {
  return applications.value.find(app => app.id === activeApplication.value) || null
})
</script>

<style scoped>
.applications-page {
  background: #0A1628;
  min-height: 100vh;
}

.applications-hero {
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

.applications-overview {
  padding: 80px 0;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.overview-card {
  padding: 40px 30px;
  background: #1A1A1A;
  border-radius: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.overview-card:hover {
  transform: translateY(-5px);
  border-color: rgba(212, 175, 55, 0.3);
}

.overview-card.active {
  background: rgba(212, 175, 55, 0.1);
  border-color: #D4AF37;
}

.overview-card svg {
  color: #D4AF37;
  margin-bottom: 20px;
}

.overview-title {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.overview-description {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
}

.application-detail {
  padding: 60px 0;
  background: #1A1A1A;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.detail-image {
  border-radius: 16px;
  overflow: hidden;
}

.detail-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.detail-title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
}

.detail-description {
  font-size: 16px;
  color: #C0C0C0;
  line-height: 1.8;
  margin-bottom: 30px;
}

.detail-highlights h4 {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
}

.detail-highlights ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.detail-highlights li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  color: #C0C0C0;
  font-size: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.detail-highlights li:last-child {
  border-bottom: none;
}

.detail-highlights svg {
  color: #2ECC71;
}

.detail-stats {
  display: flex;
  gap: 30px;
  margin-top: 30px;
}

.stat-item {
  text-align: center;
  padding: 20px 30px;
  background: rgba(30, 58, 95, 0.2);
  border-radius: 12px;
}

.stat-value {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #D4AF37;
}

.stat-label {
  font-size: 14px;
  color: #C0C0C0;
}

.success-cases {
  padding: 80px 0;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  text-align: center;
  margin-bottom: 50px;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.case-card {
  background: #1A1A1A;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.case-card:hover {
  transform: translateY(-5px);
}

.case-image {
  height: 200px;
  overflow: hidden;
}

.case-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.case-card:hover .case-image img {
  transform: scale(1.05);
}

.case-info {
  padding: 25px;
}

.case-category {
  display: inline-block;
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 20px;
  font-size: 12px;
  color: #D4AF37;
  margin-bottom: 15px;
}

.case-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.case-description {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
  margin-bottom: 20px;
}

.case-button {
  padding: 10px 25px;
  background: #1E3A5F;
  border: none;
  border-radius: 30px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.case-button:hover {
  background: #2D5A87;
}

@media (max-width: 992px) {
  .detail-content {
    grid-template-columns: 1fr;
  }
  
  .detail-image img {
    height: 280px;
  }
  
  .detail-stats {
    flex-wrap: wrap;
  }
  
  .cases-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .overview-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>