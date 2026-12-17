import { Link } from 'react-router-dom'
import { useCollections } from '../context/CollectionsContext'
import type { Property } from '../types/property'
import { formatArea, formatBRL, pluralize } from '../utils/format'
import { PropertyImage } from './PropertyImage'


interface Props {
  property: Property
  highlighted?: boolean
  onHover?: (id: string | null) => void
}

export function PropertyCard({ property, highlighted = false, onHover }: Props) {
  const { isFavorite, toggleFavorite, isComparing, toggleCompare } = useCollections()
  const favorite = isFavorite(property.id)
  const comparing = isComparing(property.id)

  return (
    <article
      className={`card${highlighted ? ' card--highlighted' : ''}`}
      onMouseEnter={() => onHover?.(property.id)}
      onMouseLeave={() => onHover?.(null)}
      aria-labelledby={`title-${property.id}`}
    >
      <div className="card__media">
        <Link to={`/imoveis/${property.id}`} tabIndex={-1} aria-hidden="true">
          <PropertyImage property={property} />
        </Link>
        <span className={`badge badge--${property.purpose}`}>{property.purpose === 'venda' ? 'Venda' : 'Aluguel'}</span>
        {property.featured && <span className="badge badge--featured">Destaque</span>}
        <button
          type="button"
          className={`icon-btn card__fav${favorite ? ' is-active' : ''}`}
          aria-pressed={favorite}
          aria-label={favorite ? `Remover ${property.title} dos favoritos` : `Adicionar ${property.title} aos favoritos`}
          onClick={() => toggleFavorite(property.id)}
        >
          <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
        </button>
      </div>
      <div className="card__body">
        <p className="card__price">
          {formatBRL(property.price)}
          {property.purpose === 'aluguel' && <span className="card__period">/mês</span>}
        </p>
        <h3 className="card__title" id={`title-${property.id}`}>
          <Link to={`/imoveis/${property.id}`}>{property.title}</Link>
        </h3>
        <p className="card__location">
          {property.neighborhood}, {property.city}
        </p>
        <ul className="card__specs" aria-label="Características">
          <li>{formatArea(property.area)}</li>
          <li>{pluralize(property.bedrooms, 'quarto', 'quartos')}</li>
          <li>{pluralize(property.bathrooms, 'banheiro', 'banheiros')}</li>
          <li>{pluralize(property.parking, 'vaga', 'vagas')}</li>
        </ul>
        <label className="card__compare">
          <input type="checkbox" checked={comparing} onChange={() => toggleCompare(property.id)} />
          Comparar
        </label>
      </div>
    </article>
  )
}
