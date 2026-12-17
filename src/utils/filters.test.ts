import { describe, expect, it } from 'vitest'
import { properties } from '../data/properties'
import {
  applyFilters,
  countActiveFilters,
  matchesFilters,
  parseFilters,
  serializeFilters,
  sortProperties,
} from './filters'

describe('dados mock', () => {
  it('tem cerca de 30 imóveis com coordenadas na região de São Paulo', () => {
    expect(properties.length).toBeGreaterThanOrEqual(30)
    for (const p of properties) {
      expect(p.lat).toBeLessThan(-23)
      expect(p.lat).toBeGreaterThan(-24)
      expect(p.lng).toBeLessThan(-46)
      expect(p.lng).toBeGreaterThan(-47)
    }
    expect(new Set(properties.map((p) => p.id)).size).toBe(properties.length)
  })
})

describe('parseFilters / serializeFilters', () => {
  it('lê filtros válidos da URL', () => {
    const params = new URLSearchParams(
      'finalidade=aluguel&tipo=casa&precoMin=1000&precoMax=5000&quartos=2&bairro=Moema&q=parque&ordem=menor-preco',
    )
    expect(parseFilters(params)).toEqual({
      purpose: 'aluguel',
      type: 'casa',
      minPrice: 1000,
      maxPrice: 5000,
      bedrooms: 2,
      neighborhood: 'Moema',
      query: 'parque',
      sort: 'menor-preco',
    })
  })

  it('ignora valores inválidos', () => {
    const params = new URLSearchParams('finalidade=troca&tipo=castelo&precoMin=abc&precoMax=-5&quartos=0&ordem=x')
    expect(parseFilters(params)).toEqual({})
  })

  it('serializa omitindo valores vazios e é reversível', () => {
    const filters = { purpose: 'venda' as const, bedrooms: 3, neighborhood: 'Lapa' }
    const params = serializeFilters(filters)
    expect(params.toString()).toBe('finalidade=venda&quartos=3&bairro=Lapa')
    expect(parseFilters(params)).toEqual(filters)
    expect(serializeFilters({ sort: 'relevancia' }).toString()).toBe('')
  })
})

describe('applyFilters', () => {
  it('retorna todos sem filtros', () => {
    expect(applyFilters(properties, {})).toHaveLength(properties.length)
  })

  it('filtra por finalidade', () => {
    const rent = applyFilters(properties, { purpose: 'aluguel' })
    expect(rent.length).toBeGreaterThan(0)
    expect(rent.every((p) => p.purpose === 'aluguel')).toBe(true)
  })

  it('filtra por tipo e bairro combinados', () => {
    const result = applyFilters(properties, { type: 'apartamento', neighborhood: 'Pinheiros' })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.type === 'apartamento' && p.neighborhood === 'Pinheiros')).toBe(true)
  })

  it('filtra por faixa de preço', () => {
    const result = applyFilters(properties, { purpose: 'venda', minPrice: 500_000, maxPrice: 1_000_000 })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.price >= 500_000 && p.price <= 1_000_000)).toBe(true)
  })

  it('filtra por número mínimo de quartos', () => {
    const result = applyFilters(properties, { bedrooms: 3 })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.bedrooms >= 3)).toBe(true)
  })

  it('busca textual ignora acentos e maiúsculas', () => {
    const a = applyFilters(properties, { query: 'SAO PAULO' })
    const b = applyFilters(properties, { query: 'são paulo' })
    expect(a.length).toBe(b.length)
    expect(a.length).toBeGreaterThan(0)
    expect(matchesFilters(properties[0], { query: 'inexistente-xyz' })).toBe(false)
  })

  it('ordena por preço e área', () => {
    const asc = sortProperties(properties, 'menor-preco').map((p) => p.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    const desc = sortProperties(properties, 'maior-preco').map((p) => p.price)
    expect(desc).toEqual([...desc].sort((a, b) => b - a))
    const area = sortProperties(properties, 'maior-area').map((p) => p.area)
    expect(area).toEqual([...area].sort((a, b) => b - a))
  })

  it('não modifica a lista original ao ordenar', () => {
    const before = properties.map((p) => p.id)
    sortProperties(properties, 'maior-preco')
    expect(properties.map((p) => p.id)).toEqual(before)
  })

  it('conta filtros ativos', () => {
    expect(countActiveFilters({})).toBe(0)
    expect(countActiveFilters({ purpose: 'venda', bedrooms: 2, sort: 'menor-preco' })).toBe(2)
  })
})
