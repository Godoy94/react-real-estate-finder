import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { App } from '../App'
import { CollectionsProvider } from '../context/CollectionsContext'

export function renderApp(route = '/') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[route]}>
        <CollectionsProvider>
          <App />
        </CollectionsProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}
