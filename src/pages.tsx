import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { watches, straps, dials, money } from './data'
import { Layers, Photo, Reveal } from './ui'
import { useBag } from './store'

function Card({ w }: { w: (typeof watches)[number] }) {
  return (
    <Link to={`/watch/${w.id}`} className="card" aria-label={`${w.name}, ${money(w.price)}`}>
      <Photo name={w.img} hover={w.hover} />
      <h3>{w.name}</h3>
      <p>{money(w.price)}</p>
    </Link>
  )
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Time beyond limits.</h1>
          <p>Automatic watches, assembled by hand in the Swiss Alps. Wound by your wrist, built to outlast it.</p>
          <Link className="btn" to="/collection">See the collection</Link>
        </div>
        <Photo name="hero-main" ratio="16/10" alt="AUREL Noir Automatic on a stone slab" />
      </section>
      <section className="wrap">
        <Reveal><h2>Three watches, one workshop.</h2></Reveal>
        <div className="grid">{watches.map((w) => <Card key={w.id} w={w} />)}</div>
      </section>
      <div className="wrap intro-layers">
        <h2>What is inside.</h2>
        <p>Scroll to take a Noir apart, layer by layer.</p>
      </div>
      <Layers />
      <section className="wrap split">
        <Photo name="workshop-bench" ratio="16/10" />
        <div>
          <h2>Made slowly, on purpose.</h2>
          <p>Every AUREL is built, tested and signed by one watchmaker in a single workshop.</p>
          <Link className="btn" to="/story">Read our story</Link>
        </div>
      </section>
    </>
  )
}

export function Collection() {
  return (
    <section className="wrap page-top">
      <h1>The collection</h1>
      <div className="grid">{watches.map((w) => <Card key={w.id} w={w} />)}</div>
    </section>
  )
}

export function Product() {
  const { id } = useParams()
  const w = watches.find((x) => x.id === id)
  const [strap, setStrap] = useState(straps[0])
  const [dial, setDial] = useState(dials[0])
  const add = useBag((s) => s.add)
  if (!w) return <section className="wrap page-top"><h1>Watch not found</h1><Link className="btn" to="/collection">Back to the collection</Link></section>
  const price = w.price + strap.extra
  return (
    <section className="wrap page-top product">
      <Photo name={w.img} hover={w.hover} ratio="4/5" alt={w.name} />
      <div>
        <h1>{w.name}</h1>
        <p className="price">{money(price)}</p>
        <p>{w.blurb}</p>
        <h3>Strap: {strap.label}</h3>
        <div className="opts">
          {straps.map((s) => (
            <button key={s.id} aria-pressed={s.id === strap.id} onClick={() => setStrap(s)}><Photo name={s.id} ratio="1/1" alt={s.label} /></button>
          ))}
        </div>
        <h3>Dial: {dial.label}</h3>
        <div className="opts">
          {dials.map((d) => (
            <button key={d.id} aria-pressed={d.id === dial.id} onClick={() => setDial(d)}><Photo name={d.id} ratio="1/1" alt={d.label} /></button>
          ))}
        </div>
        <button className="btn" onClick={() => add({ key: `${w.id}-${strap.id}-${dial.id}`, name: w.name, variant: `${dial.label} dial, ${strap.label}`, price })}>Add to bag</button>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <>
      <section className="wrap page-top">
        <h1>A watch is a promise to keep time.</h1>
        <p className="lead">AUREL is a fictional Swiss watchmaker, created as a design concept.</p>
      </section>
      <section className="wrap split"><Photo name="mountains-dusk" ratio="16/10" /><div><h2>Born in the Alps</h2><p>Our workshop sits above a still lake. The cold, clean air is good for fine mechanics, and the view is good for patience.</p></div></section>
      <section className="wrap split flip"><div><h2>Two hundred parts</h2><p>Each movement is assembled under a loupe, one gear at a time, then regulated for a week before it is cased.</p></div><Photo name="movement-gears" ratio="3/2" /></section>
    </>
  )
}

export function BagList() {
  const { items, remove } = useBag()
  const total = items.reduce((t, i) => t + i.price * i.qty, 0)
  if (!items.length) return <p>Your bag is empty. <Link to="/collection">Browse the collection</Link>.</p>
  return (
    <>
      <ul className="bag-list">
        {items.map((i) => (
          <li key={i.key}>
            <div><strong>{i.name}</strong><br /><small>{i.variant} · {i.qty} × {money(i.price)}</small></div>
            <button className="link" onClick={() => remove(i.key)} aria-label={`Remove ${i.name}`}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="total">Total {money(total)}</p>
    </>
  )
}

export function BagPage() {
  return (
    <section className="wrap page-top narrow">
      <h1>Your bag</h1>
      <BagList />
      <p><small>Concept project: there is no real checkout and nothing is charged.</small></p>
    </section>
  )
}
