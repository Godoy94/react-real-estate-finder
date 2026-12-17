export function PropertyCardSkeleton() {
  return (
    <div className="card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton--media" />
      <div className="card__body">
        <div className="skeleton skeleton--line skeleton--lg" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line skeleton--sm" />
      </div>
    </div>
  )
}

export function PropertyGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid" role="status" aria-live="polite" aria-label="Carregando imóveis">
      {Array.from({ length: count }, (_, i) => (
        <PropertyCardSkeleton key={i} />
      ))}
      <span className="sr-only">Carregando imóveis…</span>
    </div>
  )
}
