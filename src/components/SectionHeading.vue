<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
})
</script>

<template>
  <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div class="flex flex-col gap-3">
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2 class="display-section max-w-[1068px]">{{ title }}</h2>
    </div>
    <slot />
  </div>
</template>
