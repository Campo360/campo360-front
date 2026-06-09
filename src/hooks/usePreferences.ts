import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from 'react'
import Toast from 'react-native-toast-message'

export interface Preferences {
  notifManutencao: boolean
  alertasClimaticos: boolean
  lembretesVacina: boolean
}

const STORAGE_KEYS: Record<keyof Preferences, string> = {
  notifManutencao: '@prefs:notif_manutencao',
  alertasClimaticos: '@prefs:alertas_climaticos',
  lembretesVacina: '@prefs:lembretes_vacina',
}

const DEFAULTS: Preferences = {
  notifManutencao: true,
  alertasClimaticos: true,
  lembretesVacina: false,
}

export async function readPref<K extends keyof Preferences>(key: K): Promise<Preferences[K]> {
  const val = await AsyncStorage.getItem(STORAGE_KEYS[key])
  return (val !== null ? val === 'true' : DEFAULTS[key]) as Preferences[K]
}

export function usePreferences() {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULTS)

  useEffect(() => {
    async function load() {
      const entries = await Promise.all(
        (Object.keys(STORAGE_KEYS) as (keyof Preferences)[]).map(async (key) => {
          const val = await AsyncStorage.getItem(STORAGE_KEYS[key])
          return [key, val !== null ? val === 'true' : DEFAULTS[key]] as const
        })
      )
      setPrefs(Object.fromEntries(entries) as Preferences)
    }
    load()
  }, [])

  async function toggle(key: keyof Preferences, value: boolean) {
    setPrefs((prev) => ({ ...prev, [key]: value }))
    await AsyncStorage.setItem(STORAGE_KEYS[key], String(value))

    const isNotifKey = key === 'notifManutencao' || key === 'lembretesVacina'
    if (isNotifKey && value) {
      Toast.show({
        type: 'info',
        text1: 'Notificações ativas',
        text2: 'Certifique-se de que as notificações do Campo360 estão liberadas nas configurações do dispositivo.',
      })
    }
  }

  return { prefs, toggle }
}
