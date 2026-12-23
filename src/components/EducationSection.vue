<script setup>
import { GraduationCap } from 'lucide-vue-next'
import { education } from '../data/profile.js'
</script>

<template>
  <section id="education" class="section" aria-labelledby="edu-title">
    <div class="container">
      <div v-reveal>
        <p class="eyebrow">Education</p>
        <h2 id="edu-title" class="section-title">Where I am <em>studying.</em></h2>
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
            <li v-for="c in education.coursework" :key="c" class="chip plain">{{ c }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.edu {
  padding: 2.2rem;
}
.school {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 2rem;
  line-height: 1.1;
  margin-bottom: 0.4rem;
}
.degree {
  color: var(--ink);
  font-weight: 600;
}
.track {
  color: var(--text-muted);
  font-size: 0.93rem;
}
.edu-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.edu-meta > div {
  background: var(--bg);
  border-radius: var(--radius-sm);
  padding: 0.9rem 1rem;
}
.edu-meta dt {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent);
}
.edu-meta dd {
  margin: 0.2rem 0 0;
  font-family: var(--serif);
  font-size: 1.45rem;
  color: var(--ink);
  line-height: 1.2;
}
.course-wrap {
  margin-top: 1.8rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}
.course-label {
  font-size: 0.88rem;
  font-weight: 600;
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
