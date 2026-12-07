import { create } from 'zustand'

export type Item = { key: string; name: string; variant: string; price: number; qty: number }

const load = (): Item[] => {
  try { return JSON.parse(localStorage.getItem('aurel-bag') || '[]') } catch { return [] }
}
const save = (items: Item[]) => {
  try { localStorage.setItem('aurel-bag', JSON.stringify(items)) } catch { /* storage unavailable */ }
}

type State = {
  items: Item[]
  open: boolean
  add: (i: Omit<Item, 'qty'>) => void
  remove: (key: string) => void
  toggle: (open?: boolean) => void
}

export const useBag = create<State>((set, get) => ({
  items: load(),
  open: false,
  add: (i) => {
    const cur = get().items
    const next = cur.some((x) => x.key === i.key)
      ? cur.map((x) => (x.key === i.key ? { ...x, qty: x.qty + 1 } : x))
      : [...cur, { ...i, qty: 1 }]
    save(next)
    set({ items: next, open: true })
  },
  remove: (key) => {
    const next = get().items.filter((x) => x.key !== key)
    save(next)
    set({ items: next })
  },
  toggle: (open) => set((s) => ({ open: open ?? !s.open }))
}))
