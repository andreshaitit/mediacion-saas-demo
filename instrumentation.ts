export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Node.js 22+ con --localstorage-file inválido crea un localStorage global roto.
    // Lo reemplazamos con una implementación in-memory que funciona correctamente.
    const store: Record<string, string> = {}
    const mockStorage = {
      getItem:    (k: string)         => store[k] ?? null,
      setItem:    (k: string, v: string) => { store[k] = String(v) },
      removeItem: (k: string)         => { delete store[k] },
      clear:      ()                  => { Object.keys(store).forEach(k => delete store[k]) },
      key:        (i: number)         => Object.keys(store)[i] ?? null,
      get length()                    { return Object.keys(store).length },
    }
    for (const name of ['localStorage', 'sessionStorage'] as const) {
      try {
        Object.defineProperty(globalThis, name, {
          get: () => mockStorage,
          configurable: true,
        })
      } catch {
        try { (globalThis as Record<string, unknown>)[name] = mockStorage } catch { /* no-op */ }
      }
    }
  }
}
