<script setup>
// A flower made of sound: each petal is one frequency band. Hovering or tapping makes it louder.
import { ref } from 'vue'
const loud = ref(false)
const colors = ['#e07a9d', '#f3a37f', '#a98fd6', '#f7c6a9', '#8c3f69']
const petals = Array.from({ length: 60 }, (_, i) => ({
  angle: i * 6,
  length: 62 + 46 * Math.abs(Math.sin(i * 0.9)) + 22 * Math.abs(Math.cos(i * 2.3)),
  color: colors[i % 5],
  delay: `${-(i % 11) * 0.23}s`,
}))
</script>

<template>
  <button type="button" class="bloom" :class="{ loud }" :aria-pressed="loud" aria-label="Turn up the sound flower" @click="loud = !loud">
    <svg viewBox="-220 -190 440 380" aria-hidden="true">
      <circle r="176" fill="#fff" opacity=".45" />
      <circle r="128" fill="#fff" opacity=".5" />
      <g v-for="p in petals" :key="p.angle" :transform="`rotate(${p.angle})`">
        <rect class="petal" x="-5" :y="-44 - p.length" width="10" :height="p.length" rx="5" :fill="p.color" :style="{ animationDelay: p.delay }" />
      </g>
      <circle r="34" fill="#3b2140" />
      <path d="M-8 12V-12L12 -16V8" fill="none" stroke="#fff4f3" stroke-width="3.5" stroke-linejoin="round" />
      <circle cx="-12" cy="12" r="5" fill="#fff4f3" /><circle cx="8" cy="8" r="5" fill="#fff4f3" />
    </svg>
  </button>
</template>

<style scoped>
.bloom {
  width: 100%;
  border: 0;
  padding: 0;
  background: none;
}
.petal {
  transform-origin: 0 -44px;
  animation: sing 2.6s ease-in-out infinite alternate;
}
@keyframes sing {
  from { transform: scaleY(0.45); }
  to { transform: scaleY(0.9); }
}
.bloom:hover .petal,
.loud .petal {
  animation-duration: 0.7s;
  animation-name: shout;
}
@keyframes shout {
  from { transform: scaleY(0.5); }
  to { transform: scaleY(1.15); }
}
</style>
