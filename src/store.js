import { reactive } from 'vue'

export const store = reactive({
  user: null,
  toasts: [],
})

export function pushToast(type, message) {
  const id = Date.now() + Math.random()
  store.toasts.push({ id, type, message })
  setTimeout(() => {
    const idx = store.toasts.findIndex(t => t.id === id)
    if (idx !== -1) store.toasts.splice(idx, 1)
  }, 4000)
}
