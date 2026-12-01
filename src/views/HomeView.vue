<script setup>
import { useRouter } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import TestimonialCard from '../components/TestimonialCard.vue'
import { images, materialCategories, services, store, testimonials } from '../data/content'

const router = useRouter()
const homeServices = services.slice(0, 3)

function openService(service) {
  router.push({ path: '/layanan', query: { layanan: service.id } })
}
</script>

<template>
  <div>
    <section class="container-kawan pb-9 pt-9 md:pb-12 md:pt-[54px]">
      <div class="flex flex-col gap-7 md:gap-8 lg:flex-row lg:items-center lg:gap-[52px]">
        <div class="flex w-full flex-col gap-[22px] lg:max-w-[642px]">
          <p class="eyebrow">Kawan bangun, kawan beresin</p>
          <h1 class="display-hero">Rumah nyaman, dimulai dari kawan yang tepat.</h1>
          <p class="copy-lg max-w-[642px]">
            Cari bahan bangunan atau bingung mulai renovasi? Di Semua Kawan, kita cari kebutuhan dan
            solusi yang pas bareng-bareng.
          </p>

          <div class="flex flex-col items-start gap-3 sm:flex-row">
            <RouterLink to="/layanan" class="btn btn-primary">
              Lihat layanan kami <i class="fa-solid fa-arrow-right text-[13px]"></i>
            </RouterLink>
            <RouterLink to="/tentang" class="btn btn-outline">
              Kenalan dulu <i class="fa-solid fa-arrow-right text-[13px] text-brand"></i>
            </RouterLink>
          </div>

          <p class="flex items-center gap-2 text-[12px] leading-5 text-muted">
            <i class="fa-solid fa-handshake text-[19px] text-brand" aria-hidden="true"></i>
            Belanja secukupnya. Tanya sepuasnya.
          </p>
        </div>

        <div class="relative w-full lg:w-[570px] lg:shrink-0">
          <img
            :src="images.heroPhoto"
            alt="Suasana toko bangunan Semua Kawan"
            class="h-[300px] w-full rounded-3xl object-cover md:h-[380px] lg:h-[480px]"
          />
          <div
            class="absolute bottom-4 left-4 flex w-[280px] items-center gap-3 rounded-lg bg-cream p-4 md:w-[320px]"
          >
            <i class="fa-solid fa-store text-[24px] text-brand" aria-hidden="true"></i>
            <div class="flex flex-col gap-[3px]">
              <p class="text-[13px] leading-4 text-ink">Mampir, cerita, cari solusinya.</p>
              <p class="text-[10px] leading-[12px] text-muted">
                Ilustrasi suasana toko Semua Kawan
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="no-scrollbar mt-8 flex gap-5 overflow-x-auto border-y border-line py-[18px] md:gap-9">
        <span
          v-for="category in materialCategories"
          :key="category"
          class="whitespace-nowrap text-[11px] font-medium leading-[13px] text-muted md:text-[13px] md:leading-4"
        >
          {{ category }}
        </span>
      </div>
    </section>

    <section class="container-kawan pb-11 pt-8 md:pb-16">
      <SectionHeading eyebrow="Bukan cuma jual bahan" title="Ada kawan di setiap kebutuhan.">
        <RouterLink to="/layanan" class="btn btn-outline shrink-0 self-start whitespace-nowrap">
          Semua layanan <i class="fa-solid fa-arrow-right text-[13px] text-brand"></i>
        </RouterLink>
      </SectionHeading>

      <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          v-for="service in homeServices"
          :key="service.id"
          :service="service"
          @select="openService"
        />
      </div>
    </section>

    <section class="bg-sand">
      <div
        class="container-kawan flex flex-col items-center gap-6 py-9 md:flex-row md:gap-6 md:py-12 lg:gap-16"
      >
        <img
          :src="images.isometricTools"
          alt="Ilustrasi peralatan kerja bangunan"
          class="aspect-[400/290] w-full rounded-2xl object-cover md:aspect-auto md:h-[290px] md:w-[260px] md:shrink-0 lg:w-[400px]"
          loading="lazy"
        />

        <div class="flex flex-col gap-5">
          <p class="eyebrow">Mulai kecil, bangun pelan-pelan</p>
          <h2
            class="text-[30px] font-semibold leading-[35px] text-ink md:text-[37px] md:leading-[44px]"
          >
            Nggak harus langsung tahu semuanya.
          </h2>
          <p class="copy-md max-w-[800px]">
            Ganti keran, cat ulang kamar, atau mulai renovasi? Ceritakan kebutuhanmu. Kita bantu
            pahami pilihan bahan, tanpa bikin tambah bingung.
          </p>
          <RouterLink to="/tips" class="btn btn-outline self-start">
            Baca tips praktis <i class="fa-solid fa-arrow-right text-[13px] text-brand"></i>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="bg-white">
      <div class="container-kawan py-11 md:py-16">
        <div class="flex flex-col gap-3">
          <p class="eyebrow">Cerita sesama kawan</p>
          <h2 class="display-section">Belanja bahan, pulang lebih yakin.</h2>
          <p class="text-[12px] leading-5 text-muted">
            Cerita berikut adalah contoh untuk menggambarkan pengalaman belanja.
          </p>
        </div>

        <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <TestimonialCard
            v-for="testimonial in testimonials"
            :key="testimonial.name"
            :testimonial="testimonial"
          />
        </div>
      </div>
    </section>

    <section
      class="container-kawan flex flex-col gap-6 py-[42px] md:flex-row md:items-center md:justify-between"
    >
      <div class="flex w-full flex-col gap-[10px] md:w-auto">
        <h2
          class="text-[29px] font-semibold leading-[34px] text-ink md:text-[34px] md:leading-[40px]"
        >
          Yuk, mulai dari ngobrol dulu.
        </h2>
        <p class="copy-sm">Ada pertanyaan kecil? Tetap boleh tanya, kok.</p>
      </div>

      <a
        :href="store.whatsappHref"
        target="_blank"
        rel="noopener"
        class="btn btn-primary shrink-0 self-start md:self-auto"
      >
        Tanya via WhatsApp <i class="fa-brands fa-whatsapp text-[15px]"></i>
      </a>
    </section>
  </div>
</template>
