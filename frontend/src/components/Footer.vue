<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-section footer-about">
        <div class="footer-logo">
        <img src="@/assets/logo.png" alt="汇达云翼" class="logo-image" />
        <div class="logo-text-wrapper">
          <span class="logo-text">汇达云翼</span>
          <span class="logo-subtitle">航空科技</span>
        </div>
      </div>
        <p class="footer-description">
          苏州汇达云翼航空科技有限公司专注于军用和民用航空、航天、船舶等领域管路系统及附件的研发、生产与销售。
        </p>
        <div class="footer-certificates">
          <span class="cert-item">ISO 9001</span>
          <span class="cert-item">AS9100</span>
        </div>
      </div>

      <div class="footer-section footer-links">
        <h4 class="section-title">快速导航</h4>
        <ul class="link-list">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/products">产品中心</router-link></li>
          <li><router-link to="/applications">应用领域</router-link></li>
          <li><router-link to="/news">新闻资讯</router-link></li>
          <li><router-link to="/system">公司详情</router-link></li>
          <li><router-link to="/contact">联系我们</router-link></li>
        </ul>
      </div>

      <div class="footer-section footer-links">
        <h4 class="section-title">产品中心</h4>
        <ul class="link-list">
          <li><a href="/products#flexible">第三代航空柔性接头</a></li>
          <li><a href="/products#permanent">轴向永久性挤压接头</a></li>
          <li><a href="/products#accessories">管路附件</a></li>
          <li><a href="/products#equipment">安装检验设备</a></li>
        </ul>
      </div>

      <div class="footer-section footer-contact">
        <h4 class="section-title">联系方式</h4>
        <div class="contact-info">
          <div class="contact-item">
            <MapPin :size="18" />
            <span>江苏省苏州市工业园区金鸡湖大道1355号</span>
          </div>
          <div class="contact-item">
            <Phone :size="18" />
            <span>400-888-9999</span>
          </div>
          <div class="contact-item">
            <Mail :size="18" />
            <span>info@hdyysky.com</span>
          </div>
          <div class="contact-item">
            <Clock :size="18" />
            <span>周一至周五 8:30-17:30</span>
          </div>
        </div>
      </div>

      <div class="footer-section footer-links">
        <h4 class="section-title">管理系统</h4>
        <ul class="link-list">
          <li><router-link  target="_blank" to="/admin/login">管理后台</router-link></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="footer-bottom-content">
        <p>&copy; 2026 苏州汇达云翼航空科技有限公司 版权所有</p>
        <div class="footer-bottom-links">
          <a href="/privacy">隐私政策</a>
          <a href="/terms">使用条款</a>
          <a href="/sitemap">网站地图</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'
</script>

<style scoped>
.footer {
  background: #0A1628;
  padding: 60px 20px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 40px;
}

.footer-section {
  color: #fff;
  
}
.footer-section   h4 {
    text-align: left;
  }

.footer-links {
  text-align: left;
}

.footer-contact {
  text-align: left;

}

.footer-about {
  max-width: 300px;
}

.footer-logo {
  margin-bottom: 20px;
}

.footer-logo .logo-image {
  height: 45px;
  width: auto;
}

.footer-description {
  color: #C0C0C0;
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.footer-certificates {
  display: flex;
  gap: 10px;
}

.cert-item {
  padding: 5px 15px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 20px;
  font-size: 12px;
  color: #D4AF37;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #fff;
}

.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-list li {
  margin-bottom: 12px;
}

.link-list a {
  color: #C0C0C0;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.link-list a:hover {
  color: #D4AF37;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #C0C0C0;
  font-size: 14px;
  line-height: 1.6;
}

.contact-item svg {
  color: #D4AF37;
  flex-shrink: 0;
  margin-top: 2px;
}

.footer-bottom {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-bottom-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.footer-bottom p {
  color: #666;
  font-size: 13px;
}

.footer-bottom-links {
  display: flex;
  gap: 20px;
}

.footer-bottom-links a {
  color: #666;
  text-decoration: none;
  font-size: 13px;
  transition: color 0.3s ease;
}

.footer-bottom-links a:hover {
  color: #D4AF37;
}

@media (max-width: 1024px) {
  .footer-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-about {
    max-width: 100%;
  }
  
  .footer-bottom-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
