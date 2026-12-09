<script setup>
import { achievements } from '../data/profile.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="achievements" class="section" aria-labelledby="ach-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Achievements</p>
        <h2 id="ach-title" class="section-title">Results I can point to.</h2>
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
  padding: 1.6rem;
}
.ach.primary {
  border-color: rgba(94, 234, 212, 0.28);
  background: linear-gradient(135deg, rgba(94, 234, 212, 0.06), rgba(129, 140, 248, 0.04));
}
.ach-value {
  font-family: var(--mono);
  font-size: 1.2rem;
  color: #f1f5f9;
  margin-bottom: 0.2rem;
}
.ach-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
}
.ach-detail {
  color: var(--text-muted);
  font-size: 0.93rem;
}
</style>
