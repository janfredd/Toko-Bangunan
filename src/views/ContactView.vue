<script setup>
import ContactForm from '../components/ContactForm.vue'
import MapPlaceholder from '../components/MapPlaceholder.vue'
import PageIntro from '../components/PageIntro.vue'
import { contactChannels, store } from '../data/content'
</script>

<template>
  <div>
    <PageIntro
      eyebrow="Kontak Kami"
      title="Ada yang mau ditanyakan? Sini, cerita dulu."
      description="Mau cek bahan, bahas pengiriman, atau mulai merencanakan renovasi? Pilih cara ngobrol yang paling nyaman."
    />

    <section class="container-kawan pb-11 md:pb-16">
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="flex flex-col gap-6">
          <div class="flex flex-col items-start gap-5 rounded-2xl bg-brand-soft p-6 md:p-8">
            <i class="fa-brands fa-whatsapp text-[32px] text-brand" aria-hidden="true"></i>
            <p class="eyebrow">Mau ngobrol lebih praktis?</p>
            <h2
              class="w-full text-[28px] font-semibold leading-[34px] text-ink md:text-[34px] md:leading-[40px]"
            >
              Tanya lewat WhatsApp.
            </h2>
            <p class="copy-md w-full">
              Kirim daftar bahan atau foto kebutuhanmu. Kita mulai dari situ, ya.
            </p>
            <a
              :href="store.whatsappHref"
              target="_blank"
              rel="noopener"
              class="btn btn-primary"
            >
              Chat WhatsApp <i class="fa-solid fa-arrow-right text-[13px]"></i>
            </a>
            <p class="text-[12px] leading-5 text-muted">
              {{ store.whatsapp }} · Senin – Sabtu, 08.00 – 16.30.
            </p>
          </div>

          <div class="card-surface flex flex-col gap-5 p-6 md:p-8">
            <div
              v-for="channel in contactChannels"
              :key="channel.label"
              class="flex items-start gap-[14px]"
            >
              <i :class="[channel.icon, 'mt-1 text-[19px] text-brand']" aria-hidden="true"></i>
              <div class="flex flex-col gap-[6px]">
                <p class="text-[12px] font-semibold leading-[15px] text-brand">
                  {{ channel.label }}
                </p>
                <a
                  v-if="channel.href"
                  :href="channel.href"
                  class="break-all text-[14px] leading-[23px] text-ink hover:text-brand"
                >
                  {{ channel.value }}
                </a>
                <p v-else class="text-[14px] leading-[23px] text-ink">{{ channel.value }}</p>
                <p class="text-[11px] leading-[18px] text-muted">{{ channel.note }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="card-surface flex flex-col gap-5 p-7">
          <div class="flex flex-col gap-1">
            <h2 class="text-[25px] font-semibold leading-[29px] text-ink">Tulis ceritamu di sini</h2>
            <p class="text-[13px] leading-[21px] text-muted">
              Ada kebutuhan bahan atau rencana renovasi? Ceritakan saja dulu.
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>

    <section class="container-kawan pb-11 md:pb-16">
      <div class="flex flex-col gap-[10px]">
        <p class="eyebrow">Rencanakan kunjungan</p>
        <h2 class="text-[28px] font-semibold leading-[34px] text-ink md:text-[36px] md:leading-[42px]">
          Nanti, mampir ke toko, ya.
        </h2>
        <p class="copy-sm">Senin sampai Sabtu, pukul 08.00 – 16.30. Minggu tutup.</p>
      </div>

      <div class="mt-6">
        <MapPlaceholder />
      </div>
    </section>
  </div>
</template>
