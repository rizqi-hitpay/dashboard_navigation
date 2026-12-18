<template>
  <div class="relative shrink-0 flex items-center h-[48px] pl-2 bg-[#fcfcfd] border-t border-[#f2f2f4]">
    <!-- Sidebar v4 "Location + Account" footer (Figma 6416:22581) -->
    <!-- Business switcher -->
    <div
      ref="triggerRef"
      class="flex flex-1 min-w-0 items-center pr-2 h-full cursor-pointer"
      @click="open = !open"
    >
      <div class="flex flex-1 min-w-0 flex-col justify-center whitespace-nowrap">
        <span class="text-[12px] leading-[1.5] text-[#03102f] truncate">My Cat Shop</span>
        <span class="text-[10px] font-medium leading-[18px] tracking-[0.3px] uppercase text-[#61667c] truncate">Cherry Test QA</span>
      </div>
      <img
        :src="arrowUpDownIcon"
        alt="Switch business"
        width="16"
        height="16"
        class="shrink-0 size-4 transition-transform duration-200"
        :style="{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }"
      />
    </div>

    <!-- Utility buttons: AI Assistant / Refer (Figma 6461:3480 — Settings moved to level 0) -->
    <button
      v-for="btn in buttons"
      :key="btn.label"
      type="button"
      class="footer-btn relative flex items-center justify-center w-10 h-full shrink-0 border-l border-[#f2f2f4] transition-colors duration-150"
      :class="{ 'footer-btn--active': btn.active?.value }"
      :aria-label="btn.label"
      :aria-pressed="btn.active ? btn.active.value : undefined"
      @click="btn.onClick"
      @mouseenter="hovered = btn.label; btn.morph === 'ai' && morphTo(1)"
      @mouseleave="hovered = null; btn.morph === 'ai' && morphTo(0)"
    >
      <!-- AI Chat (Figma 6461:3481): bubble redrawn as a stroke so it can morph from the
           rounded rectangle into a round chat bubble on hover; the sparkle spins -->
      <svg v-if="btn.morph === 'ai'" class="ai-chat size-4" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <g class="ai-chat__bubble">
          <path :d="bubble.d" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round" />
          <circle :cx="bubble.eyes[0]" :cy="bubble.eyes[1]" r="1" fill="currentColor" />
          <circle :cx="bubble.eyes[2]" :cy="bubble.eyes[3]" r="1" fill="currentColor" />
        </g>
        <path class="ai-chat__star" :d="AI_STAR" fill="currentColor" />
      </svg>
      <!-- Gift (Figma 6461:3483), redrawn as strokes in three parts so the box can open:
           the lid + bow lift and tilt off the box on hover -->
      <svg v-else-if="btn.morph === 'gift'" class="gift size-4" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <g stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round">
          <path class="gift__box" d="M3.333 8V12C3.333 12.736 3.93 13.333 4.667 13.333H11.333C12.07 13.333 12.667 12.736 12.667 12V8M8 8V13.333" />
          <g class="gift__lid">
            <path d="M3.333 4.667H12.667C13.035 4.667 13.333 4.965 13.333 5.333V7.333C13.333 7.702 13.035 8 12.667 8H3.333C2.965 8 2.667 7.702 2.667 7.333V5.333C2.667 4.965 2.965 4.667 3.333 4.667ZM8 4.667V8" />
            <path class="gift__bow" d="M8 4.667C8 3.194 6.806 2 5.333 2V2.667C5.333 3.771 6.229 4.667 7.333 4.667ZM8 4.667C8 3.194 9.194 2 10.667 2V2.667C10.667 3.771 9.771 4.667 8.667 4.667Z" />
          </g>
        </g>
      </svg>
      <img v-else :src="btn.icon" alt="" width="16" height="16" class="size-4" />

      <!-- Tooltip/Dark (Figma 6421:38687) -->
      <Transition name="footer-tip">
        <div
          v-if="hovered === btn.label"
          class="footer-tip absolute bottom-[calc(100%+6px)] flex items-center justify-center px-2 py-1 rounded-[4px] pointer-events-none z-10"
          :class="btn.alignEnd ? 'footer-tip--end right-1' : 'footer-tip--center left-1/2 -translate-x-1/2'"
        >
          <span class="text-[12px] font-medium leading-[1.5] text-[#cbcdd4] whitespace-nowrap">{{ btn.label }}</span>
          <!-- Arrow points at the button centre (button is 40px wide) -->
          <span
            class="absolute bottom-[-6px] flex items-center justify-center w-[12px] h-[8px]"
            :class="btn.alignEnd ? 'right-[10px]' : 'left-1/2 -translate-x-1/2'"
          >
            <span class="relative block w-[12px] h-[8px] rotate-180">
              <img :src="tooltipArrowIcon" alt="" class="absolute top-[8.33%] left-0 right-0 bottom-0 block max-w-none w-full h-[91.67%]" />
            </span>
          </span>
        </div>
      </Transition>
    </button>

    <!-- Popup menu -->
    <AccountMenu v-model="open" :anchor="triggerRef" />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import AccountMenu from './AccountMenu.vue'
