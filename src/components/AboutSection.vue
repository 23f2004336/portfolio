<script setup>
import { about, education } from '../data/profile.js'
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="container">
      <div class="row g-4 g-lg-5">
        <div class="col-lg-4" v-reveal>
          <p class="eyebrow">About</p>
          <h2 id="about-title" class="section-title">From theory to <em>working</em> models.</h2>
        </div>
        <div class="col-lg-8" v-reveal="80">
          <p v-for="(p, i) in about" :key="i" class="about-p" :class="{ lead: i === 0 }">{{ p }}</p>
          <div class="quick d-flex flex-wrap gap-2 mt-4">
            <span class="chip plain">{{ education.school.replace('Indian Institute of Technology', 'IIT') }}</span>
            <span class="chip plain">B.S. Data Science · 2027</span>
            <span class="chip plain">CGPA {{ education.cgpa }}</span>
            <span class="chip plain">DL &amp; GenAI track</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-p {
  color: var(--text-muted);
  font-size: 1.07rem;
  margin-bottom: 1.15rem;
}
.about-p.lead {
  font-family: var(--serif);
  color: var(--ink);
  font-weight: 500;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  line-height: 1.2;
  margin-bottom: 1.5rem;
}
.about-title-note {
  display: inline-block;
  margin-top: 0.5rem;
  transform: rotate(-3deg);
}
</style>
