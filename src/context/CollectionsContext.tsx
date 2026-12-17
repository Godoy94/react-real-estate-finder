import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { useLocalStorageList } from '../hooks/useLocalStorageList'

export const FAVORITES_KEY = 'moradasp:favoritos'
export const COMPARE_KEY = 'moradasp:comparar'
export const MAX_COMPARE = 3

interface CollectionsValue {
  favorites: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
  compare: string[]
  isComparing: (id: string) => boolean
  /** Alterna o imóvel na comparação. Retorna false se o limite de 3 já foi atingido. */
  toggleCompare: (id: string) => boolean
  clearCompare: () => void
  notice: string | null
  dismissNotice: () => void
}

const CollectionsContext = createContext<CollectionsValue | null>(null)

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorageList(FAVORITES_KEY)
  const [compare, setCompare] = useLocalStorageList(COMPARE_KEY)
  const [notice, setNotice] = useState<string | null>(null)

  const toggleFavorite = useCallback(
    (id: string) => setFavorites((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id])),
    [setFavorites],
  )

  const toggleCompare = useCallback(
    (id: string) => {
      if (compare.includes(id)) {
        setCompare((current) => current.filter((x) => x !== id))
        return true
      }
      if (compare.length >= MAX_COMPARE) {
        setNotice(`Você pode comparar até ${MAX_COMPARE} imóveis. Remova um para adicionar outro.`)
        return false
      }
      setCompare((current) => (current.includes(id) || current.length >= MAX_COMPARE ? current : [...current, id]))
      return true
    },
    [compare, setCompare],
  )

  const value = useMemo<CollectionsValue>(
    () => ({
      favorites,
      isFavorite: (id) => favorites.includes(id),
      toggleFavorite,
      clearFavorites: () => setFavorites(() => []),
      compare,
      isComparing: (id) => compare.includes(id),
      toggleCompare,
      clearCompare: () => setCompare(() => []),
      notice,
      dismissNotice: () => setNotice(null),
    }),
    [favorites, toggleFavorite, setFavorites, compare, toggleCompare, setCompare, notice],
  )

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCollections(): CollectionsValue {
  const ctx = useContext(CollectionsContext)
  if (!ctx) throw new Error('useCollections deve ser usado dentro de CollectionsProvider')
  return ctx
}
