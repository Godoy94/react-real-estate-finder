import { Link } from 'react-router-dom'
import { PropertyCard } from '../components/PropertyCard'
import { PropertyGridSkeleton } from '../components/Skeleton'
import { useCollections } from '../context/CollectionsContext'
import { usePropertiesByIds } from '../hooks/useProperties'

export function FavoritesPage() {
  const { favorites, clearFavorites } = useCollections()
  const { data, isLoading } = usePropertiesByIds(favorites)

  return (
    <div className="container">
      <div className="page-head">
        <h1>Meus favoritos</h1>
        {favorites.length > 0 && (
          <button type="button" className="btn btn--ghost" onClick={clearFavorites}>
            Limpar favoritos
          </button>
        )}
      </div>
      {favorites.length === 0 ? (
        <div className="empty">
          <p>Você ainda não salvou nenhum imóvel.</p>
          <Link to="/" className="btn btn--primary">
            Explorar imóveis
          </Link>
        </div>
      ) : isLoading ? (
        <PropertyGridSkeleton count={3} />
      ) : (
        <div className="grid grid--3">
          {(data ?? []).map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  )
}
