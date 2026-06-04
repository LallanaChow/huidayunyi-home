<template>
  <div class="system-page">
    <NavBar />
    
    <section class="system-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">公司详情</h1>
          <p class="hero-description">了解汇达云翼的核心能力与服务体系</p>
        </div>
      </div>
    </section>

    <section class="system-overview">
      <div class="container">
        <div class="overview-content">
          <div class="overview-text">
            <h2 class="section-title">公司简介</h2>
            <p class="section-text">
              苏州汇达云翼航空科技有限公司是一家专注于军用和民用航空、航天、船舶等领域管路系统及附件的研发、生产、测试与销售的高新技术企业。
            </p>
            <p class="section-text">
              公司拥有完善的柔性接头与永久性挤压接头加工和装配产线，质量检测线以及各类管接头测试台等设施。可以提供永久性挤压的全套安装、检验设备与安装服务。
            </p>
            <div class="overview-stats">
              <div class="stat-item">
                <span class="stat-value">50+</span>
                <span class="stat-label">专业产线</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">20+</span>
                <span class="stat-label">专利技术</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">500+</span>
                <span class="stat-label">服务客户</span>
              </div>
            </div>
          </div>
          <div class="overview-image">
            <img src="https://picsum.photos/seed/factory1/800/600" alt="公司厂房" />
          </div>
        </div>
      </div>
    </section>

    <section class="system-capabilities">
      <div class="container">
        <h2 class="section-title">核心能力</h2>
        <div class="capabilities-grid">
          <div v-for="cap in capabilities" :key="cap.title" class="capability-card">
            <component :is="cap.icon" :size="48" />
            <h3 class="capability-title">{{ cap.title }}</h3>
            <p class="capability-description">{{ cap.description }}</p>
            <ul class="capability-features">
              <li v-for="feature in cap.features" :key="feature">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="system-process">
      <div class="container">
        <h2 class="section-title">服务流程</h2>
        <div class="process-steps">
          <div v-for="(step, index) in processSteps" :key="step.title" class="process-step">
            <div class="step-number">{{ index + 1 }}</div>
            <div class="step-content">
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-description">{{ step.description }}</p>
            </div>
            <div v-if="index < processSteps.length - 1" class="step-arrow">
              <ArrowRight :size="24" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="system-certifications">
      <div class="container">
        <h2 class="section-title">资质认证</h2>
        <div class="certifications-grid">
          <div v-for="cert in certifications" :key="cert.name" class="cert-card">
            <div class="cert-icon">
              <Award :size="32" />
            </div>
            <h3 class="cert-name">{{ cert.name }}</h3>
            <p class="cert-description">{{ cert.description }}</p>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ArrowRight, Award, Cpu, Wrench, FlaskConical, FileCheck } from 'lucide-vue-next'
import NavBar from '@/components/NavBar.vue'
import { capabilitiesApi, processStepsApi, certificationsApi } from '@/api'

const capabilities = ref([])
const processSteps = ref([])
const certifications = ref([])

const iconMap = {
  Cpu,
  Wrench,
  FlaskConical,
  FileCheck
}

onMounted(async () => {
  try {
    const [capabilitiesData, processStepsData, certificationsData] = await Promise.all([
      capabilitiesApi.getCapabilities(),
      processStepsApi.getProcessSteps(),
      certificationsApi.getCertifications()
    ])
    
    capabilities.value = capabilitiesData.map(cap => ({
      ...cap,
      icon: iconMap[cap.icon] || Cpu
    }))
    processSteps.value = processStepsData
    certifications.value = certificationsData
  } catch (error) {
    console.error('加载公司详情数据失败:', error)
  }
})
</script>

<style scoped>
.system-page {
  background: #0A1628;
  min-height: 100vh;
}

.system-hero {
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

.system-overview {
  padding: 80px 0;
}

.overview-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 20px;
}

.section-text {
  font-size: 16px;
  color: #C0C0C0;
  line-height: 1.8;
  margin-bottom: 20px;
}

.overview-stats {
  display: flex;
  gap: 40px;
  margin-top: 30px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 40px;
  font-weight: 700;
  color: #D4AF37;
}

.stat-label {
  font-size: 14px;
  color: #C0C0C0;
}

.overview-image {
  border-radius: 16px;
  overflow: hidden;
}

.overview-image img {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.system-capabilities {
  padding: 80px 0;
  background: #1A1A1A;
}

.system-capabilities .section-title {
  text-align: center;
  margin-bottom: 50px;
}

.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.capability-card {
  background: #0A1628;
  border-radius: 16px;
  padding: 35px;
  transition: all 0.3s ease;
}

.capability-card:hover {
  transform: translateY(-5px);
}

.capability-card svg {
  color: #D4AF37;
  margin-bottom: 20px;
}

.capability-title {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.capability-description {
  font-size: 14px;
  color: #C0C0C0;
  margin-bottom: 20px;
}

.capability-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.capability-features li {
  padding: 8px 0;
  font-size: 14px;
  color: #C0C0C0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.capability-features li:last-child {
  border-bottom: none;
}

.system-process {
  padding: 80px 0;
}

.system-process .section-title {
  text-align: center;
  margin-bottom: 50px;
}

.process-steps {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.process-step {
  text-align: center;
  position: relative;
}

.step-number {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #1E3A5F, #2D5A87);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  color: #D4AF37;
  margin: 0 auto 20px;
}

.step-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
}

.step-description {
  font-size: 13px;
  color: #C0C0C0;
  line-height: 1.5;
}

.step-arrow {
  position: absolute;
  right: -10px;
  top: 50%;
  transform: translateY(-50%);
  color: #D4AF37;
}

.system-certifications {
  padding: 80px 0;
  background: #1A1A1A;
}

.system-certifications .section-title {
  text-align: center;
  margin-bottom: 50px;
}

.certifications-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.cert-card {
  background: #0A1628;
  border-radius: 16px;
  padding: 35px;
  text-align: center;
  transition: all 0.3s ease;
}

.cert-card:hover {
  transform: translateY(-5px);
}

.cert-icon {
  width: 80px;
  height: 80px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.cert-icon svg {
  color: #D4AF37;
}

.cert-name {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
}

.cert-description {
  font-size: 14px;
  color: #C0C0C0;
}

@media (max-width: 992px) {
  .overview-content {
    grid-template-columns: 1fr;
  }
  
  .overview-image img {
    height: 280px;
  }
  
  .process-steps {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .step-arrow {
    display: none;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .overview-stats {
    flex-wrap: wrap;
  }
  
  .process-steps {
    grid-template-columns: 1fr;
  }
}
</style>