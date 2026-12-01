<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const submitted = ref(false)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Nama minimal 2 karakter.'
  errors.email = emailPattern.test(form.email.trim()) ? '' : 'Format email belum benar.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.'

  return !errors.name && !errors.email && !errors.message
}

function onSubmit() {
  submitted.value = false
  if (!validate()) return

  // Simulasi pengiriman: belum terhubung ke backend.
  submitted.value = true
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<template>
  <form class="flex flex-col gap-5" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-3">
      <div class="flex flex-col gap-[8px]">
        <label for="contact-name" class="text-[13px] leading-4 text-ink">Nama</label>
        <input
          id="contact-name"
          v-model="form.name"
          type="text"
          autocomplete="name"
          placeholder="Nama panggilanmu"
          class="field"
          :class="errors.name && 'border-red-400 focus:border-red-400 focus:ring-red-100'"
          :aria-invalid="!!errors.name"
          aria-describedby="contact-name-error"
        />
        <p v-if="errors.name" id="contact-name-error" class="text-[11px] leading-4 text-red-600">
          {{ errors.name }}
        </p>
      </div>

      <div class="flex flex-col gap-[8px]">
        <label for="contact-email" class="text-[13px] leading-4 text-ink">Email</label>
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          placeholder="nama@contoh.com"
          class="field"
          :class="errors.email && 'border-red-400 focus:border-red-400 focus:ring-red-100'"
          :aria-invalid="!!errors.email"
          aria-describedby="contact-email-error"
        />
        <p v-if="errors.email" id="contact-email-error" class="text-[11px] leading-4 text-red-600">
          {{ errors.email }}
        </p>
      </div>

      <div class="flex flex-col gap-[8px]">
        <label for="contact-message" class="text-[13px] leading-4 text-ink">Pesan</label>
        <textarea
          id="contact-message"
          v-model="form.message"
          rows="4"
          placeholder="Saya berencana renovasi..."
          class="field min-h-[112px] resize-y"
          :class="errors.message && 'border-red-400 focus:border-red-400 focus:ring-red-100'"
          :aria-invalid="!!errors.message"
          aria-describedby="contact-message-error"
        ></textarea>
        <p v-if="errors.message" id="contact-message-error" class="text-[11px] leading-4 text-red-600">
          {{ errors.message }}
        </p>
      </div>
    </div>

    <button type="submit" class="btn btn-primary self-start">
      Kirim <i class="fa-solid fa-paper-plane text-[13px]"></i>
    </button>

    <p
      v-if="submitted"
      class="flex items-start gap-2 rounded-lg bg-sand px-4 py-3 text-[12px] leading-5 text-ink"
      role="status"
    >
      <i class="fa-solid fa-circle-check mt-[3px] text-brand" aria-hidden="true"></i>
      Terima kasih! Pesanmu sudah tercatat pada demo ini dan akan dibalas pada hari kerja.
    </p>

    <p class="text-[10px] leading-[17px] text-muted">
      Form contoh · Belum mengirim atau menyimpan data.
    </p>
  </form>
</template>
