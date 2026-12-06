export type Watch = { id: string; name: string; price: number; img: string; hover: string; blurb: string }

export const watches: Watch[] = [
  { id: 'noir', name: 'Noir Automatic', price: 4800, img: 'watch-noir', hover: 'watch-noir-angle',
    blurb: 'Rose-gold case, black sunburst dial, 40 mm. The quiet one.' },
  { id: 'ivory', name: 'Ivory Steel', price: 4200, img: 'watch-ivory', hover: 'watch-ivory-angle',
    blurb: 'Polished steel on a bracelet, with a silver-white dial that catches the light.' },
  { id: 'chrono', name: 'Chrono Rose', price: 6400, img: 'watch-chrono', hover: 'watch-chrono-angle',
    blurb: 'Three subdials, one rose-gold case, a movement you can see through the back.' }
]

export const straps = [
  { id: 'strap-black', label: 'Black croc leather', extra: 0 },
  { id: 'strap-brown', label: 'Brown croc leather', extra: 0 },
  { id: 'strap-steel', label: 'Steel bracelet', extra: 300 }
]

export const dials = [
  { id: 'dial-black', label: 'Black' },
  { id: 'dial-ivory', label: 'Ivory' },
  { id: 'dial-blue', label: 'Navy' },
  { id: 'dial-green', label: 'Forest' }
]

export const layers: [string, string, string][] = [
  ['layer-1-crystal', 'Sapphire crystal', 'Domed and scratch-proof, with a coating that keeps glare off the dial.'],
  ['layer-2-dial', 'The dial', 'A sunburst finish, brushed by hand so each one catches light differently.'],
  ['layer-3-hands', 'The hands', 'Thin gold hands, set by eye until they sit exactly level with the markers.'],
  ['layer-4-movement', 'The movement', 'Over 200 parts, wound by the motion of your wrist. No battery.'],
  ['layer-5-case', 'The case', 'Machined from a single block, then polished and brushed in alternating bands.'],
  ['layer-6-caseback', 'The caseback', 'Sapphire glass, so the movement stays visible long after the watch is on your wrist.']
]

export const money = (n: number) => '$' + n.toLocaleString('en-US')
