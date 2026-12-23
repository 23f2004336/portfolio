<script setup>
import { Github, ExternalLink, ArrowRight } from 'lucide-vue-next'
import { projects } from '../data/profile.js'
import SoundBloom from './art/SoundBloom.vue'
import SliceCompare from './art/SliceCompare.vue'
import SessionGarden from './art/SessionGarden.vue'
import BookingDemo from './art/BookingDemo.vue'

defineEmits(['open'])
const art = { 'messy-mashup': SoundBloom, 'hinglish-sentiment': SliceCompare, ecommerce: SessionGarden, hms: BookingDemo }
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <div v-reveal class="head">
        <h2 id="projects-title" class="section-title">Things I have built and measured</h2>
        <p class="section-lead mb-0">Touch the pictures. Open a case study for the problem, the approach and what I would do differently.</p>
      </div>

      <article v-for="(p, i) in projects" :key="p.id" class="project" :class="{ flip: i % 2 }" v-reveal>
        <div class="picture" :class="p.id"><component :is="art[p.id]" /></div>
        <div class="words">
          <p class="eyebrow">{{ p.category }}</p>
          <h3 class="title">{{ p.title }}</h3>
          <p class="summary">{{ p.summary }}</p>
          <dl class="numbers">
            <div v-for="m in p.metrics.slice(0, 2)" :key="m.label">
              <dt>{{ m.value }}</dt>
              <dd>{{ m.label }}</dd>
            </div>
          </dl>
          <div class="d-flex flex-wrap align-items-center gap-3">
            <button type="button" class="btn-accent" @click="$emit('open', p)">Case study <ArrowRight :size="18" aria-hidden="true" /></button>
            <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener noreferrer" class="plain-link"><ExternalLink :size="17" aria-hidden="true" /> Live demo</a>
            <a :href="p.github" target="_blank" rel="noopener noreferrer" class="plain-link"><Github :size="17" aria-hidden="true" /> Code</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.head {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 1rem 4rem;
  align-items: end;
}
.head .section-title {
  margin: 0;
}
.project {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  gap: clamp(28px, 6vw, 88px);
  align-items: center;
  margin-top: clamp(56px, 8vw, 110px);
}
.flip .picture {
  order: 2;
}
.project.flip {
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
}
.picture {
  display: grid;
  place-items: center;
  min-height: 460px;
  padding: clamp(20px, 3vw, 40px);
  overflow: hidden;
  border-radius: 48px;
}
.messy-mashup {
  border-radius: 280px 280px 48px 48px;
  background: linear-gradient(#e6daf5, #fbd6df);
}
.hinglish-sentiment {
  background: linear-gradient(140deg, #fbd9cc, #f7d3df);
}
.ecommerce {
  align-items: end;
  padding: 40px 0 0;
  background: linear-gradient(#fbe3d6, #f3dcea);
}
.hms {
  border-radius: 48px 48px 280px 280px;
  padding-bottom: 90px;
  background: linear-gradient(#cfe0d2, #dcd3ee);
}
.title {
  font-family: var(--serif);
  font-weight: 600;
  font-size: clamp(2.1rem, 3.6vw, 3.1rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
  margin-bottom: 1rem;
  text-wrap: balance;
}
.summary {
  color: var(--text-muted);
  font-size: 1.1rem;
}
.numbers {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2.6rem;
  margin: 1.6rem 0 1.8rem;
}
.numbers dt {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 2.7rem;
  line-height: 1;
  color: var(--accent);
}
.numbers dd {
  max-width: 15rem;
  margin: 0.3rem 0 0;
  font-size: 0.95rem;
  color: var(--text-muted);
}
.plain-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  font-weight: 600;
  color: var(--ink);
}
.plain-link:hover {
  color: var(--accent);
}
@media (max-width: 860px) {
  .head,
  .project,
  .project.flip {
    grid-template-columns: minmax(0, 1fr);
  }
  .flip .picture {
    order: 0;
  }
  .picture {
    min-height: 380px;
  }
  .hms {
    border-radius: 48px;
    padding-bottom: 20px;
  }
}
</style>
