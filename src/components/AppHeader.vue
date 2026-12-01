<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import MobileMenu from './MobileMenu.vue'
import NavBar from './NavBar.vue'

const isOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-cream">
    <div class="container-kawan flex h-[78px] items-center justify-between md:h-[88px]">
      <RouterLink to="/" aria-label="Semua Kawan — Beranda">
        <BrandLogo />
      </RouterLink>

      <NavBar class="hidden lg:flex" />

      <div class="flex items-center gap-3">
        <RouterLink to="/kontak" class="btn btn-primary hidden lg:inline-flex">
          Tanya dulu, yuk <i class="fa-solid fa-arrow-right text-[13px]"></i>
        </RouterLink>

        <button
          type="button"
          class="flex items-center gap-2 lg:hidden"
          :aria-expanded="isOpen"
          aria-controls="menu-mobile"
          @click="isOpen = true"
        >
          <span class="text-[13px] leading-4 text-ink">Menu</span>
          <i class="fa-solid fa-bars text-[24px] leading-none text-ink" aria-hidden="true"></i>
        </button>
      </div>
    </div>

    <div class="border-t border-transparent lg:hidden">
      <div class="container-kawan flex h-[25px] items-start gap-2 pb-3">
        <span class="mt-[3px] h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true"></span>
        <span class="text-[11px] font-semibold leading-[13px] text-brand">
          {{ route.meta.title ?? 'Beranda' }}
        </span>
        <span class="text-[10px] leading-[12px] text-muted">/ Konsep website</span>
      </div>
    </div>

    <MobileMenu v-model:open="isOpen" />
  </header>
</template>
