<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Menu, X, Download } from 'lucide-vue-next'
import { profile } from '../data/profile.js'

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const open = ref(false)
const scrolled = ref(false)
const active = ref('')

function onScroll() {
  scrolled.value = window.scrollY > 12
}

let observer
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = e.target.id
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const l of links) {
    const el = document.getElementById(l.id)
    if (el) observer.observe(el)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

function close() {
  open.value = false
}
</script>

<template>
  <header class="site-nav" :class="{ scrolled: scrolled || open }">
    <nav class="container d-flex align-items-center justify-content-between" aria-label="Main">
      <a href="#top" class="brand" @click="close" aria-label="Shrishti Gupta, back to top">
        <span class="brand-mark">SG</span>
        <span class="brand-name d-none d-sm-inline">{{ profile.name }}</span>
      </a>

      <ul class="nav-links d-none d-lg-flex">
        <li v-for="l in links" :key="l.id">
          <a :href="`#${l.id}`" :class="{ active: active === l.id }" :aria-current="active === l.id ? 'true' : null">{{ l.label }}</a>
        </li>
      </ul>

      <div class="d-flex align-items-center gap-2">
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-ghost btn-sm-pad d-none d-md-inline-flex">
          <Download :size="16" aria-hidden="true" /> Resume
        </a>
        <button
          class="menu-btn d-lg-none"
          type="button"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <X v-if="open" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </nav>

    <Transition name="drop">
      <div v-if="open" id="mobile-menu" class="mobile-menu d-lg-none">
        <ul class="container">
          <li v-for="l in links" :key="l.id">
            <a :href="`#${l.id}`" @click="close">{{ l.label }}</a>
          </li>
          <li>
            <a :href="profile.resume" :download="profile.resumeFileName" class="text-accent" @click="close">Download resume</a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1000;
  height: var(--nav-h);
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: background 0.3s var(--ease), border-color 0.3s var(--ease);
  border-bottom: 1px solid transparent;
}
.site-nav.scrolled {
  background: rgba(7, 11, 22, 0.8);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: var(--border);
}
.site-nav > nav {
  height: var(--nav-h);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--text);
  font-weight: 600;
  letter-spacing: -0.01em;
}
.brand:hover {
  color: #fff;
}
.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--accent);
  border: 1px solid rgba(94, 234, 212, 0.35);
  background: var(--accent-soft);
}
.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.25rem;
}
.nav-links a {
  color: var(--text-muted);
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
}
.nav-links a:hover,
.nav-links a.active {
  color: var(--text);
  background: rgba(255, 255, 255, 0.04);
}
.menu-btn {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background: transparent;
  color: var(--text);
}
.mobile-menu {
  position: absolute;
  top: var(--nav-h);
  left: 0;
  right: 0;
  background: rgba(7, 11, 22, 0.97);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}
.mobile-menu ul {
  list-style: none;
  margin: 0;
  padding-top: 0.5rem;
  padding-bottom: 1rem;
}
.mobile-menu a {
  display: block;
  padding: 0.8rem 0.25rem;
  color: var(--text);
  font-weight: 500;
  border-bottom: 1px solid rgba(148, 163, 184, 0.08);
}
.text-accent {
  color: var(--accent) !important;
}
.drop-enter-active,
.drop-leave-active {
  transition: opacity 0.2s var(--ease), transform 0.2s var(--ease);
}
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
