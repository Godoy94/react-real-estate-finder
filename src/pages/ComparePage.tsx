import { Link } from 'react-router-dom'
import { PropertyImage } from '../components/PropertyImage'
import { typeLabel } from '../utils/labels'
import { PropertyGridSkeleton } from '../components/Skeleton'
import { MAX_COMPARE, useCollections } from '../context/CollectionsContext'
import { usePropertiesByIds } from '../hooks/useProperties'
import type { Property } from '../types/property'
import { formatBRL } from '../utils/format'

interface Row {
  label: string
  value: (p: Property) => string
  /** Destaca o "melhor" valor: 'min' ou 'max'. */
  best?: 'min' | 'max'
  numeric?: (p: Property) => number
}

const rows: Row[] = [
  { label: 'Finalidade', value: (p) => (p.purpose === 'venda' ? 'Venda' : 'Aluguel') },
  { label: 'Tipo', value: (p) => typeLabel[p.type] },
  { label: 'Preço', value: (p) => formatBRL(p.price) + (p.purpose === 'aluguel' ? '/mês' : ''), best: 'min', numeric: (p) => p.price },
  {
    label: 'Preço por m²',
    value: (p) => formatBRL(p.price / p.area, true),
    best: 'min',
    numeric: (p) => p.price / p.area,
  },
  { label: 'Área útil', value: (p) => `${p.area} m²`, best: 'max', numeric: (p) => p.area },
  { label: 'Quartos', value: (p) => String(p.bedrooms), best: 'max', numeric: (p) => p.bedrooms },
  { label: 'Banheiros', value: (p) => String(p.bathrooms), best: 'max', numeric: (p) => p.bathrooms },
  { label: 'Vagas', value: (p) => String(p.parking), best: 'max', numeric: (p) => p.parking },
  { label: 'Condomínio', value: (p) => (p.condoFee ? formatBRL(p.condoFee) : 'Isento'), best: 'min', numeric: (p) => p.condoFee },
  { label: 'IPTU', value: (p) => formatBRL(p.iptu) },
  { label: 'Bairro', value: (p) => `${p.neighborhood}, ${p.city}` },
  { label: 'Comodidades', value: (p) => p.amenities.join(', ') },
]

function bestIds(list: Property[], row: Row): Set<string> {
  if (!row.best || !row.numeric || list.length < 2) return new Set()
  const values = list.map(row.numeric)
  const target = row.best === 'min' ? Math.min(...values) : Math.max(...values)
  if (values.every((v) => v === target)) return new Set()
  return new Set(list.filter((p) => row.numeric?.(p) === target).map((p) => p.id))
}

export function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useCollections()
  const { data, isLoading } = usePropertiesByIds(compare)
  const list = data ?? []

  return (
    <div className="container">
      <div className="page-head">
        <h1>Comparar imóveis</h1>
        {compare.length > 0 && (
          <button type="button" className="btn btn--ghost" onClick={clearCompare}>
            Limpar comparação
          </button>
        )}
      </div>

      {compare.length === 0 ? (
        <div className="empty">
          <p>Selecione até {MAX_COMPARE} imóveis na busca usando a opção "Comparar".</p>
          <Link to="/" className="btn btn--primary">
            Explorar imóveis
          </Link>
        </div>
      ) : isLoading ? (
        <PropertyGridSkeleton count={3} />
      ) : (
        <>
          {compare.length < 2 && <p className="hint">Adicione mais um imóvel para comparar lado a lado.</p>}
          <div className="table-wrap">
            <table className="compare-table">
              <caption className="sr-only">Comparação lado a lado dos imóveis selecionados</caption>
              <thead>
                <tr>
                  <th scope="col">Característica</th>
                  {list.map((p) => (
                    <th scope="col" key={p.id}>
                      <PropertyImage property={p} className="compare-table__img" />
                      <Link to={`/imoveis/${p.id}`}>{p.title}</Link>
                      <button
                        type="button"
                        className="btn btn--link"
                        onClick={() => toggleCompare(p.id)}
                        aria-label={`Remover ${p.title} da comparação`}
                      >
                        Remover
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const best = bestIds(list, row)
                  return (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {list.map((p) => (
                        <td key={p.id} className={best.has(p.id) ? 'is-best' : undefined}>
                          {row.value(p)}
                          {best.has(p.id) && <span className="sr-only"> (melhor)</span>}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="hint">Os valores destacados indicam a melhor opção em cada linha.</p>
        </>
      )}
    </div>
  )
}
