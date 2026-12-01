<script setup>
import { navigation } from '../data/navigation'
</script>

<template>
  <nav class="items-center gap-[27px]" aria-label="Navigasi utama">
    <RouterLink
      v-for="item in navigation"
      :key="item.to"
      v-slot="{ href, navigate, isActive, isExactActive }"
      :to="item.to"
      custom
    >
      <a
        :href="href"
        class="flex flex-col gap-2 py-[10px] text-[13px] leading-4 transition-colors"
        :class="
          isExactActive || (item.to !== '/' && isActive)
            ? 'font-semibold text-brand'
            : 'font-normal text-ink hover:text-brand'
        "
        :aria-current="isExactActive || (item.to !== '/' && isActive) ? 'page' : undefined"
        @click="navigate"
      >
        {{ item.name }}
        <span
          v-if="isExactActive || (item.to !== '/' && isActive)"
          class="h-0.5 w-[18px] bg-brand"
        ></span>
      </a>
    </RouterLink>
  </nav>
</template>
