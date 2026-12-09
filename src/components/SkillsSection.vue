<script setup>
import { skillGroups } from '../data/profile.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Technical skills</p>
        <h2 id="skills-title" class="section-title">What I use, and what I am learning.</h2>
        <p class="section-lead">
          Solid tags are tools I have used in a project you can read on GitHub. Dashed tags are areas I am still learning.
        </p>
        <div class="legend d-flex flex-wrap gap-3 mb-4" aria-hidden="true">
          <span class="chip"><span class="dot"></span>Used in projects</span>
          <span class="chip exploring"><span class="dot hollow"></span>Currently learning</span>
        </div>
      </div>

      <div class="row g-4">
        <div v-for="(g, i) in skillGroups" :key="g.title" class="col-md-6 col-xl-4" v-reveal="(i % 3) * 60">
          <div class="skill-card card-surface interactive h-100">
            <div class="d-flex align-items-center gap-3 mb-3">
              <span class="icon-badge"><AppIcon :name="g.icon" /></span>
              <h3 class="skill-title">{{ g.title }}</h3>
            </div>
            <ul class="list-unstyled d-flex flex-wrap gap-2 mb-0">
              <li
                v-for="s in g.items"
                :key="s.name"
                class="chip"
                :class="{ exploring: s.level === 'exploring' }"
              >
                <span class="dot" :class="{ hollow: s.level === 'exploring' }" aria-hidden="true"></span>
                {{ s.name }}
                <span v-if="s.level === 'exploring'" class="visually-hidden">(currently learning)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-card {
  padding: 1.5rem;
}
.skill-title {
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0;
}
.chip {
  white-space: normal;
}
</style>
