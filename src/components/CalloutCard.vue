<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  ctaLabel: { type: String, required: true },
  ctaTo: { type: String, default: '/kontak' },
})
</script>

<template>
  <div
    class="flex flex-col gap-6 rounded-2xl bg-brand-soft p-[26px] md:flex-row md:items-center md:justify-between md:p-9"
  >
    <div class="flex w-full flex-col gap-[10px] md:max-w-[954px]">
      <h2 class="text-[27px] font-semibold leading-[32px] text-ink md:text-[31px] md:leading-[37px]">
        {{ title }}
      </h2>
      <p class="copy-sm">{{ description }}</p>
    </div>

    <RouterLink :to="ctaTo" class="btn btn-primary shrink-0 self-start md:self-auto">
      {{ ctaLabel }} <i class="fa-solid fa-arrow-right text-[13px]"></i>
    </RouterLink>
  </div>
</template>
