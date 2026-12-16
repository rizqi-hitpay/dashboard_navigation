<template>
  <div class="flex flex-col gap-3 w-full">
    <!-- Sidebar v4 "Sidemenu_Group": groups 12px apart, header → items 2px -->
    <template v-for="(section, i) in sections" :key="section.header || 'main-' + i">
    <!-- Level-2 style: grey rule between groups (Figma 6461:3030 "Line 10") -->
    <img v-if="dividers && i > 0" :src="dividerLine" alt="" width="204" height="1" class="block h-px w-full" />
    <!-- A collapsible group keeps its header → items space inside the animated row,
         so a collapsed header has no leftover space under it -->
    <div class="flex flex-col w-full" :class="{ 'gap-0.5': !(section.header && section.icon) }">
      <!-- "Sidebar Head": with an icon it's the level-2 header that collapses its group -->
      <button
        v-if="section.header && section.icon"
        type="button"
        class="flex items-center gap-2 pl-2 pr-1 w-full text-left"
        :aria-expanded="!collapsed[section.header]"
        @click="collapsed[section.header] = !collapsed[section.header]"
      >
        <img :src="section.icon" alt="" width="14" height="14" class="block shrink-0" />
        <span class="flex flex-1 min-w-0 items-center gap-2">
          <span class="section-head section-head--dark min-w-0 truncate">{{ section.header }}</span>
          <NavBadge v-if="section.headerNew" variant="new-chip" />
        </span>
        <span class="relative size-[10px] shrink-0">
          <img
            :src="caretIcon"
            alt=""
            class="absolute left-[14%] right-[14%] top-[10%] bottom-1/4 block transition-transform duration-200"
            :style="{ width: '72%', height: '65%', transform: collapsed[section.header] ? 'rotate(90deg)' : 'rotate(180deg)' }"
          />
        </span>
      </button>
      <div v-else-if="section.header" class="flex items-center gap-2 pb-1 pl-2">
        <span class="section-head flex-1 min-w-0">{{ section.header }}</span>
        <NavBadge v-if="section.headerNew" variant="new-chip" />
      </div>
      <!-- "Menu Group" -->
      <div
        class="grid transition-[grid-template-rows] duration-200 ease-out"
        :style="{ gridTemplateRows: collapsed[section.header] ? '0fr' : '1fr' }"
      >
      <div class="min-h-0 overflow-hidden">
      <div :class="{ 'pt-1.5': section.header && section.icon }">
      <div class="relative flex flex-col w-full overflow-hidden">
        <!-- Level-2 style: grey guide line down the whole group (Figma 6461:3030).
             A group without a header (Finance Overview, Figma 6462:10127) has none -->
        <div v-if="dividers && section.header" class="group-guide absolute left-[14px] top-0 bottom-0 w-px">
          <img :src="guideLine" alt="" width="182" height="1" class="block" />
        </div>
        <SidebarMenuItem
          v-for="item in section.items"
          :key="item.id || item.label"
          :icon="item.icon"
          :icon-tint="item.iconTint !== false"
          :label="item.label"
          :url="item.url"
          :active="activeKey === (item.id || item.label)"
          :expandable="item.expandable"
          :default-open="item.defaultOpen"
          :show-new="item.showNew"
          :show-beta="item.showBeta"
          :show-beta-chip="item.showBetaChip"
          :show-new-chip="item.showNewChip"
          :show-arrow="item.showArrow"
          :flat="dividers && !section.header"
          :submenu-items="item.submenuItems || []"
          @click="$emit('select', item)"
        />
      </div>
      </div>
      </div>
      </div>
    </div>
    </template>
  </div>
</template>

<script setup>
import SidebarMenuItem from './SidebarMenuItem.vue'
import { reactive } from 'vue'
import NavBadge from './NavBadge.vue'
import dividerLine from '../../assets/icons/sidebar-v4/section-divider.svg'
import caretIcon from '../../assets/icons/sidebar-v4/section-caret.svg'
import guideLine from '../../assets/icons/sidebar-v4/submenu-guide.svg'

defineProps({
  sections: { type: Array, required: true },
  activeKey: { type: String, default: null },
  // Level-2 style: rules between groups
  dividers: { type: Boolean, default: false },
})

// Groups collapsed via their header caret, by header
const collapsed = reactive({})
defineEmits(['select'])
</script>

<style scoped>
/* Figma's line asset (preserveAspectRatio="none") stretched into a 1px-wide,
   full-height bar down the group's left edge */
.group-guide img {
  width: 1px;
  height: 100%;
}
/* Reddit Mono Medium 10 / 1.5, text/300 */
.section-head {
  font-family: 'Reddit Mono', ui-monospace, monospace;
  font-weight: 500;
  /* 10px normally; the /menu-font preview's 13px option uses 11px + 0.5px tracking */
  font-size: var(--section-font, 10px);
  letter-spacing: var(--section-tracking, normal);
  line-height: 1.5;
  color: #9295a5;
  text-transform: uppercase;
}
/* Level-2 header: text/400 */
.section-head--dark {
  color: #61667c;
}
</style>
