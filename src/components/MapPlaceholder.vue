<template>
  <div class="relative h-[280px] overflow-hidden rounded-2xl bg-sand md:h-[340px]">
    <!-- Blok bangunan -->
    <div class="absolute left-[9%] top-[16%] h-16 w-28 rounded-xl bg-monogram/70 md:h-20 md:w-[180px]"></div>
    <div class="absolute right-[12%] top-[30%] h-16 w-32 rounded-xl bg-monogram/70 md:h-[86px] md:w-[230px]"></div>
    <div class="absolute bottom-[14%] left-[22%] h-12 w-24 rounded-xl bg-monogram/50 md:h-16 md:w-40"></div>

    <!-- Jalan -->
    <div class="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-cream/80"></div>
    <div class="absolute inset-y-0 left-1/3 w-6 bg-cream/80"></div>

    <!-- Label peta -->
    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div
        class="flex w-full max-w-[380px] flex-col items-center gap-3 rounded-2xl bg-cream p-6 text-center"
      >
        <i class="fa-solid fa-map-location-dot text-[28px] text-brand" aria-hidden="true"></i>
        <p class="text-[20px] font-semibold leading-6 text-ink">Google Maps · Placeholder</p>
        <p class="text-[12px] leading-5 text-muted">
          Ilustrasi peta, bukan lokasi nyata. Alamat &amp; peta aktif akan ditambahkan.
        </p>
      </div>
    </div>
  </div>
</template>
