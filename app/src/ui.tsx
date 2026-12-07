import { useEffect, useRef, useState, type ReactNode } from 'react'
import { layers, layerDesc, type Spec } from './data'
import { WatchArt } from './watch'

const BASE = import.meta.env.BASE_URL
const EXTS = ['jpg', 'webp']

// Shows a labelled placeholder until /public/images/<name>.jpg (or .webp) exists.
function Img({ name, alt, cls = '' }: { name: string; alt: string; cls?: string }) {
  const [i, setI] = useState(0)
  return (
    <>
      <span className={'ph ' + cls}>{name}</span>
      {i < EXTS.length && (
        <img className={cls} src={`${BASE}images/${name}.${EXTS[i]}`} alt={alt} loading="lazy" onError={() => setI(i + 1)} />
      )}
    </>
  )
}

export function Photo({ name, hover, ratio = '4/5', alt }: { name: string; hover?: string; ratio?: string; alt?: string }) {
  return (
    <div className="photo" style={{ aspectRatio: ratio }}>
      <Img name={name} alt={alt ?? name.replace(/-/g, ' ')} />
      {hover && <Img name={hover} alt="" cls="alt" />}
    </div>
  )
}

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); o.disconnect() }
    }, { threshold: 0.15 })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className="reveal">{children}</div>
}

// Scrolling pulls the watch apart, one part at a time (a tilted 3D stack of the drawn layers).
export function Layers({ spec }: { spec: Spec }) {
  const ref = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => {
      const r = ref.current!.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))))
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const a = Math.min(layers.length - 1, Math.floor(p * layers.length))
  const gap = 14 + p * 66
  return (
    <section ref={ref} className="layers" aria-label="Inside the watch">
      <div className="sticky">
        <div className="stage">
          <div className="deck">
            {layers.map((l, i) => (
              <div key={l.part} className={'lay' + (i === a ? ' on' : '')} style={{ transform: `translateZ(${(2.5 - i) * gap}px)`, opacity: i <= a ? 1 : 0.3 }}>
                <WatchArt spec={spec} part={l.part} />
              </div>
            ))}
          </div>
        </div>
        <div className="cap" aria-live="polite">
          <small>{a + 1} of {layers.length}</small>
          <h3>{layers[a].title}</h3>
          <p>{layerDesc(layers[a].part, spec)}</p>
        </div>
      </div>
    </section>
  )
}
