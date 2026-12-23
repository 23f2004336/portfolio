<script setup>
// Silk ribbons made of many fine lines. They drift slowly and lift towards the pointer.
import { onMounted, onBeforeUnmount, ref } from 'vue'


const canvas = ref(null)

// base = height in the canvas (0 top, 1 bottom), spread = how far the lines fan out
const ribbons = [
  { base: 0.42, amp: 0.15, spread: 0.24, freq: 1.25, speed: 0.16, phase: 0.4, from: '#a98fd6', to: '#e58fae', lines: 34 },
  { base: 0.6, amp: 0.17, spread: 0.26, freq: 1.0, speed: -0.12, phase: 2.6, from: '#e07a9d', to: '#f3a37f', lines: 38 },
  { base: 0.8, amp: 0.1, spread: 0.3, freq: 1.45, speed: 0.1, phase: 4.4, from: '#7fa287', to: '#a98fd6', lines: 34 },
]

let ctx, width, height, frame, sizeObserver, viewObserver
let time = 3
let last = 0
let visible = true
const pointer = { x: 0.5, y: 0.5, pull: 0, target: 0 }
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function resize() {
  const box = canvas.value.getBoundingClientRect()
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = box.width
  height = box.height
  canvas.value.width = width * ratio
  canvas.value.height = height * ratio
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  draw()
}

function draw() {
  ctx.clearRect(0, 0, width, height)
  for (const r of ribbons) {
    const color = ctx.createLinearGradient(0, 0, width, 0)
    color.addColorStop(0, r.from)
    color.addColorStop(1, r.to)
    ctx.strokeStyle = color
    ctx.fillStyle = color
    ctx.lineWidth = 1.1
    const step = Math.max(8, width / 110)
    for (let i = 0; i <= r.lines; i++) {
      const t = i / r.lines
      ctx.beginPath()
      for (let x = -step; x <= width + step; x += step) {
        const u = x / width
        const twist = Math.sin(u * 5.2 * r.freq + time * r.speed * 2.2 + r.phase)
        const swell = Math.sin(u * 3.1 * r.freq - time * r.speed * 3 + r.phase * 1.7)
        const near = Math.exp(-((u - pointer.x) ** 2) / 0.02) * pointer.pull
        const y = r.base + r.amp * swell + (t - 0.5) * r.spread * (0.35 + 0.65 * twist) + near * (pointer.y - r.base) * 0.42 * (0.4 + 0.6 * t)
        ctx.lineTo(x, y * height)
      }
      ctx.globalAlpha = 0.24 + 0.5 * Math.abs(t - 0.5)
      ctx.stroke()
      if (i === 0) {
        // A faint body under the lines, so the ribbon reads as cloth.
        ctx.lineTo(width + step, height)
        ctx.lineTo(-step, height)
        ctx.globalAlpha = 0.1
        ctx.fill()
      }
    }
  }
  ctx.globalAlpha = 1
}

function tick(now) {
  frame = requestAnimationFrame(tick)
  if (!visible || now - last < 30) return
  time += Math.min((now - last) / 1000, 0.1)
  last = now
  pointer.pull += (pointer.target - pointer.pull) * 0.07
  draw()
}

function onMove(e) {
  const box = canvas.value.getBoundingClientRect()
  pointer.x += ((e.clientX - box.left) / box.width - pointer.x) * 0.25
  pointer.y = Math.max(-0.1, Math.min(1, (e.clientY - box.top) / box.height))
  pointer.target = 1
}
const onLeave = () => (pointer.target = 0)

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  resize()
  sizeObserver = new ResizeObserver(resize)
  sizeObserver.observe(canvas.value)
  if (still) return
  viewObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
  viewObserver.observe(canvas.value)
  const area = canvas.value.parentElement
  area.addEventListener('pointermove', onMove)
  area.addEventListener('pointerleave', onLeave)
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  sizeObserver?.disconnect()
  viewObserver?.disconnect()
})
</script>

<template>
  <canvas ref="canvas" class="silk" aria-hidden="true"></canvas>
</template>

<style scoped>
.silk {
  position: absolute;
  inset: auto 0 0;
  width: 100%;
  height: 54%;
}
</style>
