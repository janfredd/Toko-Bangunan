<script setup>
import { navigation } from '../data/navigation'
import { store } from '../data/content'
import BrandLogo from './BrandLogo.vue'
</script>

<template>
  <footer class="bg-footer pb-[100px] pt-[42px] text-footer-muted">
    <div class="container-kawan">
      <div class="grid gap-7 md:grid-cols-[250px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[430px_minmax(0,1fr)]">
        <div class="flex flex-col gap-[14px]">
          <BrandLogo tone="light" />
          <p class="max-w-[430px] text-[13px] leading-[21px] text-footer-muted">
            {{ store.tagline }}
          </p>
        </div>

        <div class="grid grid-cols-2 gap-6 md:gap-10">
          <div class="flex flex-col gap-[10px]">
            <p class="text-[13px] leading-4 text-white">Kenali kami</p>
            <RouterLink
              v-for="item in navigation"
              :key="item.to"
              :to="item.to"
              class="text-[12px] leading-[15px] text-footer-muted transition-colors hover:text-white"
            >
              {{ item.name }}
            </RouterLink>
          </div>

          <div class="flex flex-col gap-[10px]">
            <p class="text-[13px] leading-4 text-white">Mari ngobrol</p>
            <a
              :href="store.whatsappHref"
              target="_blank"
              rel="noopener"
              class="text-[12px] leading-5 text-footer-muted transition-colors hover:text-white"
            >
              WhatsApp: {{ store.whatsapp }}
            </a>
            <a
              :href="`mailto:${store.email}`"
              class="break-all text-[12px] leading-5 text-footer-muted transition-colors hover:text-white"
            >
              {{ store.email }}
            </a>
            <p class="text-[11px] leading-[18px] text-footer-muted">
              Kontak &amp; lokasi contoh, belum aktif.
            </p>
          </div>
        </div>
      </div>

      <div class="mt-8 h-px w-full bg-white/15"></div>

      <div class="mt-8 flex flex-col gap-[10px] text-[10px] leading-[17px] text-footer-muted md:flex-row md:justify-between">
        <p>© Semua Kawan · Konsep company profile</p>
        <p>Foto, tim &amp; cerita pelanggan adalah ilustrasi.</p>
      </div>
    </div>
  </footer>
</template>
