import { reactive } from "vue";

// Exposes $session (current user) and $loading (full page spinner) to every component.
export default defineNuxtPlugin(() => {
  const loading = reactive({
    active: false,
    start() {
      loading.active = true;
    },
    finish() {
      loading.active = false;
    }
  });

  return { provide: { session: reactive({ user: null }), loading } };
});