import { agentPanelOpen } from '../../composables/useAgentPanel.js'
import arrowUpDownIcon from '../../assets/icons/sidebar-v4/arrow-up-down.svg'
import tooltipArrowIcon from '../../assets/icons/sidebar-v4/tooltip-arrow.svg'

const router = useRouter()
const open = ref(false)
const hovered = ref(null)
const triggerRef = useTemplateRef('triggerRef')

// AI Chat sparkle path, from ai-chat-footer.svg (Figma 6461:3481)
const AI_STAR = 'M13.3333 0.666667C13.4724 0.666722 13.608 0.710263 13.721 0.791193C13.8341 0.872123 13.9191 0.986391 13.964 1.118L14.0507 1.37C14.2507 1.956 14.7107 2.41667 15.2973 2.61667L15.5487 2.70267C15.6801 2.74772 15.7942 2.83272 15.875 2.9458C15.9558 3.05887 15.9992 3.19437 15.9992 3.33333C15.9992 3.4723 15.9558 3.60779 15.875 3.72087C15.7942 3.83395 15.6801 3.91895 15.5487 3.964L15.2967 4.05067C14.7107 4.25067 14.25 4.71067 14.05 5.29733L13.964 5.54867C13.919 5.68013 13.8339 5.79423 13.7209 5.87501C13.6078 5.95579 13.4723 5.99922 13.3333 5.99922C13.1944 5.99922 13.0589 5.95579 12.9458 5.87501C12.8327 5.79423 12.7477 5.68013 12.7027 5.54867L12.616 5.29667C12.5173 5.00743 12.3536 4.74466 12.1374 4.52855C11.9213 4.31244 11.6586 4.14873 11.3693 4.05L11.118 3.964C10.9865 3.91895 10.8724 3.83395 10.7917 3.72087C10.7109 3.60779 10.6674 3.4723 10.6674 3.33333C10.6674 3.19437 10.7109 3.05887 10.7917 2.9458C10.8724 2.83272 10.9865 2.74772 11.118 2.70267L11.37 2.616C11.956 2.416 12.4167 1.956 12.6167 1.36933L12.7027 1.118L12.744 1.02067C12.8008 0.91369 12.8857 0.824212 12.9895 0.761842C13.0933 0.699473 13.2122 0.66657 13.3333 0.666667ZM13.3333 2.79733C13.1756 2.9958 12.9958 3.17563 12.7973 3.33333C12.9969 3.49111 13.1756 3.66956 13.3333 3.86867C13.4916 3.67 13.67 3.49156 13.8687 3.33333C13.6704 3.17559 13.4908 2.99576 13.3333 2.79733Z'

