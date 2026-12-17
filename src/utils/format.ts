const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})

const brlCents = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const compact = new Intl.NumberFormat('pt-BR', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

/** Formata em reais. Por padrão sem centavos (preços de imóveis). */
export function formatBRL(value: number, withCents = false): string {
  // Intl usa espaço não separável (U+00A0) após "R$"; normaliza para espaço comum.
  return (withCents ? brlCents : brl).format(value).replace(/\u00a0/g, ' ')
}

/** Versão compacta para marcadores do mapa: R$ 890 mil, R$ 1,8 mi. */
export function formatCompactBRL(value: number): string {
  return `R$ ${compact.format(value)}`.replace(/\u00a0/g, ' ')
}

export function formatPercent(value: number, digits = 2): string {
  return `${value.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`
}

export function formatArea(area: number): string {
  return `${area.toLocaleString('pt-BR')} m²`
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`
}
