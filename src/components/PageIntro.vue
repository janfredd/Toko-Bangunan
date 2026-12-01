<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <section class="container-kawan pb-8 pt-9 md:pb-11 md:pt-[54px]">
    <div class="flex flex-col gap-[18px]">
      <p class="eyebrow">{{ eyebrow }}</p>
      <div class="flex max-w-[850px] flex-col gap-[18px]">
        <h1 class="display-page">{{ title }}</h1>
        <p v-if="description" class="max-w-[850px] text-[15px] leading-[25px] text-muted md:text-[16px] md:leading-[26px]">
          {{ description }}
        </p>
      </div>
    </div>
    <slot />
  </section>
</template>
