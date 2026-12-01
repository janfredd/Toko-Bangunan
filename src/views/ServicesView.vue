<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageIntro from '../components/PageIntro.vue'
import ServiceCard from '../components/ServiceCard.vue'
import ServiceModal from '../components/ServiceModal.vue'
import { images, orderSteps, services } from '../data/content'

const route = useRoute()
const router = useRouter()
const selected = ref(null)

watch(
  () => route.query.layanan,
  (id) => {
    selected.value = services.find((service) => service.id === id) ?? null
  },
  { immediate: true },
)

function openService(service) {
  router.push({ path: '/layanan', query: { layanan: service.id } })
}

function closeService() {
  selected.value = null
  if (route.query.layanan) {
    router.replace({ path: '/layanan' })
  }
}
</script>

<template>
  <div>
    <PageIntro
      eyebrow="Layanan Kami"
      title="Dari pilih bahan sampai tiba di tujuan."
      description="Setiap proyek punya cerita sendiri. Pilih bantuan yang kamu butuhkan, lalu kita bicarakan langkah berikutnya."
    />

    <section class="container-kawan pb-11 md:pb-16">
      <div class="grid gap-5 md:grid-cols-2">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
          @select="openService"
        />
      </div>

      <p class="mt-5 flex items-start gap-[10px] text-[12px] leading-5 text-muted">
        <i class="fa-solid fa-circle-info mt-[3px] text-[14px] text-brand" aria-hidden="true"></i>
        Klik salah satu layanan untuk melihat detail langkahnya.
      </p>
    </section>

    <section class="bg-sand">
      <div class="container-kawan py-14">
        <p class="eyebrow">Nggak perlu ribet</p>
        <h2 class="display-section mt-3">Tiga langkah, mulai lebih siap.</h2>

        <div class="mt-8 grid gap-7 md:grid-cols-3">
          <div v-for="step in orderSteps" :key="step.number" class="flex flex-col gap-4">
            <p class="text-[32px] leading-[39px] text-brand">{{ step.number }}</p>
            <div class="h-px w-full bg-line"></div>
            <h3 class="text-[21px] font-semibold leading-[25px] text-ink">{{ step.title }}</h3>
            <p class="copy-sm">{{ step.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="container-kawan py-11 md:py-16">
      <div class="flex flex-col gap-7 md:gap-8 lg:flex-row lg:items-center lg:gap-10">
        <img
          :src="images.isometricTools"
          alt="Ilustrasi peralatan renovasi"
          class="aspect-[400/300] w-full rounded-2xl object-cover md:aspect-[704/300] lg:w-[400px] lg:shrink-0 lg:aspect-[400/300]"
          loading="lazy"
        />

        <div class="flex flex-col gap-5">
          <p class="eyebrow">Masih bingung mulai dari mana?</p>
          <h2 class="display-section">Bawa idenya. Kita urai kebutuhannya.</h2>
          <p class="copy-md max-w-[824px]">
            Konsultasi awal membantu memahami pilihan material. Untuk urusan struktur dan pekerjaan
            teknis, tetap libatkan tenaga ahli yang sesuai.
          </p>
          <RouterLink to="/kontak" class="btn btn-primary self-start">
            Tanya kebutuhan proyekmu <i class="fa-solid fa-arrow-right text-[13px]"></i>
          </RouterLink>
          <p class="text-[11px] leading-[18px] text-muted">
            Layanan, stok, dan biaya perlu dikonfirmasi ke toko.
          </p>
        </div>
      </div>
    </section>

    <ServiceModal :service="selected" @close="closeService" />
  </div>
</template>
