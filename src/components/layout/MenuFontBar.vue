<template>
  <!-- Menu font comparison: 12px (Sidebar v4) vs 13px (old), pinned above the dashboard -->
  <div class="flex items-center justify-center gap-[12px] h-[44px] px-[24px] w-full shrink-0 bg-[#03102f]">
    <span class="text-[12px] font-medium text-[#a6b3cd] leading-[1.5] select-none">Menu font size</span>
    <div class="flex items-center gap-[2px] p-[2px] rounded-[8px] bg-[rgba(255,255,255,0.08)]">
      <button
        v-for="o in options"
        :key="o.size"
        type="button"
        class="px-[12px] h-[28px] rounded-[6px] text-[12px] font-medium leading-[1.5] transition-colors duration-150"
        :class="menuFontSize === o.size ? 'bg-white text-[#03102f]' : 'text-[#a6b3cd] hover:text-white hover:bg-[rgba(255,255,255,0.08)]'"
        @click="setMenuFontSize(o.size)"
      >{{ o.label }}</button>
    </div>
  </div>
</template>

<script setup>
import { menuFontSize, setMenuFontSize } from '../../composables/useMenuFontPreview.js'

const options = [
  { size: 12, label: '12px · New' },
  { size: 13, label: '13px · Old' },
]
</script>
