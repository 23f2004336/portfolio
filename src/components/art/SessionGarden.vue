<script setup>
// Illustration only: sessions as blossoms on stems, most small and a few large.
const heights = [58, 92, 70, 132, 84, 196, 76, 110, 150, 66, 238, 96, 124, 74]
const stems = heights.map((h, i) => ({ x: 34 + i * 28.6, h, r: 7 + (h / 238) ** 1.6 * 25, sway: `${-(i * 0.7) % 4}s` }))
const petals = [0, 60, 120, 180, 240, 300]
</script>

<template>
  <svg viewBox="0 0 440 330" class="garden" aria-hidden="true">
    <path d="M0 296C110 270 170 300 250 286S380 268 440 284V330H0z" fill="#7fa287" />
    <g v-for="(s, i) in stems" :key="i" class="stem" :style="{ animationDelay: s.sway, transformOrigin: `${s.x}px 296px` }">
      <path :d="`M${s.x} 296Q${s.x + 7} ${296 - s.h / 2} ${s.x} ${296 - s.h}`" fill="none" stroke="#5e8268" stroke-width="2.5" />
      <g class="flower" :style="{ transformOrigin: `${s.x}px ${296 - s.h}px` }">
        <ellipse v-for="a in petals" :key="a" :cx="s.x" :cy="296 - s.h - s.r * 0.72" :rx="s.r * 0.46" :ry="s.r * 0.72"
          :fill="['#e07a9d', '#fff4f3', '#a98fd6'][i % 3]" :transform="`rotate(${a} ${s.x} ${296 - s.h})`" />
        <circle :cx="s.x" :cy="296 - s.h" :r="s.r * 0.36" fill="#8c3f69" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.garden {
  width: 100%;
  overflow: visible;
}
.stem {
  animation: sway 4s ease-in-out infinite alternate;
}
@keyframes sway {
  from { transform: rotate(-2.5deg); }
  to { transform: rotate(2.5deg); }
}
.flower {
  transition: transform 0.5s var(--ease);
}
.stem:hover .flower {
  transform: scale(1.35) rotate(40deg);
}
</style>
