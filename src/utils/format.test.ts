import { describe, expect, it } from 'vitest'
import { formatArea, formatBRL, formatCompactBRL, formatPercent, pluralize } from './format'

describe('format', () => {
  it('formata reais sem centavos por padrão', () => {
    expect(formatBRL(890000)).toBe('R$ 890.000')
  })

  it('formata reais com centavos', () => {
    expect(formatBRL(1234.5, true)).toBe('R$ 1.234,50')
  })

  it('formata valores compactos', () => {
    expect(formatCompactBRL(890000)).toBe('R$ 890 mil')
  })

  it('formata porcentagem, área e plural', () => {
    expect(formatPercent(10.5, 1)).toBe('10,5%')
    expect(formatArea(1200)).toBe('1.200 m²')
    expect(pluralize(1, 'quarto', 'quartos')).toBe('1 quarto')
    expect(pluralize(2, 'quarto', 'quartos')).toBe('2 quartos')
  })
})
