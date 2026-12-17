import { describe, expect, it } from 'vitest'
import {
  annualToMonthlyRate,
  pricePayment,
  simulate,
  suggestedIncome,
  validateFinancingInput,
} from './financing'

const input = { propertyValue: 500_000, downPayment: 100_000, months: 360, annualRate: 12 }

describe('annualToMonthlyRate', () => {
  it('converte taxa efetiva anual em mensal equivalente', () => {
    const monthly = annualToMonthlyRate(12)
    expect(monthly).toBeCloseTo(0.0094888, 6)
    expect(Math.pow(1 + monthly, 12) - 1).toBeCloseTo(0.12, 10)
  })

  it('retorna zero para taxa zero', () => {
    expect(annualToMonthlyRate(0)).toBe(0)
  })
})

describe('pricePayment', () => {
  it('calcula a parcela fixa da Tabela Price', () => {
    // 1000 a 1% a.m. em 12 meses ≈ 88,85
    expect(pricePayment(1000, 0.01, 12)).toBeCloseTo(88.8488, 3)
  })

  it('divide igualmente quando a taxa é zero', () => {
    expect(pricePayment(1200, 0, 12)).toBe(100)
  })
})

describe('simulate SAC', () => {
  const result = simulate('SAC', input)

  it('usa o valor financiado (imóvel − entrada)', () => {
    expect(result.principal).toBe(400_000)
  })

  it('gera uma linha por mês', () => {
    expect(result.schedule).toHaveLength(360)
  })

  it('mantém a amortização constante', () => {
    const amortizations = new Set(result.schedule.map((r) => r.amortization))
    expect(amortizations.size).toBe(1)
    expect(result.schedule[0].amortization).toBeCloseTo(400_000 / 360, 2)
  })

  it('tem parcelas decrescentes', () => {
    for (let i = 1; i < result.schedule.length; i++) {
      expect(result.schedule[i].payment).toBeLessThan(result.schedule[i - 1].payment)
    }
  })

  it('zera o saldo devedor no final', () => {
    expect(result.schedule.at(-1)?.balance).toBe(0)
  })

  it('soma das amortizações é igual ao principal', () => {
    const sum = result.schedule.reduce((acc, r) => acc + r.amortization, 0)
    expect(sum).toBeCloseTo(400_000, 0)
  })
})

describe('simulate PRICE', () => {
  const result = simulate('PRICE', input)

  it('mantém a parcela fixa', () => {
    const payments = new Set(result.schedule.map((r) => r.payment))
    expect(payments.size).toBe(1)
    expect(result.firstPayment).toBe(result.lastPayment)
  })

  it('tem juros decrescentes e amortização crescente', () => {
    expect(result.schedule[0].interest).toBeGreaterThan(result.schedule.at(-1)!.interest)
    expect(result.schedule[0].amortization).toBeLessThan(result.schedule.at(-1)!.amortization)
  })

  it('zera o saldo devedor no final', () => {
    expect(result.schedule.at(-1)?.balance).toBe(0)
  })

  it('cobra mais juros no total que o SAC', () => {
    const sac = simulate('SAC', input)
    expect(result.totalInterest).toBeGreaterThan(sac.totalInterest)
    expect(result.firstPayment).toBeLessThan(sac.firstPayment)
  })

  it('total pago é principal + juros', () => {
    expect(result.totalPaid).toBeCloseTo(result.principal + result.totalInterest, 1)
  })
})

describe('simulate com taxa zero', () => {
  it('não cobra juros em nenhum sistema', () => {
    const zero = { ...input, annualRate: 0, months: 10 }
    expect(simulate('SAC', zero).totalInterest).toBe(0)
    expect(simulate('PRICE', zero).totalInterest).toBe(0)
    expect(simulate('PRICE', zero).firstPayment).toBe(40_000)
  })
})

describe('validateFinancingInput', () => {
  it('aceita entradas válidas', () => {
    expect(validateFinancingInput(input)).toEqual([])
  })

  it('rejeita entrada maior ou igual ao valor do imóvel', () => {
    expect(validateFinancingInput({ ...input, downPayment: 500_000 })).toHaveLength(1)
    expect(() => simulate('SAC', { ...input, downPayment: 600_000 })).toThrow()
  })

  it('rejeita prazo fora do intervalo e taxa negativa', () => {
    expect(validateFinancingInput({ ...input, months: 0 })).toHaveLength(1)
    expect(validateFinancingInput({ ...input, months: 12.5 })).toHaveLength(1)
    expect(validateFinancingInput({ ...input, annualRate: -1 })).toHaveLength(1)
  })
})

describe('suggestedIncome', () => {
  it('considera comprometimento de 30% da renda', () => {
    expect(suggestedIncome(3000)).toBe(10_000)
  })
})
