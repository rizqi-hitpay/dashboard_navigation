<template>
  <!-- The dashboard stays mounted underneath full-page routes (Upload bills, /motion…), so a
       full page can rise in over it and drop away on close — the same motion as Create card. -->
  <DashboardLayout />

  <!-- Animate only in-app navigation: a full-page URL opened directly shows without the rise -->
  <Transition name="full-page" :css="animate">
    <div v-if="route.meta.fullPage" class="full-page-layer fixed inset-0 z-[60] overflow-y-auto bg-white">
      <router-view />
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DashboardLayout from './components/layout/DashboardLayout.vue'

const route = useRoute()

// Off for the initial navigation (rendered by the time this macrotask runs), on after
const animate = ref(false)
useRouter().isReady().then(() => setTimeout(() => { animate.value = true }, 0))
</script>

<style scoped>
/* Full-page enter / leave — same recipe as Create card (CardsPage .full-page) */
.full-page-enter-active {
  transition: opacity 400ms cubic-bezier(0.32, 0.72, 0, 1), transform 400ms cubic-bezier(0.32, 0.72, 0, 1);
  will-change: opacity, transform;
}
.full-page-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
  will-change: opacity, transform;
}
.full-page-enter-from { opacity: 0; transform: translateY(24px); }
.full-page-leave-to   { opacity: 0; transform: translateY(12px); }

@media (prefers-reduced-motion: reduce) {
  .full-page-enter-active, .full-page-leave-active { transition: opacity 120ms ease; }
  .full-page-enter-from, .full-page-leave-to { transform: none; }
}
</style>
