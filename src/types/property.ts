export type PropertyType = 'apartamento' | 'casa' | 'cobertura' | 'studio' | 'kitnet'
export type Purpose = 'venda' | 'aluguel'

export interface Property {
  id: string
  title: string
  type: PropertyType
  purpose: Purpose
  /** Preço de venda (venda) ou aluguel mensal (aluguel), em reais. */
  price: number
  condoFee: number
  iptu: number
  bedrooms: number
  bathrooms: number
  parking: number
  area: number
  neighborhood: string
  city: string
  address: string
  lat: number
  lng: number
  description: string
  amenities: string[]
  featured: boolean
}

export interface PropertyFilters {
  purpose?: Purpose
  type?: PropertyType
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  neighborhood?: string
  query?: string
  sort?: SortOption
}

export type SortOption = 'relevancia' | 'menor-preco' | 'maior-preco' | 'maior-area'
