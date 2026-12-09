<script setup>
import { computed } from 'vue'
import { projects } from '../data/profile.js'
import ProjectCard from './ProjectCard.vue'

defineEmits(['open'])
const featured = computed(() => projects.filter((p) => p.featured))
const other = computed(() => projects.filter((p) => !p.featured))
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Featured projects</p>
        <h2 id="projects-title" class="section-title">Things I have built and measured.</h2>
        <p class="section-lead">
          Each project lists the problem, what I did, and the numbers it reached on held-out data.
          Open a project for the full technical breakdown.
        </p>
      </div>

      <div class="row g-4">
        <div v-for="(p, i) in featured" :key="p.id" :class="i === 0 ? 'col-12' : 'col-md-6'" v-reveal="i * 60">
          <ProjectCard :project="p" :wide="i === 0" @open="$emit('open', p)" />
        </div>
      </div>

      <h3 class="other-title" v-reveal>Also built</h3>
      <div class="row g-4">
        <div v-for="p in other" :key="p.id" class="col-12" v-reveal>
          <ProjectCard :project="p" compact @open="$emit('open', p)" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.other-title {
  font-size: 0.8rem;
  font-family: var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-dim);
  margin: 3rem 0 1rem;
}
</style>
