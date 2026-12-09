<script setup>
import { about, education } from '../data/profile.js'
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="container">
      <div class="row g-4 g-lg-5">
        <div class="col-lg-4" v-reveal>
          <p class="eyebrow">About</p>
          <h2 id="about-title" class="section-title">From theory to working models.</h2>
        </div>
        <div class="col-lg-8" v-reveal="80">
          <p v-for="(p, i) in about" :key="i" class="about-p" :class="{ lead: i === 0 }">{{ p }}</p>
          <div class="quick d-flex flex-wrap gap-2 mt-4">
            <span class="chip mono">{{ education.school.replace('Indian Institute of Technology', 'IIT') }}</span>
            <span class="chip mono">B.S. Data Science · 2027</span>
            <span class="chip mono">CGPA {{ education.cgpa }}</span>
            <span class="chip mono">DL &amp; GenAI track</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-p {
  color: var(--text-muted);
  font-size: 1.05rem;
  margin-bottom: 1.1rem;
}
.about-p.lead {
  color: var(--text);
  font-size: 1.15rem;
}
</style>
