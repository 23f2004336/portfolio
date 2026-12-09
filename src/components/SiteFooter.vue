<script setup>
import { Github, Linkedin, Mail } from 'lucide-vue-next'
import { profile } from '../data/profile.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
      <p class="mb-0">© {{ year }} {{ profile.name }} · Built with Vue 3 and Vite</p>
      <div class="d-flex gap-3">
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github :size="18" aria-hidden="true" /></a>
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin :size="18" aria-hidden="true" /></a>
        <a :href="`mailto:${profile.email}`" aria-label="Email"><Mail :size="18" aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 2rem 0;
  border-top: 1px solid var(--border);
  font-size: 0.88rem;
  color: var(--text-dim);
}
.site-footer a {
  color: var(--text-muted);
}
.site-footer a:hover {
  color: var(--accent);
}
</style>
