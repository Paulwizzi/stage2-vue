<template>
  <div class="toast-container" aria-live="polite">
    <div v-for="t in toasts" :key="t.id" :class="['toast', t.type]">{{ t.message }}</div>
  </div>
</template>

<script>
import { store } from '../store'
export default {
  data(){ return { store } },
  computed: { toasts(){ return store.toasts } }
}
</script>
