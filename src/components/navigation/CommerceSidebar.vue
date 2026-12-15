<template>
  <SidebarSections :sections="sections" :active-key="activeItem" dividers @select="activeItem = $event.label" />
</template>

<script setup>
// Commerce main menu: level-2 items without icons, grouped under icon headers (Figma 6461:9224)
import SidebarSections from './SidebarSections.vue'
import { activeItems } from '../../composables/useSidebarActiveItem.js'

import homeIcon from '../../assets/icons/sidebar-v4/section-home.svg'
import tagsIcon from '../../assets/icons/sidebar-v4/section-tags.svg'
import counterIcon from '../../assets/icons/sidebar-v4/section-counter.svg'
import storeIcon from '../../assets/icons/sidebar-v4/section-store.svg'
import hubIcon from '../../assets/icons/sidebar-v4/section-hub.svg'

const activeItem = activeItems.commerce

const sections = [
  {
    header: 'General',
    icon: homeIcon,
    items: [
      { label: 'Web POS', url: '/web-pos' },
      { label: 'Orders' },
      { label: 'Reports' },
      { label: 'Customer' },
      { label: 'Products' },
    ],
  },
  {
    header: 'Marketing',
    icon: tagsIcon,
    items: [
      { label: 'Discounts' },
      { label: 'Coupons' },
    ],
  },
  {
    header: 'Point of Sales',
    icon: counterIcon,
    items: [
      { label: 'Card Terminals' },
      { label: 'Mall GTO Integrations' },
    ],
  },
  {
    header: 'Online Store',
    icon: storeIcon,
    items: [
      { label: 'Store Overview' },
      { label: 'Store Design' },
      { label: 'Pages' },
      { label: 'Media' },
      { label: 'Booking' },
      { label: 'Domain' },
      { label: 'Shipping & Pickup' },
    ],
  },
  {
    header: 'Others',
    icon: hubIcon,
    items: [
      { label: 'Locations' },
    ],
  },
]
</script>
