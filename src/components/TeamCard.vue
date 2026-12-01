<script setup>
defineProps({
  member: { type: Object, required: true },
})
</script>

<template>
  <article class="overflow-hidden rounded-2xl bg-white">
    <img
      :src="member.photo"
      :alt="`Foto ${member.name} — ${member.role}`"
      class="aspect-[408/278] w-full object-cover md:aspect-auto md:h-[278px]"
      loading="lazy"
    />

    <div class="flex flex-col gap-2 p-[22px]">
      <p class="text-[11px] font-semibold leading-[13px] text-brand">{{ member.role }}</p>
      <h3 class="text-[24px] font-semibold leading-7 text-ink">{{ member.name }}</h3>
      <p class="text-[13px] leading-[21px] text-muted">{{ member.description }}</p>
      <p class="text-[10px] leading-[17px] text-muted">{{ member.note }}</p>
    </div>
  </article>
</template>
