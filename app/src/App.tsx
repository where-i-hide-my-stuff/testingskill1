import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { BagList, BagPage, Collection, Home, Product, Story } from './pages'
import { useBag } from './store'
import { watches } from './data'

function Intro() {
  const [gone, setGone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGone(true), 2400); return () => clearTimeout(t) }, [])
  return gone ? null : <div className="intro" aria-hidden="true"><span>AUREL</span></div>
}

function Nav() {
  const [menu, setMenu] = useState(false)
  const { items, toggle } = useBag()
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
        <button className="link" onClick={() => toggle(true)}>Bag ({count})</button>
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
        <p><Link className="back" to="/collection" onClick={() => toggle(false)}>Continue shopping</Link></p>
      </aside>
    </>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const w = watches.find((x) => pathname === '/watch/' + x.id)
    const t = w ? w.name : ({ '/collection': 'Collection', '/story': 'Our story', '/bag': 'Your bag' } as Record<string, string>)[pathname]
    document.title = t ? `${t} – AUREL` : 'AUREL – Swiss automatic watches (concept)'
  }, [pathname])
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