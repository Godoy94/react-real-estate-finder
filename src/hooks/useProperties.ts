import { useQuery } from '@tanstack/react-query'
import {
  fetchProperties,
  fetchPropertiesByIds,
  fetchPropertyById,
  fetchSimilarProperties,
} from '../services/propertyService'
import type { Property, PropertyFilters } from '../types/property'

export function useProperties(filters: PropertyFilters) {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => fetchProperties(filters),
    placeholderData: (previous) => previous,
  })
}

export function useProperty(id: string | undefined) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchPropertyById(id ?? ''),
    enabled: Boolean(id),
    retry: false,
  })
}

export function usePropertiesByIds(ids: string[]) {
  return useQuery({
    queryKey: ['properties-by-ids', ids],
    queryFn: () => fetchPropertiesByIds(ids),
  })
}

export function useSimilarProperties(property: Property | undefined) {
  return useQuery({
    queryKey: ['similar', property?.id],
    queryFn: () => fetchSimilarProperties(property as Property),
    enabled: Boolean(property),
  })
}
