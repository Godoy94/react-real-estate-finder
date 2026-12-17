export type AmortizationSystem = 'SAC' | 'PRICE'

export interface FinancingInput {
  /** Valor do imóvel em reais. */
  propertyValue: number
  /** Entrada em reais. */
  downPayment: number
  /** Prazo em meses. */
  months: number
  /** Taxa de juros efetiva anual, em % (ex.: 10.5). */
  annualRate: number
}

export interface Installment {
  number: number
  payment: number
  interest: number
  amortization: number
  balance: number
}

export interface FinancingResult {
  system: AmortizationSystem
  principal: number
  monthlyRate: number
  schedule: Installment[]
  firstPayment: number
  lastPayment: number
  totalPaid: number
  totalInterest: number
}

export function annualToMonthlyRate(annualRatePercent: number): number {
  return Math.pow(1 + annualRatePercent / 100, 1 / 12) - 1
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function validateFinancingInput(input: FinancingInput): string[] {
  const errors: string[] = []
  if (!(input.propertyValue > 0)) errors.push('O valor do imóvel deve ser maior que zero.')
  if (input.downPayment < 0) errors.push('A entrada não pode ser negativa.')
  if (input.downPayment >= input.propertyValue) errors.push('A entrada deve ser menor que o valor do imóvel.')
  if (!Number.isInteger(input.months) || input.months < 1 || input.months > 420) {
    errors.push('O prazo deve estar entre 1 e 420 meses.')
  }
  if (input.annualRate < 0 || input.annualRate > 50) errors.push('A taxa anual deve estar entre 0% e 50%.')
  return errors
}

/** Parcela fixa da Tabela Price. */
export function pricePayment(principal: number, monthlyRate: number, months: number): number {
  if (monthlyRate === 0) return principal / months
  const factor = Math.pow(1 + monthlyRate, months)
  return (principal * monthlyRate * factor) / (factor - 1)
}

export function simulate(system: AmortizationSystem, input: FinancingInput): FinancingResult {
  const errors = validateFinancingInput(input)
  if (errors.length) throw new Error(errors.join(' '))

  const principal = input.propertyValue - input.downPayment
  const i = annualToMonthlyRate(input.annualRate)
  const n = input.months
  const schedule: Installment[] = []
  let balance = principal
  const fixed = pricePayment(principal, i, n)
  const sacAmort = principal / n

  for (let k = 1; k <= n; k++) {
    const interest = balance * i
    let amortization: number
    let payment: number
    if (system === 'SAC') {
      amortization = sacAmort
      payment = amortization + interest
    } else {
      payment = fixed
      amortization = payment - interest
    }
    balance = k === n ? 0 : Math.max(0, balance - amortization)
    schedule.push({
      number: k,
      payment: round2(payment),
      interest: round2(interest),
      amortization: round2(amortization),
      balance: round2(balance),
    })
  }

  const totalPaid = schedule.reduce((sum, row) => sum + row.payment, 0)
  return {
    system,
    principal: round2(principal),
    monthlyRate: i,
    schedule,
    firstPayment: schedule[0].payment,
    lastPayment: schedule[n - 1].payment,
    totalPaid: round2(totalPaid),
    totalInterest: round2(totalPaid - principal),
  }
}

/** Renda mínima sugerida: parcela inicial até 30% da renda. */
export function suggestedIncome(firstPayment: number): number {
  return round2(firstPayment / 0.3)
}
