import { ref } from 'vue'

// Menu font comparison preview — a switcher pinned above the dashboard flips
// the sidebar menu labels between 12px (Sidebar v4) and 13px (the old size).
//
// Turn on:  /menu-font  (or any URL with ?compare=menu-font)
// Turn off: any URL with ?compare=off
// Mode and chosen size stick for the browser tab (sessionStorage).

const MODE_KEY = 'hp-compare-menu-font'
const SIZE_KEY = 'hp-menu-font-size'

function read(key) {
  try { return sessionStorage.getItem(key) } catch { return null }
}
function write(key, value) {
  try {
    if (value == null) sessionStorage.removeItem(key)
    else sessionStorage.setItem(key, String(value))
  } catch { /* storage blocked */ }
}

function readInitial() {
  const { pathname, search } = window.location
  const param = new URLSearchParams(search).get('compare')
  const on = pathname === '/menu-font' || param === 'menu-font'
    ? true
    : param === 'off' ? false : read(MODE_KEY) === 'on'
  write(MODE_KEY, on ? 'on' : null)
  return on
}

export const menuFontCompare = ref(readInitial())
export const menuFontSize = ref(menuFontCompare.value && read(SIZE_KEY) === '13' ? 13 : 12)

export function setMenuFontSize(size) {
  menuFontSize.value = size
  write(SIZE_KEY, size)
}
