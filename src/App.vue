<script setup>
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import FloatingWhatsApp from './components/FloatingWhatsApp.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />

    <main class="flex-1">
      <RouterView />
    </main>

    <AppFooter />
    <FloatingWhatsApp />
  </div>
</template>
