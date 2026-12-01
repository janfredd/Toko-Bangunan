<script setup>
import CalloutCard from '../components/CalloutCard.vue'
import PageIntro from '../components/PageIntro.vue'
import TeamCard from '../components/TeamCard.vue'
import { images, team, values } from '../data/content'
</script>

<template>
  <div>
    <PageIntro
      eyebrow="Tentang Semua Kawan"
      title="Toko bangunan, dengan rasa bertetangga."
      description="Kami percaya urusan membangun jadi lebih ringan saat ada kawan untuk diajak bertanya."
    />

    <section class="container-kawan pb-11 md:pb-16">
      <div class="flex flex-col gap-7 md:gap-8 lg:flex-row lg:items-center lg:gap-14">
        <img
          :src="images.storyPhoto"
          alt="Percakapan antara pelanggan dan tim toko"
          class="aspect-[580/400] w-full rounded-3xl object-cover lg:w-[580px] lg:shrink-0"
          loading="lazy"
        />

        <div class="flex flex-col gap-[22px] lg:max-w-[628px]">
          <p class="eyebrow">Cerita di balik nama</p>
          <h2
            class="text-[30px] font-semibold leading-[35px] text-ink md:text-[36px] md:leading-[42px]"
          >
            Datang sebagai pembeli, pulang sebagai kawan.
          </h2>
          <p class="copy-md">
            Semua Kawan berangkat dari gagasan sederhana: toko bangunan seharusnya terasa dekat.
            Tempat bertanya soal bahan, membandingkan pilihan, dan merencanakan belanja tanpa
            sungkan.
          </p>
          <p class="copy-md">
            Kami ingin menemani kebutuhan rumah sehari-hari, dari memperbaiki sudut kecil sampai
            menyiapkan renovasi. Bukan sekadar menawarkan barang, tapi membantu kamu memahami apa
            yang dibutuhkan.
          </p>
          <p class="text-[11px] leading-[18px] text-muted">
            Narasi konsep merek · Bukan catatan sejarah toko.
          </p>
        </div>
      </div>
    </section>

    <section class="bg-sand">
      <div class="container-kawan py-14">
        <p class="eyebrow">Yang kami pegang</p>

        <div class="mt-7 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div class="flex flex-col gap-5 rounded-2xl bg-footer p-6 md:p-8">
            <p class="text-[12px] leading-[15px] text-gold">{{ values.vision.label }}</p>
            <h2
              class="text-[27px] font-semibold leading-[32px] text-white md:text-[32px] md:leading-[38px]"
            >
              {{ values.vision.heading }}
            </h2>
            <p class="text-[14px] leading-[23px] text-footer-muted">{{ values.vision.copy }}</p>
          </div>

          <div class="flex flex-col gap-[22px] rounded-2xl bg-white p-6 md:p-8">
            <p class="eyebrow">Misi</p>
            <ul class="flex flex-col gap-[18px]">
              <li
                v-for="(mission, index) in values.mission"
                :key="mission"
                class="flex items-start gap-4"
              >
                <span class="shrink-0 text-[13px] leading-4 text-brand">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="text-[14px] leading-[23px] text-ink">{{ mission }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="container-kawan py-11 md:py-16">
      <div class="flex flex-col gap-3">
        <p class="eyebrow">Wajah di balik sapaan</p>
        <h2 class="display-section">Kenalan dengan kawan di toko.</h2>
        <p class="text-[13px] leading-[21px] text-muted">
          Nama, peran, dan foto berikut adalah contoh profil tim untuk konsep website.
        </p>
      </div>

      <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <TeamCard v-for="member in team" :key="member.name" :member="member" />
      </div>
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
