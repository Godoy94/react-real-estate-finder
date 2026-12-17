import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiltersBar } from '../components/FiltersBar'
import { PropertyCard } from '../components/PropertyCard'
import { PropertyMap } from '../components/PropertyMap'
import { PropertyGridSkeleton } from '../components/Skeleton'
import { useProperties } from '../hooks/useProperties'
import type { PropertyFilters } from '../types/property'
import { parseFilters, serializeFilters } from '../utils/filters'

type View = 'lista' | 'mapa'

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  const { data, isLoading, isError, isFetching, refetch } = useProperties(filters)
  const [hovered, setHovered] = useState<string | null>(null)
  const [view, setView] = useState<View>('lista')

  const setFilters = useCallback(
    (next: PropertyFilters) => setSearchParams(serializeFilters(next), { replace: true }),
    [setSearchParams],
  )

  const list = data ?? []

  return (
    <div className="container home">
      <section className="hero">
        <h1>Encontre o imóvel ideal em São Paulo</h1>
        <p>Apartamentos, casas e studios para comprar ou alugar na capital e região metropolitana.</p>
      </section>

      <FiltersBar filters={filters} onChange={setFilters} onReset={() => setFilters({})} resultCount={list.length} />

      <div className="view-toggle" role="group" aria-label="Modo de visualização">
        <button type="button" aria-pressed={view === 'lista'} onClick={() => setView('lista')}>
          Lista
        </button>
        <button type="button" aria-pressed={view === 'mapa'} onClick={() => setView('mapa')}>
          Mapa
        </button>
      </div>

      <div className={`split split--${view}${isFetching && !isLoading ? ' is-fetching' : ''}`}>
        <section className="split__list" aria-label="Lista de imóveis">
          {isLoading ? (
            <PropertyGridSkeleton />
          ) : isError ? (
            <div className="empty" role="alert">
              <p>Não foi possível carregar os imóveis.</p>
              <button type="button" className="btn btn--primary" onClick={() => refetch()}>
                Tentar novamente
              </button>
            </div>
          ) : list.length === 0 ? (
            <div className="empty">
              <p>Nenhum imóvel encontrado com esses filtros.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setFilters({})}>
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid">
              {list.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  highlighted={hovered === property.id}
                  onHover={setHovered}
                />
              ))}
            </div>
          )}
        </section>
        <aside className="split__map">
          <PropertyMap properties={list} highlightedId={hovered} onMarkerHover={setHovered} />
        </aside>
      </div>
    </div>
  )
}
