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
              Interested in collaborating or discussing AI/ML opportunities? Let's connect.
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
  padding: 3rem;
  background:
    radial-gradient(600px 300px at 0% 0%, rgba(94, 234, 212, 0.07), transparent 70%),
    radial-gradient(500px 300px at 100% 100%, rgba(129, 140, 248, 0.08), transparent 70%),
    var(--surface);
}
.lead-text {
  color: var(--text-muted);
  font-size: 1.05rem;
}
.channel {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(7, 11, 22, 0.5);
}
.min-w-0 {
  min-width: 0;
}
.ch-label {
  font-size: 0.78rem;
  color: var(--text-dim);
  margin: 0;
}
.ch-value {
  color: var(--text);
  font-weight: 500;
  word-break: break-all;
}
.ch-value:hover {
  color: var(--accent);
}
.copy-btn {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
}
.copy-btn:hover {
  color: var(--accent);
  border-color: rgba(94, 234, 212, 0.4);
}
@media (max-width: 575.98px) {
  .contact {
    padding: 1.6rem;
  }
}
</style>
