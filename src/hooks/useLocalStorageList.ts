import { useCallback, useEffect, useState } from 'react'

function read(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

/** Lista de ids persistida em localStorage, sincronizada entre abas. */
export function useLocalStorageList(key: string) {
  const [items, setItems] = useState<string[]>(() => (typeof window === 'undefined' ? [] : read(key)))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(items))
    } catch {
      // armazenamento indisponível (modo privado etc.)
    }
  }, [key, items])

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) setItems(read(key))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [key])

  const set = useCallback((updater: (current: string[]) => string[]) => setItems(updater), [])
  return [items, set] as const
}
