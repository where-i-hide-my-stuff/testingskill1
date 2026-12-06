export type Dial = 'black' | 'ivory' | 'navy' | 'forest'
export type Strap = 'black' | 'brown' | 'steel'
export type Part = 'crystal' | 'dial' | 'hands' | 'movement' | 'case' | 'caseback'
export type Spec = { dial: Dial; metal: 'rose' | 'steel'; strap: Strap; chrono?: boolean; moon?: boolean; diver?: boolean }
export type Watch = { id: string; name: string; price: number; blurb: string; spec: Spec }

export const watches: Watch[] = [
  { id: 'noir', name: 'Noir Automatic', price: 4800, spec: { dial: 'black', metal: 'rose', strap: 'black' },
    blurb: 'Rose-gold case, black sunburst dial, 40 mm. The quiet one.' },
  { id: 'ivory', name: 'Ivory Steel', price: 4200, spec: { dial: 'ivory', metal: 'steel', strap: 'steel' },
    blurb: 'Polished steel on a bracelet, with a silver-white dial that catches the light.' },
  { id: 'chrono', name: 'Chrono Rose', price: 6400, spec: { dial: 'black', metal: 'rose', strap: 'black', chrono: true },
    blurb: 'Three subdials, one rose-gold case, a movement you can see through the back.' },
  { id: 'alpine', name: 'Alpine Blue', price: 5200, spec: { dial: 'navy', metal: 'steel', strap: 'steel' },
    blurb: 'A deep blue dial the colour of a mountain lake an hour after sunset.' },
  { id: 'forest', name: 'Forest Rose', price: 5600, spec: { dial: 'forest', metal: 'rose', strap: 'brown' },
    blurb: 'Forest-green dial, rose-gold case and a brown leather strap that softens with wear.' },
  { id: 'moon', name: 'Moonphase', price: 7900, spec: { dial: 'ivory', metal: 'rose', strap: 'brown', moon: true },
    blurb: 'A small moon turns across the dial, one day at a time, for about 122 years before it needs a correction.' },
  { id: 'diver', name: 'Diver 50', price: 5900, spec: { dial: 'black', metal: 'steel', strap: 'steel', diver: true },
    blurb: 'Steel case, ticked dive ring and a bracelet, sealed against water to 50 metres.' }
]

export const straps: { id: Strap; label: string; color: string }[] = [
  { id: 'black', label: 'Black croc leather', color: '#1a1715' },
  { id: 'brown', label: 'Brown croc leather', color: '#5a3822' },
  { id: 'steel', label: 'Steel bracelet', color: '#c9ced3' }
]
export const strapExtra = (s: Strap) => (s === 'steel' ? 300 : 0)

export const dials: { id: Dial; label: string; color: string }[] = [
  { id: 'black', label: 'Black', color: '#1b1b1d' },
  { id: 'ivory', label: 'Ivory', color: '#efe8d6' },
  { id: 'navy', label: 'Navy', color: '#24407a' },
  { id: 'forest', label: 'Forest', color: '#2a5740' }
]

export const layers: { part: Part; title: string; desc: string }[] = [
  { part: 'crystal', title: 'Sapphire crystal', desc: 'Domed and scratch-proof, with a coating that keeps glare off the dial.' },
  { part: 'dial', title: 'The dial', desc: 'A sunburst finish, brushed by hand so each one catches light differently.' },
  { part: 'hands', title: 'The hands', desc: 'Thin hands, set by eye until they sit exactly level with the markers.' },
  { part: 'movement', title: 'The movement', desc: 'Over 200 parts, wound by the motion of your wrist. No battery.' },
  { part: 'case', title: 'The case', desc: 'Machined from a single block, then polished and brushed in alternating bands.' },
  { part: 'caseback', title: 'The caseback', desc: 'Engraved and sealed, so the watch stays tight against dust and water.' }
]

// Layer descriptions that depend on the model.
export function layerDesc(part: Part, spec: Spec): string {
  const base = layers.find((l) => l.part === part)!.desc
  if (part === 'dial' && spec.chrono) return 'Three subdials track elapsed time, each one printed and tested separately.'
  if (part === 'dial' && spec.moon) return 'A hand-painted moon turns beneath the dial, one day at a time.'
  if (part === 'dial' && spec.diver) return 'A ticked ring is printed on the dial so it can be read in dim light.'
  if (part === 'movement' && spec.chrono) return 'Over 250 parts, including the chronograph that starts, stops and resets the subdials.'
  if (part === 'movement' && spec.moon) return 'Over 230 parts, including the gears that move the moon one day at a time.'
  if (part === 'case' && spec.diver) return 'Steel, sealed against water to 50 metres, then polished and brushed in alternating bands.'
  return base
}

export const money = (n: number) => '$' + n.toLocaleString('en-US')
