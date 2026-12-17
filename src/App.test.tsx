import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { properties } from './data/properties'
import { renderApp } from './test/renderApp'
import { applyFilters } from './utils/filters'

const TIMEOUT = { timeout: 3000 }

async function waitForList() {
  await screen.findAllByRole('article', undefined, TIMEOUT)
}

describe('página inicial', () => {
  it('mostra skeleton enquanto carrega e depois a lista e o mapa', async () => {
    renderApp('/')
    expect(screen.getByRole('status', { name: /carregando imóveis/i })).toBeInTheDocument()
    await waitForList()
    expect(screen.getAllByRole('article')).toHaveLength(properties.length)
    expect(screen.getAllByTestId('map-marker')).toHaveLength(properties.length)
    expect(screen.getByText(/imóveis encontrados/).textContent).toBe(properties.length + ' imóveis encontrados')
  })

  it('aplica filtros vindos da URL e sincroniza os marcadores do mapa', async () => {
    renderApp('/?finalidade=aluguel&tipo=apartamento')
    await waitForList()
    const expected = applyFilters(properties, { purpose: 'aluguel', type: 'apartamento' })
    expect(screen.getAllByRole('article')).toHaveLength(expected.length)
    expect(screen.getAllByTestId('map-marker')).toHaveLength(expected.length)
    expect(screen.getByRole('radio', { name: 'Alugar' })).toBeChecked()
  })

  it('filtra por finalidade ao clicar em Comprar', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await waitForList()
    await user.click(screen.getByRole('radio', { name: 'Comprar' }))
    const expected = applyFilters(properties, { purpose: 'venda' })
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(expected.length))
    expect(screen.getByRole('button', { name: /limpar filtros \(1\)/i })).toBeInTheDocument()
  })

  it('filtra por bairro e por quartos', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await waitForList()
    await user.selectOptions(screen.getByLabelText('Bairro'), 'Moema')
    await user.selectOptions(screen.getByLabelText('Quartos'), '3')
    const expected = applyFilters(properties, { neighborhood: 'Moema', bedrooms: 3 })
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(expected.length))
  })

  it('filtra por faixa de preço', async () => {
    const user = userEvent.setup()
    renderApp('/?finalidade=aluguel')
    await waitForList()
    await user.type(screen.getByLabelText('Preço máximo (R$)'), '3000{Enter}')
    const expected = applyFilters(properties, { purpose: 'aluguel', maxPrice: 3000 })
    expect(expected.length).toBeGreaterThan(0)
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(expected.length))
  })

  it('mostra estado vazio e permite limpar filtros', async () => {
    const user = userEvent.setup()
    renderApp('/?bairro=Moema&tipo=kitnet')
    expect(await screen.findByText(/nenhum imóvel encontrado/i, undefined, TIMEOUT)).toBeInTheDocument()
    expect(screen.queryAllByTestId('map-marker')).toHaveLength(0)
    const empties = screen.getAllByRole('button', { name: /limpar filtros/i })
    await user.click(empties[empties.length - 1])
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(properties.length))
  })

  it('ordena por menor preço', async () => {
    renderApp('/?ordem=menor-preco')
    await waitForList()
    const titles = screen.getAllByRole('article').map((a) => within(a).getByRole('heading').textContent)
    expect(titles[0]).toBe(applyFilters(properties, { sort: 'menor-preco' })[0].title)
  })
})

describe('favoritos', () => {
  it('favorita um imóvel, persiste no localStorage e lista na página de favoritos', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await waitForList()
    const first = screen.getAllByRole('article')[0]
    const favButton = within(first).getByRole('button', { name: /aos favoritos/i })
    await user.click(favButton)
    expect(favButton).toHaveAttribute('aria-pressed', 'true')
    const stored = JSON.parse(window.localStorage.getItem('moradasp:favoritos') ?? '[]') as string[]
    expect(stored).toHaveLength(1)

    await user.click(screen.getByRole('link', { name: /favoritos/i }))
    expect(await screen.findByRole('heading', { name: 'Meus favoritos' })).toBeInTheDocument()
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1))
  })

  it('carrega favoritos salvos anteriormente', async () => {
    window.localStorage.setItem('moradasp:favoritos', JSON.stringify(['imovel-02', 'imovel-04']))
    renderApp('/favoritos')
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(2), TIMEOUT)
  })

  it('remove dos favoritos ao clicar novamente', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem('moradasp:favoritos', JSON.stringify(['imovel-01']))
    renderApp('/favoritos')
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1), TIMEOUT)
    await user.click(screen.getByRole('button', { name: /remover .* dos favoritos/i }))
    expect(await screen.findByText(/ainda não salvou nenhum imóvel/i)).toBeInTheDocument()
  })
})

describe('comparação', () => {
  it('limita a comparação a 3 imóveis e mostra aviso', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await waitForList()
    const checkboxes = screen.getAllByRole('checkbox', { name: /comparar/i })
    for (const cb of checkboxes.slice(0, 4)) await user.click(cb)
    expect(await screen.findByText(/comparar até 3 imóveis/i)).toBeInTheDocument()
    const stored = JSON.parse(window.localStorage.getItem('moradasp:comparar') ?? '[]') as string[]
    expect(stored).toHaveLength(3)
  })

  it('exibe a tabela lado a lado com os imóveis selecionados', async () => {
    window.localStorage.setItem('moradasp:comparar', JSON.stringify(['imovel-01', 'imovel-03']))
    renderApp('/comparar')
    const table = await screen.findByRole('table', undefined, TIMEOUT)
    const headers = within(table).getAllByRole('columnheader')
    expect(headers).toHaveLength(3)
    expect(within(table).getByRole('rowheader', { name: 'Preço por m²' })).toBeInTheDocument()
  })

  it('mostra mensagem quando não há imóveis selecionados', async () => {
    renderApp('/comparar')
    expect(await screen.findByText(/selecione até 3 imóveis/i)).toBeInTheDocument()
  })
})

describe('detalhe do imóvel', () => {
  it('mostra galeria, mapa e permite navegar pelas fotos', async () => {
    const user = userEvent.setup()
    renderApp('/imoveis/imovel-01')
    expect(await screen.findByRole('heading', { level: 1, name: properties[0].title }, TIMEOUT)).toBeInTheDocument()
    expect(screen.getByText(/Fachada · 1\/4/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Próxima foto' }))
    expect(screen.getByText(/Sala de estar · 2\/4/)).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /foto 4/i }))
    expect(screen.getByText(/Área interna · 4\/4/)).toBeInTheDocument()
    expect(screen.getByTestId('property-map')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /simular financiamento/i })).toHaveAttribute(
      'href',
      '/financiamento?valor=' + properties[0].price,
    )
  })

  it('mostra página de não encontrado para id inválido', async () => {
    renderApp('/imoveis/nao-existe')
    expect(await screen.findByRole('heading', { name: 'Imóvel não encontrado' }, TIMEOUT)).toBeInTheDocument()
  })
})
