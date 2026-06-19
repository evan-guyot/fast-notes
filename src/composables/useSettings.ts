import { ref } from 'vue'
import type { Settings } from '@/types/settings'
import { DEFAULT_SETTINGS } from '@/types/settings'

import type { InjectionKey, Ref } from 'vue'

export interface SettingsContext {
  settings: Ref<Settings>
  updateSettings: (patch: Partial<Settings>) => void
}

export const SETTINGS_KEY: InjectionKey<SettingsContext> = Symbol('settings')

export function useSettingsProvider(): SettingsContext {
  const settings = ref<Settings>({ ...DEFAULT_SETTINGS })

  function updateSettings(patch: Partial<Settings>): void {
    settings.value = { ...settings.value, ...patch }
  }

  return { settings, updateSettings }
}
