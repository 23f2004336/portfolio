<script setup>
// Try the rule the app enforces: a slot that is already booked cannot be booked again.
import { reactive, ref } from 'vue'
const days = ['Mon', 'Tue', 'Wed', 'Thu']
const times = ['9:00', '10:00', '11:00', '12:00']
const taken = reactive(new Set(['0-1', '1-0', '1-3', '2-2', '3-1']))
const mine = ref(null)
const refused = ref(null)
const message = ref('Try booking a slot')

function book(d, t) {
  const key = `${d}-${t}`
  if (taken.has(key)) {
    refused.value = null
    requestAnimationFrame(() => (refused.value = key))
    message.value = `${days[d]} ${times[t]} is already booked`
    return
  }
  mine.value = mine.value === key ? null : key
  message.value = mine.value ? `Booked for ${days[d]} at ${times[t]}` : 'Booking cancelled'
}
</script>

<template>
  <div class="cal">
    <p class="msg" role="status">{{ message }}</p>
    <div class="grid">
      <div v-for="(d, i) in days" :key="d" class="day">
        <span class="name">{{ d }}</span>
        <button v-for="(t, j) in times" :key="t" type="button"
          :class="{ taken: taken.has(`${i}-${j}`), mine: mine === `${i}-${j}`, no: refused === `${i}-${j}` }"
          :aria-label="`${d} ${t}${taken.has(`${i}-${j}`) ? ', already booked' : ''}`" @click="book(i, j)">
          {{ t }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cal {
  width: min(100%, 420px);
  padding: 22px;
  border-radius: 30px;
  background: rgba(255, 250, 249, 0.85);
}
.msg {
  margin: 0 0 14px;
  text-align: center;
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1.5rem;
  line-height: 1.2;
  color: var(--ink);
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.day {
  display: grid;
  gap: 8px;
}
.name {
  text-align: center;
  font-weight: 600;
}
button {
  min-height: 46px;
  padding: 0;
  border: 0;
  border-radius: 15px;
  background: #dcebdd;
  color: #2f4a36;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background 0.25s var(--ease), transform 0.25s var(--ease);
}
button:hover {
  transform: translateY(-2px);
}
.taken {
  background: #f1dfe6;
  color: #7c5a6d;
  text-decoration: line-through;
}
.mine {
  background: var(--accent);
  color: #fff;
}
.no {
  animation: no 0.4s;
}
@keyframes no {
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-4px); }
}
</style>
