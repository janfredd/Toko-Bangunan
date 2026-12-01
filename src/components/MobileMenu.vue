<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { navigation } from '../data/navigation'
import BrandLogo from './BrandLogo.vue'

const open = defineModel('open', { type: Boolean, default: false })

function close() {
  open.value = false
}

watch(open, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-50 lg:hidden">
        <button
          type="button"
          class="absolute inset-0 h-full w-full cursor-default bg-overlay/65"
          aria-label="Tutup menu"
          @click="close"
        ></button>

        <div class="absolute inset-x-0 top-0 bg-cream shadow-xl">
          <div class="container-kawan flex h-[78px] items-center justify-between">
            <RouterLink to="/" @click="close">
              <BrandLogo />
            </RouterLink>
            <button
              type="button"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-line"
              aria-label="Tutup menu"
              @click="close"
            >
              <i class="fa-solid fa-xmark text-lg text-ink"></i>
            </button>
          </div>

          <nav class="container-kawan flex flex-col pb-8" aria-label="Navigasi mobile">
            <RouterLink
              v-for="item in navigation"
              :key="item.to"
              v-slot="{ href, navigate, isActive, isExactActive }"
              :to="item.to"
              custom
            >
              <a
                :href="href"
                class="flex items-center justify-between border-b border-line py-4 text-[17px]"
                :class="
                  isExactActive || (item.to !== '/' && isActive)
                    ? 'font-semibold text-brand'
                    : 'text-ink'
                "
                @click="
                  (event) => {
                    close()
                    navigate(event)
                  }
                "
              >
                {{ item.name }}
                <i class="fa-solid fa-arrow-right text-xs opacity-50"></i>
              </a>
            </RouterLink>

            <RouterLink to="/kontak" class="btn btn-primary mt-6" @click="close">
              Tanya dulu, yuk <i class="fa-solid fa-arrow-right text-[13px]"></i>
            </RouterLink>
          </nav>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
