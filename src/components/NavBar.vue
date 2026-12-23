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
        {{ profile.name }}
      </a>

      <ul class="nav-links d-none d-lg-flex">
        <li v-for="l in links" :key="l.id">
          <a :href="`#${l.id}`" :class="{ active: active === l.id }" :aria-current="active === l.id ? 'true' : null">{{ l.label }}</a>
        </li>
      </ul>

      <div class="d-flex align-items-center gap-2">
        <a :href="profile.resume" :download="profile.resumeFileName" class="resume-link d-none d-md-inline-flex">
          Resume <Download :size="16" aria-hidden="true" />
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
  background: rgba(251, 240, 241, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: var(--border);
}
.site-nav > nav {
  height: var(--nav-h);
}
.brand {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1.8rem;
  color: var(--ink);
  line-height: 1;
}
.brand:hover {
  color: var(--accent);
}
.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.2rem;
}
.nav-links a {
  color: var(--text-muted);
  font-size: 0.95rem;
  font-weight: 500;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
}
.nav-links a:hover,
.nav-links a.active {
  color: var(--ink);
  background: var(--accent-soft);
}
.resume-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--accent);
}
.menu-btn {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1.5px solid var(--border-strong);
  background: transparent;
  color: var(--ink);
}
.mobile-menu {
  position: absolute;
  top: var(--nav-h);
  left: 0;
  right: 0;
  background: rgba(251, 240, 241, 0.98);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 20px 30px -20px rgba(59, 33, 64, 0.25);
}
.mobile-menu ul {
  list-style: none;
  margin: 0;
  padding-top: 0.5rem;
  padding-bottom: 1rem;
}
.mobile-menu a {
  display: block;
  padding: 0.85rem 0.25rem;
  color: var(--ink);
  font-family: var(--serif);
  font-size: 1.5rem;
  border-bottom: 1px solid var(--border);
}
.mobile-menu a.text-accent {
  color: var(--accent);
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
