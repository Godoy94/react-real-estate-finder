import '@testing-library/jest-dom/vitest'
import { beforeEach, vi } from 'vitest'

// O Leaflet depende de medições de layout que o jsdom não fornece; nos testes o mapa é substituído
// por um componente simples que lista os marcadores recebidos.
vi.mock('../components/PropertyMap', async () => {
  const { createElement } = await import('react')
  return {
    PropertyMap: ({ properties, highlightedId }: { properties: { id: string; title: string }[]; highlightedId?: string | null }) =>
      createElement(
        'div',
        { 'data-testid': 'property-map', 'aria-label': 'Mapa de imóveis' },
        properties.map((p) =>
          createElement(
            'span',
            { key: p.id, 'data-testid': 'map-marker', 'data-highlighted': highlightedId === p.id ? 'true' : 'false' },
            p.title,
          ),
        ),
      ),
  }
})

beforeEach(() => {
  window.localStorage.clear()
})
