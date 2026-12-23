<script setup>
import { achievements } from '../data/profile.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="achievements" class="section" aria-labelledby="ach-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Achievements</p>
        <h2 id="ach-title" class="section-title">Results I can <em>point to.</em></h2>
      </div>
      <div class="row g-4 mt-1">
        <div v-for="(a, i) in achievements" :key="a.title" class="col-md-6" v-reveal="(i % 2) * 60">
          <div class="ach card-surface interactive h-100" :class="{ primary: i === 0 }">
            <span class="icon-badge"><AppIcon :name="a.icon" /></span>
            <div>
              <p class="ach-value">{{ a.value }}</p>
              <h3 class="ach-title">{{ a.title }}</h3>
              <p class="ach-detail mb-0">{{ a.detail }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ach {
  display: flex;
  gap: 1.1rem;
  padding: 1.7rem;
}
.ach.primary {
  background: var(--ink);
  border-color: var(--ink);
}
.ach.primary .ach-value,
.ach.primary .ach-title {
  color: #fff4f3;
}
.ach.primary .ach-detail {
  color: #dcc5dc;
}
.ach.primary .icon-badge {
  background: rgba(255, 244, 243, 0.14);
  color: var(--accent-soft);
}
.ach-value {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 2.4rem;
  line-height: 1;
  color: var(--ink);
  margin-bottom: 0.35rem;
}
.ach-title {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}
.ach-detail {
  color: var(--text-muted);
  font-size: 0.94rem;
}
</style>
