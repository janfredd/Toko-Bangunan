<script setup>
import { store } from '../data/content'
</script>

<template>
  <a
    :href="store.whatsappHref"
    target="_blank"
    rel="noopener"
    class="fixed bottom-6 right-4 z-40 flex h-14 w-14 items-center justify-center gap-[10px] rounded-full border-2 border-cream bg-brand text-white shadow-[0_6px_18px_rgba(53,42,35,0.25)] transition-colors hover:bg-brand-strong lg:right-6 lg:w-[141px]"
    aria-label="Chat WhatsApp"
  >
    <i class="fa-brands fa-whatsapp text-[24px]" aria-hidden="true"></i>
    <span class="hidden text-[13px] font-semibold leading-4 lg:inline">WhatsApp</span>
  </a>
</template>
