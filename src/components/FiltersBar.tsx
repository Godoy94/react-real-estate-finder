import { neighborhoods } from '../data/properties'
import type { PropertyFilters } from '../types/property'
import { countActiveFilters, PROPERTY_TYPES, SORT_OPTIONS } from '../utils/filters'

interface Props {
  filters: PropertyFilters
  onChange: (next: PropertyFilters) => void
  onReset: () => void
  resultCount: number
}

function toInput(value: number | undefined): string {
  return value === undefined ? '' : String(value)
}

function parsePrice(raw: string): number | undefined {
  if (raw.trim() === '') return undefined
  const n = Number(raw)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

export function FiltersBar({ filters, onChange, onReset, resultCount }: Props) {
  const update = (patch: Partial<PropertyFilters>) => {
    const next = { ...filters, ...patch }
    for (const key of Object.keys(next) as (keyof PropertyFilters)[]) {
      if (next[key] === undefined || next[key] === '') delete next[key]
    }
    onChange(next)
  }

  // Os campos de texto são não controlados e remontam (via key) quando o valor na URL muda,
  // por exemplo ao voltar no navegador ou limpar os filtros.
  const commitPrices = (minRaw: string, maxRaw: string) => {
    update({ minPrice: parsePrice(minRaw), maxPrice: parsePrice(maxRaw) })
  }

  const active = countActiveFilters(filters)

  return (
    <form className="filters" role="search" aria-label="Filtros de imóveis" onSubmit={(e) => e.preventDefault()}>
      <fieldset className="segmented">
        <legend className="sr-only">Finalidade</legend>
        {(
          [
            [undefined, 'Todos'],
            ['venda', 'Comprar'],
            ['aluguel', 'Alugar'],
          ] as const
        ).map(([value, label]) => (
          <label key={label} className={'segmented__item' + (filters.purpose === value ? ' is-active' : '')}>
            <input
              type="radio"
              name="finalidade"
              checked={filters.purpose === value}
              onChange={() => update({ purpose: value })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div className="filters__grid">
        <div className="field">
          <label htmlFor="f-busca">Busca</label>
          <input
            id="f-busca"
            type="search"
            placeholder="Bairro, rua ou cidade"
            key={'q-' + (filters.query ?? '')}
            defaultValue={filters.query ?? ''}
            onBlur={(e) => update({ query: e.target.value.trim() || undefined })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') update({ query: e.currentTarget.value.trim() || undefined })
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="f-tipo">Tipo de imóvel</label>
          <select
            id="f-tipo"
            value={filters.type ?? ''}
            onChange={(e) => update({ type: (e.target.value || undefined) as PropertyFilters['type'] })}
          >
            <option value="">Todos os tipos</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="f-bairro">Bairro</label>
          <select
            id="f-bairro"
            value={filters.neighborhood ?? ''}
            onChange={(e) => update({ neighborhood: e.target.value || undefined })}
          >
            <option value="">Todos os bairros</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="f-quartos">Quartos</label>
          <select
            id="f-quartos"
            value={filters.bedrooms ?? ''}
            onChange={(e) => update({ bedrooms: e.target.value ? Number(e.target.value) : undefined })}
          >
            <option value="">Qualquer</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>

        <div className="field field--price">
          <label htmlFor="f-min">Preço mínimo (R$)</label>
          <input
            id="f-min"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="Sem mínimo"
            key={'min-' + (filters.minPrice ?? '')}
            defaultValue={toInput(filters.minPrice)}
            onBlur={(e) => commitPrices(e.target.value, toInput(filters.maxPrice))}
            onKeyDown={(e) =>
              e.key === 'Enter' && commitPrices(e.currentTarget.value, toInput(filters.maxPrice))
            }
          />
        </div>

        <div className="field field--price">
          <label htmlFor="f-max">Preço máximo (R$)</label>
          <input
            id="f-max"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="Sem máximo"
            key={'max-' + (filters.maxPrice ?? '')}
            defaultValue={toInput(filters.maxPrice)}
            onBlur={(e) => commitPrices(toInput(filters.minPrice), e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && commitPrices(toInput(filters.minPrice), e.currentTarget.value)
            }
          />
        </div>

        <div className="field">
          <label htmlFor="f-ordem">Ordenar por</label>
          <select
            id="f-ordem"
            value={filters.sort ?? 'relevancia'}
            onChange={(e) => update({ sort: e.target.value as PropertyFilters['sort'] })}
          >
            {SORT_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filters__footer">
        <p className="filters__count" aria-live="polite">
          <strong>{resultCount}</strong> {resultCount === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}
        </p>
        {active > 0 && (
          <button type="button" className="btn btn--ghost" onClick={onReset}>
            Limpar filtros ({active})
          </button>
        )}
      </div>
    </form>
  )
}
