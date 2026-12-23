<script setup>
import { Compass } from 'lucide-vue-next'
import { exploring } from '../data/profile.js'
</script>

<template>
  <section id="exploring" class="section" aria-labelledby="exp-title">
    <div class="container">
      <div class="row g-4 g-lg-5">
        <div class="col-lg-4" v-reveal>
          <p class="eyebrow">Currently exploring</p>
          <h2 id="exp-title" class="section-title">What I am learning <em>next.</em></h2>
          <p class="exp-lead">
            These are areas I am studying now, not completed work. My next project is a retrieval-augmented
            generation app with an evaluation set.
          </p>
        </div>
        <div class="col-lg-8">
          <ul class="list-unstyled row g-3 mb-0">
            <li v-for="(e, i) in exploring" :key="e.title" class="col-sm-6" v-reveal="(i % 2) * 60">
              <div class="exp card-surface h-100">
                <div class="d-flex align-items-center gap-2 mb-2">
                  <Compass :size="16" class="exp-icon" aria-hidden="true" />
                  <h3 class="exp-title">{{ e.title }}</h3>
                </div>
                <p class="exp-detail mb-0">{{ e.detail }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.exp-lead {
  color: var(--text-muted);
}
.exp {
  padding: 1.4rem;
  border-style: dashed;
  border-color: var(--border-strong);
  background: transparent;
}
.exp-icon {
  color: var(--note);
}
.exp-title {
  font-size: 1.02rem;
  font-weight: 700;
  margin: 0;
}
.exp-detail {
  color: var(--text-muted);
  font-size: 0.93rem;
}
</style>
