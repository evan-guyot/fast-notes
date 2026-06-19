<script setup lang="ts">
import { inject } from 'vue'
import { SETTINGS_KEY } from '@/composables/useSettings'
import { FONT_OPTIONS, COLOR_OPTIONS } from '@/types/settings'

const { settings, updateSettings } = inject(SETTINGS_KEY)!
</script>

<template>
  <div class="settings-page">
    <h1>Paramètres</h1>

    <section>
      <h2>Texte</h2>
      <div class="options">
        <button
          v-for="font in FONT_OPTIONS"
          :key="font.value"
          class="option-btn"
          :class="{ active: settings.fontFamily === font.value }"
          :style="{
            fontFamily: font.value,
            borderColor: settings.fontFamily === font.value ? settings.primaryColor : 'transparent',
          }"
          @click="updateSettings({ fontFamily: font.value })"
        >
          {{ font.label }}
        </button>
      </div>
    </section>

    <section>
      <h2>Couleur</h2>
      <div class="options">
        <button
          v-for="color in COLOR_OPTIONS"
          :key="color.value"
          class="color-btn"
          :class="{ active: settings.primaryColor === color.value }"
          :style="{ backgroundColor: color.value }"
          @click="updateSettings({ primaryColor: color.value })"
        ></button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.settings-page {
  padding: 2rem 1rem;
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  margin: 1.5rem 0 0.75rem;
  font-size: 1.2em;
  color: #333;
  font-weight: 600;
}

.options {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.option-btn {
  padding: 0.5rem 1rem;
  border: 2px solid transparent;
  border-radius: 6px;
  background: #f4f4f4;
  cursor: pointer;
  transition: border-color 0.2s;
}

.option-btn.active {
  background: #fff;
}

.color-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  color: white;
  font-size: 1rem;
  transition:
    border-color 0.2s,
    transform 0.1s;
}

.color-btn.active {
  border-color: #333;
  transform: scale(1.05);
}
</style>
