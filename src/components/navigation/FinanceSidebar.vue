<template>
  <SidebarSections :sections="sections" :active-key="activeItem" dividers @select="handleItemClick" />
</template>

<script setup>
// Finance main menu: level-2 items without icons, grouped under icon headers (Figma 6462:10125)
import { computed } from 'vue'
import SidebarSections from './SidebarSections.vue'
import { activeItems } from '../../composables/useSidebarActiveItem.js'
import { claimsRole } from '../../composables/useClaimsRole.js'

import dollarPaperIcon from '../../assets/icons/sidebar-v4/section-dollar-paper.svg'
import sendMoneyIcon from '../../assets/icons/sidebar-v4/section-send-money.svg'
import bankCardIcon from '../../assets/icons/sidebar-v4/section-bank-card.svg'
import billIcon from '../../assets/icons/sidebar-v4/section-bill.svg'
import hubIcon from '../../assets/icons/sidebar-v4/section-hub.svg'

const activeItem = activeItems.finance

function handleItemClick(item) {
  // Navigation is handled by SidebarMenuItem (via :url / auto-slug); just track active state.
  activeItem.value = item.id || item.label
}

const sections = computed(() => [
  {
    // Finance home (Figma 6429:16657)
    items: [{ label: 'Overview', url: '/finance/overview' }],
  },
  {
    header: 'Bill Pay',
    icon: dollarPaperIcon,
    items: [
      { label: 'Bills', url: '/bills' },
      { label: 'Vendors', url: '/vendors' },
    ],
  },
  {
    header: 'Send Money',
    icon: sendMoneyIcon,
    items: [
      { label: 'Send Payments' },
      { label: 'Beneficiaries' },
      { label: 'Transfer History' },
    ],
  },
  {
    header: 'Spends',
    icon: bankCardIcon,
    items: [
      { label: 'Cards', url: '/cards' },
      { label: 'Transactions', url: '/cards/transactions' },
      { label: 'Balance', url: '/cards/balance' },
      { label: 'Cashback' },
    ],
  },
  // Admin/Owner: "New" on the section + Reimbursement; Employee: Claims only, "New" on the item
  {
    header: 'Claims',
    icon: billIcon,
    headerNew: claimsRole.value === 'admin',
    items: claimsRole.value === 'admin'
      ? [
          { label: 'Claims', url: '/claims' },
          { label: 'Reimbursement', id: 'Reimbursements', url: '/claims/reimbursements' },
        ]
      : [
          { label: 'Claims', url: '/claims', showNewChip: true },
        ],
  },
  {
    header: 'Others',
    icon: hubIcon,
    items: [
      // Bill Pay settings, opens as its own page
      { label: 'Settings', id: 'bill-pay-settings', url: '/settings', showArrow: true },
      { label: 'Team' },
    ],
  },
])
</script>
