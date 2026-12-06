import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { BagList, BagPage, Collection, Home, Product, Story } from './pages'
import { useBag } from './store'
import { useTheme } from './theme'

function Intro() {
  const [gone, setGone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGone(true), 2400); return () => clearTimeout(t) }, [])
  return gone ? null : <div className="intro" aria-hidden="true"><span>AUREL</span></div>
}

function Nav() {
  const [menu, setMenu] = useState(false)
  const { items, toggle } = useBag()
  const { theme, toggle: toggleTheme } = useTheme()
  const count = items.reduce((n, i) => n + i.qty, 0)
  const close = () => setMenu(false)
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); toggle(false) } }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [toggle])
  return (
    <>
      <header className="nav">
        <button className="link" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        <Link to="/" className="logo" onClick={close}>AUREL</Link>
        <div className="nav-right">
          <button className="link theme-btn" onClick={toggleTheme} aria-label={theme === 'sand' ? 'Switch to dark theme' : 'Switch to sand theme'}>
            {theme === 'sand' ? 'Dark' : 'Sand'}
          </button>
          <button className="link" onClick={() => toggle(true)}>Bag ({count})</button>
        </div>
      </header>
      <nav className={'menu' + (menu ? ' open' : '')} aria-hidden={!menu}>
        {[['/', 'Home'], ['/collection', 'Collection'], ['/story', 'Our story'], ['/bag', 'Bag']].map(([to, l]) => (
          <Link key={to} to={to} onClick={close} tabIndex={menu ? 0 : -1}>{l}</Link>
        ))}
      </nav>
    </>
  )
}

function Drawer() {
  const { open, toggle } = useBag()
  return (
    <>
      <div className={'scrim' + (open ? ' open' : '')} onClick={() => toggle(false)} />
      <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open} aria-label="Shopping bag">
        <button className="link" onClick={() => toggle(false)}>Close</button>
        <h2>Your bag</h2>
        <BagList />
        <Link className="btn" to="/bag" onClick={() => toggle(false)}>View bag</Link>
      </aside>
    </>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <Intro />
      <Nav />
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/watch/:id" element={<Product />} />
          <Route path="/story" element={<Story />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="*" element={<section className="wrap page-top"><h1>Page not found</h1><Link className="btn" to="/">Go home</Link></section>} />
        </Routes>
      </main>
      <Drawer />
      <footer className="foot"><p>AUREL is a fictional brand. This is a design concept, not a real shop.</p></footer>
    </>
  )
}