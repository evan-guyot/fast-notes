<script setup lang="ts">
import { provide } from 'vue'
import { SETTINGS_KEY, useSettingsProvider } from '@/composables/useSettings'

const settingsContext = useSettingsProvider()

provide(SETTINGS_KEY, settingsContext)
</script>

<template>
  <div id="app" :style="{ fontFamily: settingsContext.settings.value.fontFamily }">
    <nav :style="{ color: settingsContext.settings.value.primaryColor }">
      <router-link to="/">Notes</router-link>
      <span class="separator">|</span>
      <router-link to="/settings">Paramètres</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style scoped>
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.separator {
  opacity: 0.3;
}

nav a {
  text-decoration: none;
  color: inherit;
}

nav a.router-link-active {
  font-weight: bold;
}
</style>
