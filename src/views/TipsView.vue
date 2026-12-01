<script setup>
import { computed, ref } from 'vue'
import ArticleCard from '../components/ArticleCard.vue'
import CalloutCard from '../components/CalloutCard.vue'
import PageIntro from '../components/PageIntro.vue'
import { articleCategories, articles } from '../data/content'

const activeCategory = ref('Semua tips')

const filteredArticles = computed(() => {
  if (activeCategory.value === 'Semua tips') return articles

  const key = activeCategory.value.toLowerCase().replace(/\s&\s/g, '-').replace(/\s/g, '-')
  return articles.filter((article) => article.filterKey === key)
})
</script>

<template>
  <div>
    <PageIntro
      eyebrow="Catatan dari toko"
      title="Bekal kecil untuk rencana besar di rumah."
      description="Panduan ringan seputar bahan dan renovasi, biar kamu lebih paham sebelum mulai belanja atau bongkar-bongkar."
    />

    <section class="container-kawan pb-11 md:pb-16">
      <div class="flex flex-wrap gap-[10px]" role="group" aria-label="Filter kategori artikel">
        <button
          v-for="category in articleCategories"
          :key="category"
          type="button"
          class="rounded-full border px-4 py-[10px] text-[12px] font-medium leading-[15px] transition-colors"
          :class="
            activeCategory === category
              ? 'border-brand bg-brand text-white'
              : 'border-line text-muted hover:bg-white'
          "
          :aria-pressed="activeCategory === category"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div v-if="filteredArticles.length" class="mt-7 grid gap-6 md:grid-cols-2">
        <ArticleCard
          v-for="article in filteredArticles"
          :key="article.title"
          :article="article"
        />
      </div>

      <p
        v-else
        class="mt-7 rounded-2xl border border-dashed border-line bg-white/60 px-6 py-12 text-center text-[14px] leading-[23px] text-muted"
      >
        Belum ada artikel pada kategori ini, ya.
      </p>

      <p class="mt-6 text-[11px] leading-[18px] text-muted">
        Semua artikel adalah contoh editorial. Untuk pekerjaan berisiko atau struktur bangunan,
        konsultasikan dengan tenaga ahli.
      </p>
    </section>

    <section class="container-kawan pb-11 md:pb-16">
      <CalloutCard
        title="Rencananya sudah ada. Bahannya belum?"
        description="Bawa catatanmu, kita cari pilihan yang pas bareng."
        cta-label="Ngobrol dengan kami"
      />
    </section>
  </div>
</template>
