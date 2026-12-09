<script setup>
// Renders a Lucide icon by name, so data files can reference icons as strings.
import {
  Code2, BarChart3, FlaskConical, Brain, Sparkles, Server, Music, MessageSquare,
  ShoppingCart, Stethoscope, Trophy, GraduationCap, CheckCircle2, Compass,
} from 'lucide-vue-next'

const icons = {
  Code2, BarChart3, FlaskConical, Brain, Sparkles, Server, Music, MessageSquare,
  ShoppingCart, Stethoscope, Trophy, GraduationCap, CheckCircle2, Compass,
}
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 20 } })
</script>

<template>
  <component :is="icons[name]" :size="size" aria-hidden="true" />
</template>