const RECT = [8.667, 2.667, 6.889, 2.667, 5.111, 2.667, 3.333, 2.667, 2.597, 2.667, 2, 3.264, 2, 4, 2, 6.222, 2, 8.445, 2, 10.667, 2, 11.403, 2.597, 12, 3.333, 12, 4.155, 12, 4.978, 12, 5.8, 12, 6.533, 12.483, 7.267, 12.967, 8, 13.45, 8.733, 12.967, 9.467, 12.483, 10.2, 12, 11.022, 12, 11.845, 12, 12.667, 12, 13.403, 12, 14, 11.403, 14, 10.667, 14, 9.778, 14, 8.889, 14, 8]
const ROUND = [8.877, 1.594, 6.885, 1.243, 4.846, 1.886, 3.416, 3.316, 2.253, 4.479, 1.6, 6.056, 1.6, 7.7, 1.6, 9.344, 2.253, 10.921, 3.416, 12.084, 3.671, 12.339, 3.948, 12.572, 4.244, 12.779, 3.563, 13.486, 2.881, 14.193, 2.2, 14.9, 3.708, 14.535, 5.216, 14.171, 6.723, 13.806, 7.795, 13.995, 8.898, 13.898, 9.921, 13.526, 10.943, 13.154, 11.85, 12.519, 12.549, 11.685, 13.014, 11.131, 13.379, 10.5, 13.626, 9.821, 13.75, 9.481, 13.843, 9.132, 13.906, 8.777]
// Chat bubble as one open stroke (the gap at top-right holds the sparkle):
// RECT traces the Figma rounded rectangle with its centred tail, ROUND a circle
// with a bottom-left tail. Same 10 cubic segments, so they interpolate point by point
const EYES_RECT = [5.667, 7.667, 10.333, 7.667]
const EYES_ROUND = [5.7, 7.8, 9.9, 7.8]

// Motion guideline: the shape settles with ease-out-expo (no overshoot, so the
// circle never distorts — the bounce is a scale spring on the group, in CSS);
// leaving is the quick 130ms ease
const MORPH_IN = { ms: 280, ease: cubicBezier(0.16, 1, 0.3, 1) }
const MORPH_OUT = { ms: 130, ease: cubicBezier(0.25, 0.1, 0.25, 1) }
const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const morph = ref(0) // 0 = rounded rectangle, 1 = round bubble
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const bubble = computed(() => {
  const n = lerp(RECT, ROUND, morph.value).map((v) => +v.toFixed(3))
  let d = `M${n[0]} ${n[1]}`
  for (let i = 2; i < n.length; i += 6) d += `C${n.slice(i, i + 6).join(' ')}`
  return { d, eyes: lerp(EYES_RECT, EYES_ROUND, morph.value) }
})

let raf = 0
function morphTo(target) {
  cancelAnimationFrame(raf)
  if (reduceMotion) return
  const from = morph.value
  const { ms, ease } = target ? MORPH_IN : MORPH_OUT
  const t0 = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - t0) / ms)
    morph.value = from + (target - from) * ease(t)
    if (t < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}
onBeforeUnmount(() => cancelAnimationFrame(raf))

// CSS-style cubic-bezier easing (x → y) via Newton–Raphson
function cubicBezier(x1, y1, x2, y2) {
  const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  const df = (a, b, t) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t
  return (x) => {
    let t = x
    for (let i = 0; i < 6; i++) {
      const dx = df(x1, x2, t)
      if (Math.abs(dx) < 1e-6) break
      t -= (f(x1, x2, t) - x) / dx
    }
    return f(y1, y2, Math.min(1, Math.max(0, t)))
  }
}

const buttons = [
  {
    label: 'AI Assistant',
    morph: 'ai',
    active: agentPanelOpen, // panel toggle — keeps the fill while the panel is open
    onClick: () => { agentPanelOpen.value = !agentPanelOpen.value },
  },
  {
    label: 'Refer and earn',
    morph: 'gift',
    alignEnd: true, // last button sits at the sidebar edge — keep the tooltip inside
    onClick: () => router.push('/refer-and-earn'),
  },
]
</script>

