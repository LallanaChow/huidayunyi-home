<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">联系我们</h1>
          <p class="hero-description">期待与您的合作，共同推动航空航天事业发展</p>
        </div>
      </div>
    </section>

    <section class="contact-info">
      <div class="container">
        <div class="info-grid">
          <div class="info-card">
            <div class="info-icon">
              <MapPin :size="24" />
            </div>
            <h3 class="info-title">公司地址</h3>
            <p class="info-content">{{ companyInfo.address || '江苏省苏州市工业园区金鸡湖大道1355号' }}</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <Phone :size="24" />
            </div>
            <h3 class="info-title">联系电话</h3>
            <p class="info-content">{{ companyInfo.phone || '400-888-9999' }}</p>
            <p class="info-content">{{ companyInfo.phone2 || '0512-8888-9999' }}</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <Mail :size="24" />
            </div>
            <h3 class="info-title">电子邮箱</h3>
            <p class="info-content">{{ companyInfo.email || 'info@hdyysky.com' }}</p>
            <p class="info-content">{{ companyInfo.salesEmail || 'sales@hdyysky.com' }}</p>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <Clock :size="24" />
            </div>
            <h3 class="info-title">工作时间</h3>
            <p class="info-content">{{ companyInfo.workingHours || '周一至周五 8:30-17:30' }}</p>
            <p class="info-content">{{ companyInfo.workingHoursWeekend || '周六 9:00-12:00' }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="contact-form-section">
      <div class="container">
        <div class="form-content">
          <div class="form-left">
            <h2 class="form-title">发送消息</h2>
            <p class="form-description">如有任何问题或合作意向，请填写以下表单，我们将尽快与您联系。</p>
            <form @submit.prevent="handleSubmit" class="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">姓名 *</label>
                  <input 
                    type="text" 
                    id="name" 
                    v-model="form.name" 
                    required
                    placeholder="请输入您的姓名"
                  />
                </div>
                <div class="form-group">
                  <label for="company">公司名称</label>
                  <input 
                    type="text" 
                    id="company" 
                    v-model="form.company" 
                    placeholder="请输入您的公司名称"
                  />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="phone">联系电话 *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    v-model="form.phone" 
                    required
                    placeholder="请输入您的联系电话"
                  />
                </div>
                <div class="form-group">
                  <label for="email">电子邮箱</label>
                  <input 
                    type="email" 
                    id="email" 
                    v-model="form.email" 
                    placeholder="请输入您的电子邮箱"
                  />
                </div>
              </div>
              <div class="form-group">
                <label for="subject">咨询主题</label>
                <select id="subject" v-model="form.subject">
                  <option value="">请选择咨询主题</option>
                  <option value="product">产品咨询</option>
                  <option value="service">服务咨询</option>
                  <option value="cooperation">合作洽谈</option>
                  <option value="other">其他</option>
                </select>
              </div>
              <div class="form-group">
                <label for="message">留言内容 *</label>
                <textarea 
                  id="message" 
                  v-model="form.message" 
                  required
                  rows="5"
                  placeholder="请输入您的留言内容"
                ></textarea>
              </div>
              <button type="submit" class="submit-btn" :disabled="isSubmitting">
                <span v-if="!isSubmitting">提交留言</span>
                <span v-else>提交中...</span>
              </button>
            </form>
          </div>
          <div class="form-right">
            <div class="map-container">
              <img 
                src="https://picsum.photos/seed/industrial/800/600" 
                alt="公司位置"
                class="map-image"
              />
              <div class="map-marker">
                <MapPin :size="32" />
              </div>
            </div>
            <div class="quick-contact">
              <h3>快速联系</h3>
              <div class="contact-links">
                <a href="tel:400-888-9999" class="contact-link">
                  <Phone :size="18" />
                  <span>400-888-9999</span>
                </a>
                <a href="mailto:info@hdyysky.com" class="contact-link">
                  <Mail :size="18" />
                  <span>info@hdyysky.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'
import { messageApi, companyApi } from '@/api'
import { ElMessage } from 'element-plus'

const form = reactive({
  name: '',
  company: '',
  phone: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const companyInfo = reactive({})

const handleSubmit = async () => {
  if (!form.name || !form.phone || !form.message) {
    ElMessage.warning('请填写必填项（姓名、电话、留言内容）')
    return
  }
  
  isSubmitting.value = true
  try {
    await messageApi.submitMessage(form)
    ElMessage.success('留言提交成功！我们将尽快与您联系。')
    form.name = ''
    form.company = ''
    form.phone = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  } catch (error) {
    ElMessage.error('留言提交失败，请稍后重试')
  } finally {
    isSubmitting.value = false
  }
}

onMounted(async () => {
  try {
    const info = await companyApi.getCompanyInfo()
    Object.assign(companyInfo, info)
  } catch (error) {
    console.error('加载公司信息失败:', error)
  }
})
</script>

<style scoped>
.contact-page {
  background: #0A1628;
  min-height: 100vh;
}

.contact-hero {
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

.contact-info {
  padding: 60px 0;
  background: #1A1A1A;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.info-card {
  background: #0A1628;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
}

.info-icon {
  width: 50px;
  height: 50px;
  background: rgba(212, 175, 55, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.info-icon svg {
  color: #D4AF37;
}

.info-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 10px;
}

.info-content {
  font-size: 14px;
  color: #C0C0C0;
  line-height: 1.6;
}

.contact-form-section {
  padding: 80px 0;
}

.form-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

.form-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 15px;
}

.form-description {
  font-size: 16px;
  color: #C0C0C0;
  margin-bottom: 30px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  color: #C0C0C0;
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 15px;
  background: #1A1A1A;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #D4AF37;
}

.form-group textarea {
  resize: none;
}

.submit-btn {
  padding: 15px 40px;
  background: linear-gradient(135deg, #1E3A5F, #2D5A87);
  border: none;
  border-radius: 30px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(30, 58, 95, 0.4);
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-right {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.map-container {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  height: 350px;
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.map-marker {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background: rgba(212, 175, 55, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2s infinite;
}

.map-marker svg {
  color: #0A1628;
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 0.7;
  }
}

.quick-contact {
  background: #1A1A1A;
  border-radius: 12px;
  padding: 25px;
}

.quick-contact h3 {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #C0C0C0;
  text-decoration: none;
  font-size: 15px;
  transition: color 0.3s ease;
}

.contact-link:hover {
  color: #D4AF37;
}

.contact-link svg {
  color: #D4AF37;
}

@media (max-width: 992px) {
  .form-content {
    grid-template-columns: 1fr;
  }
  
  .map-container {
    height: 280px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>