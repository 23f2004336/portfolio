<script setup>
import { Github, Linkedin, ArrowRight, Download } from 'lucide-vue-next'
import { profile } from '../data/profile.js'
import SilkWaves from './SilkWaves.vue'

</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="moon" aria-hidden="true"></div>
    <SilkWaves />
    <div class="container hero-in">
      <h1 id="hero-title" class="hero-title">{{ profile.name }}</h1>
      <p class="hero-intro">{{ profile.heroIntro }}</p>
      <div class="d-flex flex-wrap justify-content-center gap-2 gap-sm-3 mt-4">
        <a href="#projects" class="btn-accent">See my work <ArrowRight :size="18" aria-hidden="true" /></a>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-ghost">
          <Download :size="18" aria-hidden="true" /> Resume
        </a>
      </div>
      <div class="d-flex align-items-center justify-content-center gap-2 mt-4">
        <a :href="profile.github" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <Github :size="19" aria-hidden="true" />
        </a>
        <a :href="profile.linkedin" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
          <Linkedin :size="19" aria-hidden="true" />
        </a>
        <span class="status ms-2">Open to internships</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  min-height: min(880px, 100svh);
  padding: calc(var(--nav-h) + clamp(28px, 8vh, 90px)) 0 clamp(240px, 38vh, 340px);
  text-align: center;
  background: linear-gradient(#e9dcf5 0%, #f8dbe4 42%, #fcd9c8 78%, #fbe6da 100%);
}
.moon {
  position: absolute;
  left: 50%;
  top: clamp(70px, 11vh, 120px);
  width: clamp(330px, 52vw, 640px);
  aspect-ratio: 1;
  transform: translateX(-50%);
  border-radius: 50%;
  background: linear-gradient(#fffaf5, rgba(255, 240, 232, 0.25));
  box-shadow: 0 0 120px 30px rgba(255, 250, 245, 0.55);
}
.hero-in {
  position: relative;
}
.hero-title {
  font-family: var(--serif);
  font-weight: 600;
  font-size: clamp(3.9rem, 12vw, 9.4rem);
  line-height: 0.88;
  letter-spacing: -0.035em;
  margin: 0 0 1.6rem;
}
.hero-intro {
  max-width: 35rem;
  margin: 0 auto;
  font-size: clamp(1.08rem, 1.7vw, 1.28rem);
  line-height: 1.5;
  color: var(--text);
}
.status {
  font-weight: 600;
  color: var(--ink);
}
.hero .icon-link {
  border-color: rgba(59, 33, 64, 0.35);
  color: var(--ink);
}
.hero .icon-link:hover {
  color: var(--bg);
}
</style>
