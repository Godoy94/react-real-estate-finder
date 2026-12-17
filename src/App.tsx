import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ComparePage } from './pages/ComparePage'
import { FavoritesPage } from './pages/FavoritesPage'
import { FinancingPage } from './pages/FinancingPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PropertyDetailPage } from './pages/PropertyDetailPage'


export function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="imoveis/:id" element={<PropertyDetailPage />} />
          <Route path="favoritos" element={<FavoritesPage />} />
          <Route path="comparar" element={<ComparePage />} />
          <Route path="financiamento" element={<FinancingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
