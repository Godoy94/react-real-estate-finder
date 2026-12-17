import type { Property, PropertyFilters, PropertyType, Purpose, SortOption } from '../types/property'

export const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'casa', label: 'Casa' },
  { value: 'cobertura', label: 'Cobertura' },
  { value: 'studio', label: 'Studio' },
  { value: 'kitnet', label: 'Kitnet' },
]

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevancia', label: 'Relevância' },
  { value: 'menor-preco', label: 'Menor preço' },
  { value: 'maior-preco', label: 'Maior preço' },
  { value: 'maior-area', label: 'Maior área' },
]

function parseNumber(raw: string | null): number | undefined {
  if (raw === null || raw.trim() === '') return undefined
  const n = Number(raw)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

function isType(value: string | null): value is PropertyType {
  return PROPERTY_TYPES.some((t) => t.value === value)
}

function isPurpose(value: string | null): value is Purpose {
  return value === 'venda' || value === 'aluguel'
}

function isSort(value: string | null): value is SortOption {
  return SORT_OPTIONS.some((s) => s.value === value)
}

/** Lê os filtros a partir dos parâmetros da URL, ignorando valores inválidos. */
export function parseFilters(params: URLSearchParams): PropertyFilters {
  const filters: PropertyFilters = {}
  const purpose = params.get('finalidade')
  const type = params.get('tipo')
  const sort = params.get('ordem')
  const neighborhood = params.get('bairro')
  const query = params.get('q')

  if (isPurpose(purpose)) filters.purpose = purpose
  if (isType(type)) filters.type = type
  const min = parseNumber(params.get('precoMin'))
  const max = parseNumber(params.get('precoMax'))
  if (min !== undefined) filters.minPrice = min
  if (max !== undefined) filters.maxPrice = max
  const bedrooms = parseNumber(params.get('quartos'))
  if (bedrooms !== undefined && bedrooms >= 1) filters.bedrooms = Math.floor(bedrooms)
  if (neighborhood) filters.neighborhood = neighborhood
  if (query && query.trim()) filters.query = query.trim()
  if (isSort(sort) && sort !== 'relevancia') filters.sort = sort
  return filters
}

/** Serializa os filtros para a URL, omitindo valores vazios. */
export function serializeFilters(filters: PropertyFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.purpose) params.set('finalidade', filters.purpose)
  if (filters.type) params.set('tipo', filters.type)
  if (filters.minPrice !== undefined) params.set('precoMin', String(filters.minPrice))
  if (filters.maxPrice !== undefined) params.set('precoMax', String(filters.maxPrice))
  if (filters.bedrooms !== undefined) params.set('quartos', String(filters.bedrooms))
  if (filters.neighborhood) params.set('bairro', filters.neighborhood)
  if (filters.query) params.set('q', filters.query)
  if (filters.sort && filters.sort !== 'relevancia') params.set('ordem', filters.sort)
  return params
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function matchesFilters(property: Property, filters: PropertyFilters): boolean {
  if (filters.purpose && property.purpose !== filters.purpose) return false
  if (filters.type && property.type !== filters.type) return false
  if (filters.minPrice !== undefined && property.price < filters.minPrice) return false
  if (filters.maxPrice !== undefined && property.price > filters.maxPrice) return false
  if (filters.bedrooms !== undefined && property.bedrooms < filters.bedrooms) return false
  if (filters.neighborhood && property.neighborhood !== filters.neighborhood) return false
  if (filters.query) {
    const haystack = normalize(`${property.title} ${property.neighborhood} ${property.city} ${property.address}`)
    if (!haystack.includes(normalize(filters.query))) return false
  }
  return true
}

export function sortProperties(list: Property[], sort: SortOption = 'relevancia'): Property[] {
  const copy = [...list]
  switch (sort) {
    case 'menor-preco':
      return copy.sort((a, b) => a.price - b.price)
    case 'maior-preco':
      return copy.sort((a, b) => b.price - a.price)
    case 'maior-area':
      return copy.sort((a, b) => b.area - a.area)
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}

export function applyFilters(list: Property[], filters: PropertyFilters): Property[] {
  return sortProperties(
    list.filter((p) => matchesFilters(p, filters)),
    filters.sort,
  )
}

export function countActiveFilters(filters: PropertyFilters): number {
  return [filters.purpose, filters.type, filters.minPrice, filters.maxPrice, filters.bedrooms, filters.neighborhood, filters.query].filter(
    (v) => v !== undefined && v !== '',
  ).length
}
