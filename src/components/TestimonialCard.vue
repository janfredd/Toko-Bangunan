<script setup>
defineProps({
  testimonial: { type: Object, required: true },
})
</script>

<template>
  <article class="flex h-full flex-col gap-5 rounded-2xl bg-cream p-[26px] md:min-h-[285px]">
    <span class="h-[38px] text-[48px] leading-[38px] text-brand" aria-hidden="true">“</span>

    <p class="flex-1 text-[15px] leading-[25px] text-ink">{{ testimonial.quote }}</p>

    <div class="flex items-center gap-3">
      <span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-monogram text-[12px] font-semibold leading-[15px] text-ink"
        aria-hidden="true"
      >
        {{ testimonial.initials }}
      </span>
      <div class="flex flex-col gap-1">
        <p class="text-[13px] leading-4 text-ink">{{ testimonial.name }}</p>
        <p class="text-[11px] leading-[13px] text-muted">{{ testimonial.project }}</p>
      </div>
    </div>
  </article>
</template>
