<script setup>
defineProps({
  tone: { type: String, default: 'dark' },
})
</script>

<template>
  <span class="flex items-center gap-[10px]">
    <span class="flex h-[42px] w-[38px] items-center justify-center rounded-[7px] bg-brand">
      <i class="fa-solid fa-trowel-bricks text-[19px] text-white"></i>
    </span>
    <span class="flex flex-col gap-[2px]">
      <span
        class="text-[9px] font-semibold uppercase leading-[11px] tracking-[0.08em]"
        :class="tone === 'light' ? 'text-footer-muted' : 'text-muted'"
      >
        Toko Bangunan
      </span>
      <span
        class="text-[21px] font-bold leading-[25px]"
        :class="tone === 'light' ? 'text-white' : 'text-ink'"
      >
        semua kawan.
      </span>
    </span>
  </span>
</template>
