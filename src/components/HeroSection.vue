<script setup>
import { Github, Linkedin, ArrowRight, Download, Mail } from 'lucide-vue-next'
import { profile, heroFacts } from '../data/profile.js'
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="grid-bg" aria-hidden="true"></div>
    <div class="container position-relative">
      <div class="row">
        <div class="col-lg-10 col-xl-9">
          <p class="status">
            <span class="pulse" aria-hidden="true"></span>
            Open to AI/ML and Data Science internships · IIT Madras '27
          </p>

          <h1 id="hero-title" class="hero-name">{{ profile.name }}</h1>
          <p class="hero-role">
            {{ profile.role }}
            <span v-for="t in profile.tags" :key="t" class="role-tag"><span class="sep">/</span>{{ t }}</span>
          </p>

          <p class="hero-headline">{{ profile.headline }}</p>
          <p class="hero-intro">{{ profile.intro }}</p>

          <div class="d-flex flex-wrap gap-2 gap-sm-3 mt-4">
            <a href="#projects" class="btn-accent">View My Projects <ArrowRight :size="18" aria-hidden="true" /></a>
            <a :href="profile.resume" :download="profile.resumeFileName" class="btn-ghost">
              <Download :size="18" aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" class="btn-ghost"><Mail :size="18" aria-hidden="true" /> Contact Me</a>
          </div>

          <div class="d-flex gap-2 mt-4">
            <a :href="profile.github" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <Github :size="20" aria-hidden="true" />
            </a>
            <a :href="profile.linkedin" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <Linkedin :size="20" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <dl class="facts row g-3 mt-5 mb-0">
        <div v-for="f in heroFacts" :key="f.label" class="col-12 col-sm-4">
          <div class="fact">
            <dt class="fact-value">{{ f.value }}</dt>
            <dd class="fact-label">{{ f.label }}</dd>
          </div>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: calc(var(--nav-h) + 96px) 0 96px;
  overflow: hidden;
}
.grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 70% 60% at 30% 30%, #000 30%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 30% 30%, #000 30%, transparent 75%);
}
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  margin-bottom: 1.75rem;
}
.pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.5);
  animation: pulse 2.4s infinite;
}
@keyframes pulse {
  70% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
  100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
}
.hero-name {
  font-size: clamp(2.6rem, 7vw, 4.6rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.02;
  margin-bottom: 0.9rem;
  background: linear-gradient(180deg, #ffffff 30%, #b8c4dc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-role {
  font-family: var(--mono);
  font-size: clamp(0.85rem, 1.6vw, 1rem);
  color: var(--accent);
  margin-bottom: 1.75rem;
}
.role-tag {
  color: var(--text-muted);
}
.sep {
  color: var(--text-dim);
  margin: 0 0.6rem;
}
.hero-headline {
  font-size: clamp(1.25rem, 2.6vw, 1.7rem);
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.015em;
  color: #e2e8f0;
  max-width: 780px;
  margin-bottom: 1rem;
}
.hero-intro {
  color: var(--text-muted);
  font-size: 1.06rem;
  max-width: 640px;
}
.facts {
  max-width: 900px;
}
.fact {
  border-left: 2px solid rgba(94, 234, 212, 0.4);
  padding: 0.25rem 0 0.25rem 1rem;
}
.fact-value {
  font-family: var(--mono);
  font-size: 1.5rem;
  font-weight: 500;
  color: #f1f5f9;
  letter-spacing: -0.02em;
}
.fact-label {
  margin: 0;
  font-size: 0.86rem;
  color: var(--text-muted);
  line-height: 1.45;
}
@media (max-width: 575.98px) {
  .hero {
    padding: calc(var(--nav-h) + 56px) 0 64px;
  }
  .role-tag {
    display: block;
  }
  .role-tag .sep {
    margin-left: 0;
  }
  .hero-role .role-tag:first-of-type {
    margin-top: 0.15rem;
  }
}
</style>
