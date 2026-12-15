<template>
  <SidebarSections :sections="sections" :active-key="activeItem" dividers @select="activeItem = $event.label" />
</template>

<script setup>
// Payments main menu: level-2 items without icons, grouped under icon headers (Figma 6461:3030)
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import SidebarSections from './SidebarSections.vue'
import { activeItems } from '../../composables/useSidebarActiveItem.js'

import homeIcon from '../../assets/icons/sidebar-v4/section-home.svg'
import puzzleIcon from '../../assets/icons/sidebar-v4/section-puzzle.svg'
import hubIcon from '../../assets/icons/sidebar-v4/section-hub.svg'

const activeItem = activeItems.payments

// Opening Reports or Analytics directly (URL, AI panel "Add to analytics")
// highlights the parent so its submenu shows
const route = useRoute()
watch(() => route.path, (path) => {
  if (/^\/(reports|analytics)(\/|$)/.test(path)) activeItem.value = 'Reports'
}, { immediate: true })

const invoicingSubmenu = [
  { label: 'All Invoices' },
  { label: 'Repeating', showBeta: true },
  { label: 'Products' },
]

const recurringBillingSubmenu = [
  { label: 'Plans' },
  { label: 'Subscription' },
]

// Figma Analytics-with-AI: 114:15953
const reportsSubmenu = [
  { label: 'Reports', url: '/reports' },
  { label: 'Analytics', url: '/analytics', showBeta: true },
]

const payoutsSubmenu = [
  { label: 'Payouts' },
  { label: 'Wallet Balances' },
]

const sections = [
  {
    header: 'General',
    icon: homeIcon,
    items: [
      { label: 'Overview', url: '/' },
      { label: 'Transactions' },
      { label: 'Reports', submenuItems: reportsSubmenu },
      { label: 'Payouts & Balances', submenuItems: payoutsSubmenu },
      { label: 'Customer' },
      { label: 'Products' },
    ],
  },
  {
    header: 'No-code tools',
    icon: puzzleIcon,
    items: [
      { label: 'Payment Links' },
      { label: 'Invoicing', submenuItems: invoicingSubmenu },
      { label: 'Recurring Billing', submenuItems: recurringBillingSubmenu },
      { label: 'Static QRs' },
    ],
  },
  {
    header: 'Others',
    icon: hubIcon,
    items: [
      { label: 'Developers' },
      { label: 'Integrations' },
      { label: 'Payment Methods' },
    ],
  },
]
</script>
