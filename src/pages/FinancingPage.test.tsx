import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'
import { simulate } from '../utils/financing'
import { formatBRL } from '../utils/format'

describe('FinancingPage', () => {
  it('usa o valor do imóvel vindo da URL e mostra SAC e Price', async () => {
    renderApp('/financiamento?valor=600000')
    expect(screen.getByLabelText('Valor do imóvel (R$)')).toHaveValue(600000)
    const expected = simulate('SAC', { propertyValue: 600000, downPayment: 120000, months: 360, annualRate: 10.5 })
    const sac = screen.getByRole('region', { name: 'SAC' })
    expect(within(sac).getByText(formatBRL(expected.firstPayment, true))).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Tabela Price' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: /tabela de amortização — sac/i })).toBeInTheDocument()
  })

  it('alterna a tabela de amortização para Price', async () => {
    const user = userEvent.setup()
    renderApp('/financiamento')
    await user.click(screen.getByRole('button', { name: 'Price' }))
    expect(screen.getByRole('table', { name: /tabela price/i })).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(361)
  })

  it('mostra erro quando a entrada é maior que o imóvel', async () => {
    const user = userEvent.setup()
    renderApp('/financiamento?valor=300000')
    const down = screen.getByLabelText('Entrada (R$)')
    await user.clear(down)
    await user.type(down, '400000')
    expect(await screen.findByRole('alert')).toHaveTextContent('A entrada deve ser menor que o valor do imóvel.')
    expect(screen.queryByRole('region', { name: 'SAC' })).not.toBeInTheDocument()
  })
})
