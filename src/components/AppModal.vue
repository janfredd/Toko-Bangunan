<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  label: { type: String, default: '' },
  panelClass: { type: String, default: '' },
})

const emit = defineEmits(['close'])
const panel = ref(null)

function onKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (isOpen) => {
    document.documentElement.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      panel.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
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
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end justify-center bg-overlay/65 sm:items-center sm:p-6"
        @click.self="emit('close')"
      >
        <div
          ref="panel"
          tabindex="-1"
          role="dialog"
          aria-modal="true"
          :aria-label="label"
          class="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl bg-cream p-6 shadow-[0_6px_18px_rgba(53,42,35,0.25)] sm:rounded-3xl sm:p-8"
          :class="panelClass"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
