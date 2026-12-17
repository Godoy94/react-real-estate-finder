import { Link, useParams } from 'react-router-dom'
import { ContactForm } from '../components/ContactForm'
import { Gallery } from '../components/Gallery'
import { PropertyCard } from '../components/PropertyCard'
import { typeLabel } from '../utils/labels'
import { PropertyMap } from '../components/PropertyMap'
import { PropertyGridSkeleton } from '../components/Skeleton'
import { useCollections } from '../context/CollectionsContext'
import { useProperty, useSimilarProperties } from '../hooks/useProperties'
import { formatArea, formatBRL } from '../utils/format'

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: property, isLoading, isError } = useProperty(id)
  const { data: similar } = useSimilarProperties(property)
  const { isFavorite, toggleFavorite, isComparing, toggleCompare } = useCollections()

  if (isLoading) {
    return (
      <div className="container">
        <PropertyGridSkeleton count={3} />
      </div>
    )
  }

  if (isError || !property) {
    return (
      <div className="container empty">
        <h1>Imóvel não encontrado</h1>
        <p>O imóvel que você procura não existe ou foi removido.</p>
        <Link to="/" className="btn btn--primary">
          Voltar para a busca
        </Link>
      </div>
    )
  }

  const favorite = isFavorite(property.id)
  const comparing = isComparing(property.id)
  const isRent = property.purpose === 'aluguel'

  return (
    <div className="container detail">
      <nav className="breadcrumb" aria-label="Você está em">
        <Link to="/">Imóveis</Link> <span aria-hidden="true">/</span>{' '}
        <Link to={`/?bairro=${encodeURIComponent(property.neighborhood)}`}>{property.neighborhood}</Link>{' '}
        <span aria-hidden="true">/</span> <span aria-current="page">{property.title}</span>
      </nav>

      <div className="detail__layout">
        <div className="detail__main">
          <Gallery property={property} />

          <div className="detail__head">
            <div>
              <span className={`badge badge--${property.purpose}`}>{isRent ? 'Aluguel' : 'Venda'}</span>{' '}
              <span className="badge badge--neutral">{typeLabel[property.type]}</span>
              <h1>{property.title}</h1>
              <p className="detail__address">{property.address}</p>
            </div>
            <div className="detail__actions">
              <button
                type="button"
                className={`btn btn--ghost${favorite ? ' is-active' : ''}`}
                aria-pressed={favorite}
                onClick={() => toggleFavorite(property.id)}
              >
                <span aria-hidden="true">{favorite ? '♥' : '♡'}</span> {favorite ? 'Favoritado' : 'Favoritar'}
              </button>
              <button
                type="button"
                className={`btn btn--ghost${comparing ? ' is-active' : ''}`}
                aria-pressed={comparing}
                onClick={() => toggleCompare(property.id)}
              >
                {comparing ? 'Na comparação' : 'Comparar'}
              </button>
            </div>
          </div>

          <ul className="detail__specs">
            <li>
              <strong>{formatArea(property.area)}</strong>
              <span>Área útil</span>
            </li>
            <li>
              <strong>{property.bedrooms}</strong>
              <span>{property.bedrooms === 1 ? 'Quarto' : 'Quartos'}</span>
            </li>
            <li>
              <strong>{property.bathrooms}</strong>
              <span>{property.bathrooms === 1 ? 'Banheiro' : 'Banheiros'}</span>
            </li>
            <li>
              <strong>{property.parking}</strong>
              <span>{property.parking === 1 ? 'Vaga' : 'Vagas'}</span>
            </li>
          </ul>

          <section aria-labelledby="descricao">
            <h2 id="descricao">Descrição</h2>
            <p>{property.description}</p>
          </section>

          <section aria-labelledby="comodidades">
            <h2 id="comodidades">Comodidades</h2>
            <ul className="amenities">
              {property.amenities.map((a) => (
                <li key={a}>✓ {a}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="localizacao">
            <h2 id="localizacao">Localização</h2>
            <PropertyMap properties={[property]} focusId={property.id} className="map--detail" label="Mapa de localização do imóvel" />
          </section>
        </div>

        <aside className="detail__side">
          <div className="price-box">
            <p className="price-box__price">
              {formatBRL(property.price)}
              {isRent && <span>/mês</span>}
            </p>
            <dl className="price-box__fees">
              <div>
                <dt>Condomínio</dt>
                <dd>{property.condoFee ? formatBRL(property.condoFee) : 'Isento'}</dd>
              </div>
              <div>
                <dt>IPTU{isRent ? ' (mensal)' : ''}</dt>
                <dd>{formatBRL(property.iptu)}</dd>
              </div>
              <div>
                <dt>Preço por m²</dt>
                <dd>{formatBRL(property.price / property.area, true)}</dd>
              </div>
            </dl>
            {!isRent && (
              <Link to={`/financiamento?valor=${property.price}`} className="btn btn--secondary btn--block">
                Simular financiamento
              </Link>
            )}
          </div>
          <ContactForm propertyTitle={property.title} />
        </aside>
      </div>

      {similar && similar.length > 0 && (
        <section className="similar" aria-labelledby="semelhantes">
          <h2 id="semelhantes">Imóveis semelhantes</h2>
          <div className="grid grid--3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
