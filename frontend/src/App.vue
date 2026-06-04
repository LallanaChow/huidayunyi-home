<script setup>
import { onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'

const route = useRoute()
const isAdminPage = () => route.path.startsWith('/admin')

onMounted(async () => {
  await nextTick()
  setTimeout(() => {
    window.scrollTo(0, 0)
  }, 100)
})
</script>

<template>
  <div class="app-container">
    <NavBar v-if="!isAdminPage()" />
    <main class="main-content" :class="{ 'no-padding': isAdminPage() }">
      <router-view />
    </main>
    <Footer v-if="!isAdminPage()" />
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  background: #0A1628;
}

.main-content {
  padding-top: 80px;
}

.main-content.no-padding {
  padding-top: 0;
}
</style>