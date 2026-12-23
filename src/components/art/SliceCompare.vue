<script setup>
// The point of the Hinglish project: the overall score hides the slice that matters.
import { computed, ref } from 'vue'
import { sliceScores } from '../../data/profile.js'
const slice = ref('hinglish')
const current = computed(() => sliceScores[slice.value])
const colors = ['#cdbfe8', '#e58fae', '#8c3f69']
</script>

<template>
  <div class="compare">
    <div class="switch" role="group" aria-label="Choose which test rows to score">
      <button v-for="k in ['all', 'hinglish']" :key="k" type="button" :aria-pressed="slice === k" @click="slice = k">
        {{ sliceScores[k].label }}
      </button>
    </div>
    <div class="bars">
      <div v-for="(m, i) in sliceScores.models" :key="m" class="col-bar">
        <span class="score">{{ current.scores[i].toFixed(3) }}</span>
        <span class="bar" :style="{ height: `${current.scores[i] * 190}px`, background: colors[i] }"></span>
        <span class="model">{{ m }}</span>
      </div>
    </div>
    <p class="cap">Macro F1 on {{ current.rows }}</p>
  </div>
</template>

<style scoped>
.compare {
  width: min(100%, 400px);
}
.switch {
  display: flex;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.65);
}
.switch button {
  flex: 1;
  min-height: 44px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--ink);
  font-weight: 600;
  transition: background 0.3s var(--ease), color 0.3s var(--ease);
}
.switch button[aria-pressed='true'] {
  background: var(--ink);
  color: #fff4f3;
}
.bars {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  align-items: end;
  height: 262px;
  margin-top: 10px;
}
.col-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.bar {
  width: 100%;
  border-radius: 24px 24px 8px 8px;
  transition: height 0.8s var(--ease);
}
.score {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 1.8rem;
  line-height: 1.2;
  color: var(--ink);
}
.model {
  margin-top: 6px;
  font-weight: 600;
  color: var(--ink);
}
.cap {
  margin: 10px 0 0;
  text-align: center;
  color: var(--text);
}
</style>
