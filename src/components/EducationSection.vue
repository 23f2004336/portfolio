<script setup>
import { GraduationCap } from 'lucide-vue-next'
import { education } from '../data/profile.js'
</script>

<template>
  <section id="education" class="section" aria-labelledby="edu-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Education</p>
        <h2 id="edu-title" class="section-title">Where I am studying.</h2>
      </div>
      <div class="edu card-surface mt-4" v-reveal="60">
        <div class="row g-4 align-items-start">
          <div class="col-lg-7">
            <div class="d-flex gap-3">
              <span class="icon-badge"><GraduationCap :size="20" aria-hidden="true" /></span>
              <div>
                <h3 class="school">{{ education.school }}</h3>
                <p class="degree mb-1">{{ education.degree }}</p>
                <p class="track mb-0">{{ education.track }}</p>
              </div>
            </div>
          </div>
          <div class="col-lg-5">
            <dl class="edu-meta mb-0">
              <div><dt>Period</dt><dd>{{ education.period }}</dd></div>
              <div><dt>CGPA</dt><dd>{{ education.cgpa }} / 10</dd></div>
            </dl>
          </div>
        </div>
        <div class="course-wrap">
          <p class="course-label">Relevant coursework</p>
          <ul class="list-unstyled d-flex flex-wrap gap-2 mb-0">
            <li v-for="c in education.coursework" :key="c" class="chip">{{ c }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.edu {
  padding: 2rem;
}
.school {
  font-size: 1.25rem;
  font-weight: 650;
  margin-bottom: 0.3rem;
}
.degree {
  color: var(--text);
}
.track {
  color: var(--text-muted);
  font-size: 0.92rem;
}
.edu-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.edu-meta dt {
  font-family: var(--mono);
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-dim);
  font-weight: 400;
}
.edu-meta dd {
  margin: 0.2rem 0 0;
  font-family: var(--mono);
  color: #f1f5f9;
}
.course-wrap {
  margin-top: 1.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}
.course-label {
  font-size: 0.85rem;
  color: var(--text-dim);
  margin-bottom: 0.75rem;
}
.chip {
  white-space: normal;
}
@media (max-width: 575.98px) {
  .edu {
    padding: 1.4rem;
  }
}
</style>
