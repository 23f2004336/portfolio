<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { X, Github, ExternalLink, Info } from 'lucide-vue-next'
import AppIcon from './AppIcon.vue'

const props = defineProps({ project: { type: Object, default: null } })
const emit = defineEmits(['close'])

const dialog = ref(null)
let lastFocus = null

function onKey(e) {
  if (e.key === 'Escape') emit('close')
  if (e.key === 'Tab' && dialog.value) {
    // Keep keyboard focus inside the dialog
    const f = dialog.value.querySelectorAll('a[href], button:not([disabled])')
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.project,
  async (p) => {
    if (p) {
      lastFocus = document.activeElement
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', onKey)
      await nextTick()
      dialog.value?.querySelector('.close-btn')?.focus()
    } else {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      lastFocus?.focus?.()
    }
  },
)
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="project" class="backdrop" @click.self="emit('close')">
        <div
          ref="dialog"
          class="dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`dlg-${project.id}`"
        >
          <header class="dlg-head">
            <div class="d-flex align-items-center gap-3">
              <span class="icon-badge"><AppIcon :name="project.icon" /></span>
              <div>
                <p class="category mb-0">{{ project.category }}</p>
                <h2 :id="`dlg-${project.id}`" class="dlg-title">{{ project.title }}</h2>
              </div>
            </div>
            <button type="button" class="close-btn" aria-label="Close project details" @click="emit('close')">
              <X :size="20" aria-hidden="true" />
            </button>
          </header>

          <div class="dlg-body">
            <p class="summary">{{ project.summary }}</p>

            <dl class="metrics">
              <div v-for="m in project.metrics" :key="m.label" class="metric">
                <dt>{{ m.value }}</dt>
                <dd>{{ m.label }}</dd>
              </div>
            </dl>

            <h3 class="block-title">The problem</h3>
            <p class="text">{{ project.problem }}</p>

            <h3 class="block-title">Approach and implementation</h3>
            <ol class="steps">
              <li v-for="(s, i) in project.approach" :key="i">{{ s }}</li>
            </ol>

            <div v-if="project.notes" class="note">
              <Info :size="18" aria-hidden="true" class="flex-shrink-0 mt-1" />
              <p class="mb-0">{{ project.notes }}</p>
            </div>

            <h3 class="block-title">Technologies</h3>
            <ul class="list-unstyled d-flex flex-wrap gap-2 mb-0">
              <li v-for="t in project.tech" :key="t" class="chip plain">{{ t }}</li>
            </ul>
          </div>

          <footer class="dlg-foot">
            <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" class="btn-ghost btn-sm-pad">
              <Github :size="16" aria-hidden="true" /> View code
            </a>
            <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" class="btn-accent btn-sm-pad">
              <ExternalLink :size="16" aria-hidden="true" /> Live demo
            </a>
            <span v-if="!project.demo" class="no-demo">No live demo for this project</span>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(59, 33, 64, 0.45);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}
.dialog {
  width: 100%;
  max-width: 840px;
  max-height: calc(100vh - 2.5rem);
  max-height: calc(100dvh - 2.5rem);
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 28px;
  box-shadow: 0 40px 80px -30px rgba(59, 33, 64, 0.5);
  overflow: hidden;
}
.dlg-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.6rem 1.9rem 1.3rem;
  border-bottom: 1px solid var(--border);
}
.category {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent);
}
.dlg-title {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 2rem;
  line-height: 1.1;
  margin: 0.15rem 0 0;
}
.close-btn {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1.5px solid var(--border-strong);
  background: transparent;
  color: var(--ink);
}
.close-btn:hover {
  background: var(--ink);
  color: var(--bg);
  border-color: var(--ink);
}
.dlg-body {
  padding: 1.6rem 1.9rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.summary {
  font-size: 1.08rem;
  color: var(--text);
}
.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.6rem;
  margin: 1.3rem 0 0.5rem;
}
.metric {
  background: var(--bg);
  border-radius: var(--radius-sm);
  padding: 0.9rem 1rem;
}
.metric dt {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 1.7rem;
  line-height: 1.1;
  color: var(--ink);
}
.metric dd {
  margin: 0.2rem 0 0;
  font-size: 0.8rem;
  color: var(--text-dim);
}
.block-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent);
  margin: 1.9rem 0 0.8rem;
}
.text {
  color: var(--text-muted);
}
.steps {
  padding-left: 0;
  list-style: none;
  counter-reset: step;
  margin: 0;
}
.steps li {
  counter-increment: step;
  position: relative;
  padding: 0 0 0.9rem 2.6rem;
  color: var(--text-muted);
}
.steps li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0.05rem;
  width: 1.7rem;
  height: 1.7rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 0.8rem;
  font-weight: 700;
}
.note {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.75rem;
  padding: 1rem 1.1rem;
  border-radius: var(--radius-sm);
  background: #f6eef9;
  border: 1px solid #dfd0ea;
  color: #54386b;
  font-size: 0.94rem;
}
.dlg-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  padding: 1.1rem 1.9rem;
  border-top: 1px solid var(--border);
}
.no-demo {
  font-size: 0.86rem;
  color: var(--text-dim);
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.22s var(--ease);
}
.modal-enter-active .dialog,
.modal-leave-active .dialog {
  transition: transform 0.25s var(--ease);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .dialog,
.modal-leave-to .dialog {
  transform: translateY(14px) scale(0.985);
}
@media (max-width: 575.98px) {
  .backdrop {
    padding: 0;
    align-items: flex-end;
  }
  .dialog {
    max-height: 92dvh;
    border-radius: 24px 24px 0 0;
  }
  .dlg-title {
    font-size: 1.65rem;
  }
  .dlg-head,
  .dlg-body,
  .dlg-foot {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
}
</style>
