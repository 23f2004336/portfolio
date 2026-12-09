<script setup>
import { Github, ExternalLink, ArrowUpRight } from 'lucide-vue-next'
import AppIcon from './AppIcon.vue'

defineProps({
  project: { type: Object, required: true },
  wide: Boolean,
  compact: Boolean,
})
defineEmits(['open'])
</script>

<template>
  <article class="project card-surface interactive h-100" :class="{ wide, compact }">
    <div class="project-body">
      <div class="d-flex align-items-center gap-3 mb-3">
        <span class="icon-badge"><AppIcon :name="project.icon" /></span>
        <div>
          <p class="category mb-0">{{ project.category }}</p>
          <p class="subtitle mb-0">{{ project.subtitle }}</p>
        </div>
      </div>

      <h3 class="project-title">
        <button type="button" class="title-btn stretched" @click="$emit('open')">
          {{ project.title }}
          <ArrowUpRight :size="18" class="arrow" aria-hidden="true" />
        </button>
      </h3>
      <p class="summary">{{ project.summary }}</p>

      <dl v-if="!compact" class="metrics">
        <div v-for="m in project.metrics" :key="m.label" class="metric">
          <dt>{{ m.value }}</dt>
          <dd>{{ m.label }}</dd>
        </div>
      </dl>

      <ul class="tech list-unstyled d-flex flex-wrap gap-2 mb-0">
        <li v-for="t in project.tech.slice(0, wide ? 7 : 5)" :key="t" class="chip mono">{{ t }}</li>
      </ul>
    </div>

    <footer class="project-foot">
      <button type="button" class="details-link" @click="$emit('open')">Case study</button>
      <div class="d-flex gap-3">
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" class="foot-link">
          <Github :size="16" aria-hidden="true" /> Code
        </a>
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" class="foot-link">
          <ExternalLink :size="16" aria-hidden="true" /> Live demo
        </a>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.project {
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.project::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(94, 234, 212, 0.5), transparent);
  opacity: 0;
  transition: opacity 0.3s var(--ease);
}
.project:hover::before {
  opacity: 1;
}
.project-body {
  padding: 1.75rem;
  flex: 1;
}
.wide .project-body {
  padding: 2.25rem;
}
.category {
  font-family: var(--mono);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
}
.subtitle {
  font-size: 0.85rem;
  color: var(--text-dim);
}
.project-title {
  font-size: 1.3rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  margin-bottom: 0.6rem;
}
.wide .project-title {
  font-size: 1.6rem;
}
.title-btn {
  all: unset;
  cursor: pointer;
  color: #f4f7fc;
}
.title-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.title-btn .arrow {
  color: var(--text-dim);
  transition: transform 0.25s var(--ease), color 0.25s var(--ease);
  vertical-align: -2px;
}
.project:hover .arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}
/* Make the whole card clickable, while keeping the footer links on top */
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
}
.summary {
  color: var(--text-muted);
  margin-bottom: 1.4rem;
}
.wide .summary {
  font-size: 1.05rem;
  max-width: 760px;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  margin-bottom: 1.4rem;
}
.wide .metrics {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.metric {
  background: var(--bg-elev);
  padding: 0.85rem 1rem;
}
.metric dt {
  font-family: var(--mono);
  font-size: 1.15rem;
  font-weight: 500;
  color: #f1f5f9;
  line-height: 1.3;
}
.metric dd {
  margin: 0.15rem 0 0;
  font-size: 0.78rem;
  color: var(--text-dim);
  line-height: 1.35;
}
.project-foot {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.95rem 1.75rem;
  border-top: 1px solid var(--border);
}
.wide .project-foot {
  padding: 1rem 2.25rem;
}
.details-link {
  all: unset;
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text);
}
.details-link:hover {
  color: var(--accent);
}
.details-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.foot-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
}
.foot-link:hover {
  color: var(--accent);
}
@media (max-width: 767.98px) {
  .wide .metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .project-body,
  .wide .project-body {
    padding: 1.4rem;
  }
  .project-foot,
  .wide .project-foot {
    padding: 0.9rem 1.4rem;
  }
}
</style>
