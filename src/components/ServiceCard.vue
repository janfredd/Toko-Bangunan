<script setup>
defineProps({
  service: { type: Object, required: true },
})

defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    class="group flex h-full min-h-[250px] flex-col gap-[18px] rounded-2xl border border-line bg-white p-[22px] text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_12px_28px_rgba(53,42,35,0.08)] md:min-h-[280px] lg:p-7"
    @click="$emit('select', service)"
  >
    <span
      class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft"
      aria-hidden="true"
    >
      <i :class="[service.icon, 'text-[22px] text-brand']"></i>
    </span>

    <span class="display-card">{{ service.title }}</span>
    <span class="copy-sm flex-1">{{ service.summary }}</span>

    <span class="mt-auto flex items-center justify-between pt-1">
      <span class="text-[12px] leading-[15px] text-brand">{{ service.action }}</span>
      <i
        class="fa-solid fa-arrow-right text-[15px] text-brand transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      ></i>
    </span>
  </button>
</template>
