<script setup>
import { skillGroups } from '../data/profile.js'
</script>

<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="container">
      <div class="head" v-reveal>
        <h2 id="skills-title" class="section-title">What I use, and what I am learning</h2>
        <p class="section-lead mb-0">Filled tags are tools from projects you can read on GitHub. Dashed tags are still in progress.</p>
      </div>
      <dl class="groups">
        <div v-for="g in skillGroups" :key="g.title" class="group" v-reveal>
          <dt>{{ g.title }}</dt>
          <dd>
            <span v-for="s in g.items" :key="s.name" class="tag" :class="{ learning: s.level === 'exploring' }">
              {{ s.name }}<span v-if="s.level === 'exploring'" class="visually-hidden"> (learning)</span>
            </span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.skills {
  background: linear-gradient(#eae0f6, #f6dfe8);
  border-radius: 72px;
}
.head {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  gap: 1rem 4rem;
  align-items: end;
}
.head .section-title {
  margin: 0;
}
.groups {
  margin: 3.2rem 0 0;
}
.group {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr);
  gap: 0.8rem 2rem;
  align-items: center;
  padding: 1.35rem 0;
  border-top: 1px solid rgba(59, 33, 64, 0.16);
}
dt {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1.75rem;
  line-height: 1.1;
  color: var(--ink);
}
dd {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin: 0;
}
.tag {
  padding: 0.5rem 1.1rem;
  border: 1.5px solid transparent;
  border-radius: 999px;
  background: #fffaf9;
  color: var(--ink);
  font-weight: 500;
  transition: background 0.25s var(--ease), color 0.25s var(--ease);
}
.tag:hover {
  background: var(--accent);
  color: #fff;
}
.tag.learning {
  border: 1.5px dashed #a583a8;
  background: none;
}
.tag.learning:hover {
  color: var(--ink);
}
@media (max-width: 767.98px) {
  .skills {
    border-radius: 44px;
  }
  .head,
  .group {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
