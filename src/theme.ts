import { create } from 'zustand'

export type Theme = 'sand' | 'dark'
const KEY = 'aurel-theme'

const read = (): Theme => {
  try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'sand' } catch { return 'sand' }
}
const apply = (t: Theme) => { document.documentElement.dataset.theme = t }

// Sand (beige + brown) is the default. The choice is remembered per browser.
export const useTheme = create<{ theme: Theme; toggle: () => void }>((set, get) => {
  const initial = read()
  apply(initial)
  return {
    theme: initial,
    toggle: () => {
      const next: Theme = get().theme === 'sand' ? 'dark' : 'sand'
      apply(next)
      try { localStorage.setItem(KEY, next) } catch { /* storage unavailable */ }
      set({ theme: next })
    }
  }
})
