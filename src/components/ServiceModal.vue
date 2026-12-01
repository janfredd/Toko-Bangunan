<script setup>
import { store } from '../data/content'
import AppModal from './AppModal.vue'

defineProps({
  service: { type: Object, default: null },
})

const emit = defineEmits(['close'])
</script>

<template>
  <AppModal :open="!!service" :label="service?.title ?? 'Detail layanan'" @close="emit('close')">
    <div v-if="service" class="flex flex-col gap-[22px]">
      <div class="flex items-center justify-between">
        <span class="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-brand-soft">
          <i :class="[service.icon, 'text-[26px] text-brand']"></i>
        </span>
        <button
          type="button"
          class="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-white"
          aria-label="Tutup detail layanan"
          @click="emit('close')"
        >
          <i class="fa-solid fa-xmark text-[16px]"></i>
        </button>
      </div>

      <div class="flex flex-col gap-3">
        <p class="eyebrow">Layanan Semua Kawan</p>
        <h2 class="text-[26px] font-semibold leading-[32px] text-ink sm:text-[32px] sm:leading-[38px]">
          {{ service.title }}
        </h2>
        <p class="copy-md">{{ service.detail.copy }}</p>
      </div>

      <ul class="flex flex-col gap-3 rounded-lg bg-sand p-5">
        <li
          v-for="item in service.detail.checklist"
          :key="item"
          class="flex items-start gap-[10px]"
        >
          <i class="fa-solid fa-check mt-[5px] text-[13px] text-brand" aria-hidden="true"></i>
          <span class="text-[13px] leading-[21px] text-ink">{{ item }}</span>
        </li>
      </ul>

      <p class="text-[12px] leading-5 text-muted">{{ service.detail.note }}</p>

      <a
        :href="store.whatsappHref"
        target="_blank"
        rel="noopener"
        class="btn btn-primary self-start"
      >
        Tanya via WhatsApp <i class="fa-brands fa-whatsapp text-[15px]"></i>
      </a>
    </div>
  </AppModal>
</template>
