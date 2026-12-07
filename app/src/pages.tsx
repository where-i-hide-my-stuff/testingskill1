import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { watches, straps, dials, layers, strapExtra, money, type Spec } from './data'
import { Layers, Photo, Reveal } from './ui'
import { WatchArt } from './watch'
import { useBag } from './store'

const BASE = import.meta.env.BASE_URL
// Photo of each dial colour (file names differ from the dial ids for navy and forest).
const DIAL_PHOTO = { black: 'dial-black', ivory: 'dial-ivory', navy: 'dial-blue', forest: 'dial-green' } as const
const photoBg = (name: string, fallback: string) => ({ backgroundColor: fallback, backgroundImage: `url(${BASE}images/${name}.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' })

function Card({ w }: { w: (typeof watches)[number] }) {
  return (
    <Link to={`/watch/${w.id}`} className="card" aria-label={`${w.name}, ${money(w.price)}`}>
      <div className="art"><WatchArt spec={w.spec} label={w.name} /><div className="art-alt" aria-hidden="true"><WatchArt spec={w.spec} part="movement" /></div></div>
      <h3>{w.name}</h3>
      <p>{money(w.price)}</p>
    </Link>
  )
}

export function Home() {
  const [model, setModel] = useState(watches[0].id)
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
        <p>Pick a watch, then scroll to take it apart, layer by layer.</p>
        <div className="models" role="group" aria-label="Choose a watch">
          {watches.map((x) => <button key={x.id} aria-pressed={x.id === model} onClick={() => setModel(x.id)}>{x.name}</button>)}
        </div>
      </div>
      <Layers spec={watches.find((x) => x.id === model)!.spec} />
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
  const [pick, setPick] = useState<Partial<Spec>>({})
  useEffect(() => setPick({}), [id])
  const add = useBag((s) => s.add)
  if (!w) return <section className="wrap page-top"><h1>Watch not found</h1><Link className="btn" to="/collection">Back to the collection</Link></section>
  const spec: Spec = { ...w.spec, ...pick }
  const strap = straps.find((x) => x.id === spec.strap)!
  const dial = dials.find((x) => x.id === spec.dial)!
  const price = w.price + strapExtra(spec.strap) - strapExtra(w.spec.strap)
  return (
    <>
      <div className="wrap page-top back-row"><Link className="back" to="/collection">Back to the collection</Link></div>
      <section className="wrap product">
        <div className="art"><WatchArt spec={spec} label={w.name} /></div>
        <div>
          <h1>{w.name}</h1>
          <p className="price">{money(price)}</p>
          <p>{w.blurb}</p>
          <h3>Strap: {strap.label}</h3>
          <div className="opts">
            {straps.map((x) => <button key={x.id} className="sw" style={photoBg(`strap-${x.id}`, x.color)} aria-label={x.label} aria-pressed={x.id === strap.id} onClick={() => setPick({ ...pick, strap: x.id })} />)}
          </div>
          <h3>Dial: {dial.label}</h3>
          <div className="opts">
            {dials.map((x) => <button key={x.id} className="sw" style={photoBg(DIAL_PHOTO[x.id], x.color)} aria-label={x.label} aria-pressed={x.id === dial.id} onClick={() => setPick({ ...pick, dial: x.id })} />)}
          </div>
          <button className="btn" onClick={() => add({ key: `${w.id}-${strap.id}-${dial.id}`, name: w.name, variant: `${dial.label} dial, ${strap.label}`, price })}>Add to bag</button>
        </div>
      </section>
      <section className="wrap gallery" aria-label={`${w.name} studio photos`}>
        <Reveal>
          <h2>In the studio.</h2>
          <div className="gallery-grid">
            <Photo name={`watch-${w.id}`} ratio="1/1" alt={`${w.name}, front view`} />
            <Photo name={`watch-${w.id}-angle`} ratio="1/1" alt={`${w.name}, angled view`} />
          </div>
          <small>Shown in the standard configuration.</small>
        </Reveal>
      </section>
      <div className="wrap intro-layers"><h2>Inside this watch.</h2><p>Scroll to take it apart.</p></div>
      <Layers spec={spec} />
    </>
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
      <section className="wrap">
        <Reveal>
          <h2>Six parts, one promise.</h2>
          <div className="parts">
            {layers.map((l, i) => (
              <figure key={l.part}>
                <Photo name={`layer-${i + 1}-${l.part}`} ratio="5/2" alt={l.title} />
                <figcaption><h3>{l.title}</h3><p>{l.desc}</p></figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>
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
      <Link className="btn" to="/collection">Continue shopping</Link>
      <p><small>Concept project: there is no real checkout and nothing is charged.</small></p>
    </section>
  )
}