<style scoped>
/* Default → Hover: dark-blue/50tr fill */
.footer-btn:hover,
.footer-btn--active {
  background: rgba(0, 39, 113, 0.04);
}
/* Tooltip/Dark: grey/800 fill + Shadow/Tooltip */
.footer-tip {
  background: #343848;
  box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.1), 0px 3px 22px 0px rgba(38, 42, 50, 0.09);
}
/* AI Chat hover. The bubble's shape morph runs in script; here it turns blue
   (quick 150ms colour token), bounces from its tail, and the sparkle spins a
   quarter turn (4-fold symmetric, so it lands back on its own shape) */
.ai-chat {
  overflow: visible;
  color: #61667c;
  transition: color 150ms ease;
}
.footer-btn:hover .ai-chat { color: #2465de; }
.ai-chat__bubble {
  transform-box: fill-box;
  transform-origin: 25% 100%; /* the tail */
}
.footer-btn:hover .ai-chat__bubble {
  animation: ai-bubble-bounce 420ms ease-out;
}
/* Damped spring: overshoot, dip, settle (the back-out idea, played as a bounce) */
@keyframes ai-bubble-bounce {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.14); }
  60%  { transform: scale(0.95); }
  80%  { transform: scale(1.03); }
  100% { transform: scale(1); }
}
.ai-chat__star {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  transition: transform 130ms ease;
}
.footer-btn:hover .ai-chat__star {
  transform: rotate(90deg) scale(1.2);
  transition: transform 240ms cubic-bezier(0.34, 1.3, 0.64, 1);
}
/* Gift hover: the box opens. Same language as the AI Chat icon — blue in 150ms,
   lid + bow lift and tilt off the left edge with back-out 240ms (130ms ease back),
   the box squashes with the same damped bounce, and the bow pops a beat later */
.gift {
  overflow: visible;
  color: #61667c;
  transition: color 150ms ease;
}
.footer-btn:hover .gift { color: #2465de; }
.gift__box,
.gift__lid,
.gift__bow { transform-box: fill-box; }
.gift__lid {
  transform-origin: 0% 100%; /* hinge on the lid's left edge */
  transition: transform 130ms ease;
}
.footer-btn:hover .gift__lid {
  transform: translateY(-2px) rotate(-14deg);
  transition: transform 240ms cubic-bezier(0.34, 1.3, 0.64, 1);
}
.gift__box { transform-origin: 50% 100%; }
.footer-btn:hover .gift__box { animation: gift-box-bounce 420ms ease-out; }
.gift__bow { transform-origin: 50% 100%; } /* the knot */
.footer-btn:hover .gift__bow { animation: gift-bow-pop 420ms 80ms ease-out both; }
@keyframes gift-box-bounce {
  0%   { transform: scale(1, 1); }
  35%  { transform: scale(1.08, 0.9); }
  60%  { transform: scale(0.97, 1.04); }
  80%  { transform: scale(1.01, 0.99); }
  100% { transform: scale(1, 1); }
}
@keyframes gift-bow-pop {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.25); }
  60%  { transform: scale(0.94); }
  80%  { transform: scale(1.04); }
  100% { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .footer-btn:hover .gift__lid { transform: none; }
  .footer-btn:hover .gift__box,
  .footer-btn:hover .gift__bow { animation: none; }
  .footer-btn:hover .ai-chat__star { transform: none; }
  .footer-btn:hover .ai-chat__bubble { animation: none; }
}

.footer-tip-enter-active { transition: opacity 140ms ease-out, transform 140ms ease-out; }
.footer-tip-leave-active { transition: opacity 100ms ease-in; }
.footer-tip--center.footer-tip-enter-from { opacity: 0; transform: translate(-50%, 4px); }
.footer-tip--end.footer-tip-enter-from { opacity: 0; transform: translateY(4px); }
.footer-tip-leave-to { opacity: 0; }
</style>
