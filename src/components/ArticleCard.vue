<script setup>
defineProps({
  article: { type: Object, required: true },
})
</script>

<template>
  <a
    :href="article.url"
    target="_blank"
    rel="noopener"
    class="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(53,42,35,0.08)]"
  >
    <img
      :src="article.image"
      :alt="article.title"
      class="aspect-[350/212] w-full object-cover lg:aspect-[620/212]"
      loading="lazy"
    />

    <div class="flex flex-1 flex-col gap-[14px] p-6">
      <p class="eyebrow">{{ article.category }}</p>
      <h3 class="text-[23px] font-semibold leading-[27px] text-ink">{{ article.title }}</h3>
      <p class="copy-sm flex-1">{{ article.excerpt }}</p>

      <div class="flex items-center justify-between gap-4">
        <span class="text-[11px] leading-[13px] text-muted">{{ article.readingTime }}</span>
        <i class="fa-solid fa-arrow-right text-[16px] text-brand" aria-hidden="true"></i>
      </div>
    </div>
  </a>
</template>
