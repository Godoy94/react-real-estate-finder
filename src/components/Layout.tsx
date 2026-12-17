import { useEffect } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCollections } from '../context/CollectionsContext'

export function Layout() {
  const { favorites, compare, notice, dismissNotice } = useCollections()

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(dismissNotice, 4000)
    return () => clearTimeout(t)
  }, [notice, dismissNotice])

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="logo" aria-label="MoradaSP — página inicial">
            <span className="logo__mark" aria-hidden="true">
              ⌂
            </span>
            Morada<span>SP</span>
          </Link>
          <nav className="nav" aria-label="Navegação principal">
            <NavLink to="/" end>
              Imóveis
            </NavLink>
            <NavLink to="/favoritos">
              Favoritos {favorites.length > 0 && <span className="nav__count">{favorites.length}</span>}
            </NavLink>
            <NavLink to="/comparar">
              Comparar {compare.length > 0 && <span className="nav__count">{compare.length}</span>}
            </NavLink>
            <NavLink to="/financiamento">Financiamento</NavLink>
          </nav>
        </div>
      </header>
      <main id="conteudo" className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <p>
            MoradaSP · Projeto de portfólio com dados fictícios. Mapas ©{' '}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              colaboradores do OpenStreetMap
            </a>
            .
          </p>
        </div>
      </footer>
      {compare.length > 0 && (
        <div className="compare-bar" role="region" aria-label="Imóveis selecionados para comparação">
          <span>
            {compare.length} {compare.length === 1 ? 'imóvel selecionado' : 'imóveis selecionados'} para comparar
          </span>
          <Link to="/comparar" className="btn btn--primary">
            Comparar agora
          </Link>
        </div>
      )}
      <div className="toast-region" aria-live="assertive">
        {notice && (
          <div className="toast">
            {notice}
            <button type="button" onClick={dismissNotice} aria-label="Fechar aviso">
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
