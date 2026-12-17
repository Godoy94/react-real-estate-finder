import { describe, expect, it } from 'vitest'
import { fetchProperties, fetchPropertiesByIds, fetchPropertyById, fetchSimilarProperties } from './propertyService'

describe('propertyService', () => {
  it('lista imóveis aplicando filtros', async () => {
    const list = await fetchProperties({ purpose: 'aluguel' }, 0)
    expect(list.length).toBeGreaterThan(0)
    expect(list.every((p) => p.purpose === 'aluguel')).toBe(true)
  })

  it('busca por id e falha para id inexistente', async () => {
    await expect(fetchPropertyById('imovel-01', 0)).resolves.toMatchObject({ id: 'imovel-01' })
    await expect(fetchPropertyById('nao-existe', 0)).rejects.toThrow('Imóvel não encontrado')
  })

  it('busca por lista de ids preservando a ordem', async () => {
    const list = await fetchPropertiesByIds(['imovel-03', 'imovel-01', 'x'], 0)
    expect(list.map((p) => p.id)).toEqual(['imovel-03', 'imovel-01'])
  })

  it('sugere até 3 semelhantes com a mesma finalidade', async () => {
    const base = await fetchPropertyById('imovel-05', 0)
    const similar = await fetchSimilarProperties(base, 0)
    expect(similar).toHaveLength(3)
    expect(similar.every((p) => p.id !== base.id && p.purpose === base.purpose)).toBe(true)
  })
})
