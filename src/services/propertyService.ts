import { properties } from '../data/properties'
import type { Property, PropertyFilters } from '../types/property'
import { applyFilters } from '../utils/filters'

export const MOCK_LATENCY_MS = 600

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Serviço mock que simula uma API de imóveis com latência de rede. */
export async function fetchProperties(filters: PropertyFilters = {}, latency = MOCK_LATENCY_MS): Promise<Property[]> {
  await delay(latency)
  return applyFilters(properties, filters)
}

export async function fetchPropertyById(id: string, latency = MOCK_LATENCY_MS): Promise<Property> {
  await delay(latency)
  const found = properties.find((p) => p.id === id)
  if (!found) throw new Error('Imóvel não encontrado')
  return found
}

export async function fetchPropertiesByIds(ids: string[], latency = MOCK_LATENCY_MS): Promise<Property[]> {
  await delay(latency)
  return ids.map((id) => properties.find((p) => p.id === id)).filter((p): p is Property => Boolean(p))
}

export async function fetchSimilarProperties(property: Property, latency = MOCK_LATENCY_MS): Promise<Property[]> {
  await delay(latency)
  return properties
    .filter((p) => p.id !== property.id && p.purpose === property.purpose)
    .sort((a, b) => {
      const score = (p: Property) =>
        (p.neighborhood === property.neighborhood ? 0 : 1) + Math.abs(p.price - property.price) / property.price
      return score(a) - score(b)
    })
    .slice(0, 3)
}
