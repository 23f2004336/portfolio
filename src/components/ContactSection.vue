<script setup>
import { ref } from 'vue'
import { Mail, Github, Linkedin, Copy, Check, Download } from 'lucide-vue-next'
import { profile } from '../data/profile.js'

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
const channels = [
  { label: 'GitHub', value: `github.com/${profile.githubHandle}`, href: profile.github, icon: Github },
  { label: 'LinkedIn', value: `in/${profile.linkedinHandle}`, href: profile.linkedin, icon: Linkedin },
]
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="container">
      <div class="contact card-surface" v-reveal>
        <div class="row g-4 g-lg-5 align-items-center">
          <div class="col-lg-6">
            <p class="eyebrow">Contact</p>
            <h2 id="contact-title" class="section-title">
              Let's build something together.
            </h2>
            <p class="lead-text">
              I am looking for internships in machine learning, data science and applied AI. The fastest way to reach me is email.
            </p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a :href="`mailto:${profile.email}`" class="btn-accent"><Mail :size="18" aria-hidden="true" /> Email me</a>
              <a :href="profile.resume" :download="profile.resumeFileName" class="btn-ghost">
                <Download :size="18" aria-hidden="true" /> Resume (PDF)
              </a>
            </div>
          </div>
          <div class="col-lg-6">
            <ul class="list-unstyled mb-0 d-grid gap-3">
              <li class="channel">
                <span class="icon-badge"><Mail :size="18" aria-hidden="true" /></span>
                <div class="min-w-0 flex-grow-1">
                  <p class="ch-label">Email</p>
                  <a :href="`mailto:${profile.email}`" class="ch-value">{{ profile.email }}</a>
                </div>
                <button type="button" class="copy-btn" :aria-label="copied ? 'Email copied' : 'Copy email address'" @click="copyEmail">
                  <Check v-if="copied" :size="16" aria-hidden="true" />
                  <Copy v-else :size="16" aria-hidden="true" />
                </button>
                <span class="visually-hidden" aria-live="polite">{{ copied ? 'Email copied to clipboard' : '' }}</span>
              </li>
              <li v-for="c in channels" :key="c.label" class="channel">
                <span class="icon-badge"><component :is="c.icon" :size="18" aria-hidden="true" /></span>
                <div class="min-w-0">
                  <p class="ch-label">{{ c.label }}</p>
                  <a :href="c.href" target="_blank" rel="noopener noreferrer" class="ch-value">{{ c.value }}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 3.4rem;
  background:
    radial-gradient(circle at 88% 8%, #a8577f 0, transparent 46%),
    radial-gradient(circle at 10% 110%, #6a4a86 0, transparent 50%),
    var(--ink);
  border-color: var(--ink);
  border-radius: 48px;
  color: #f3dfea;
}
.contact .eyebrow {
  color: #f3b9c9;
}
.contact .section-title {
  color: #fff4f3;
}
.contact .section-title em {
  color: #f3b9c9;
}
.lead-text {
  color: #e0cbe0;
  font-size: 1.07rem;
}
.contact .btn-accent {
  background: #fff4f3;
  color: var(--ink);
  border-color: #fff4f3;
}
.contact .btn-accent:hover {
  background: var(--accent-soft);
  border-color: var(--accent-soft);
}
.contact .btn-ghost {
  color: #fff4f3;
  border-color: rgba(255, 244, 243, 0.5);
}
.contact .btn-ghost:hover {
  background: #fff4f3;
  color: var(--ink);
}
.channel {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.15rem;
  border: 1px solid rgba(255, 244, 243, 0.15);
  border-radius: 18px;
  background: rgba(255, 244, 243, 0.05);
}
.channel .icon-badge {
  background: rgba(255, 244, 243, 0.1);
  color: var(--accent-soft);
}
.min-w-0 {
  min-width: 0;
}
.ch-label {
  font-size: 0.78rem;
  color: #cbb0cb;
  margin: 0;
}
.ch-value {
  color: #fff4f3;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.ch-value:hover {
  color: #f3b9c9;
}
.copy-btn {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(255, 244, 243, 0.25);
  background: transparent;
  color: #f3dfea;
}
.copy-btn:hover {
  background: #fff4f3;
  color: var(--ink);
}
@media (max-width: 575.98px) {
  .contact {
    padding: 1.7rem;
  }
}
</style>
