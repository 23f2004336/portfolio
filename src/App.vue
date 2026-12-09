<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AchievementsSection from './components/AchievementsSection.vue'
import EducationSection from './components/EducationSection.vue'
import ExploringSection from './components/ExploringSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectModal from './components/ProjectModal.vue'

const activeProject = ref(null)
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <NavBar />
  <main id="main">
    <HeroSection />
    <AboutSection />
    <ProjectsSection @open="activeProject = $event" />
    <SkillsSection />
    <AchievementsSection />
    <EducationSection />
    <ExploringSection />
    <ContactSection />
  </main>
  <SiteFooter />
  <ProjectModal :project="activeProject" @close="activeProject = null" />
</template>
