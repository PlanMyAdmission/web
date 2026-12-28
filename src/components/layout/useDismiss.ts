import { useEffect, useRef } from 'react'

export function useDismiss<Container extends HTMLElement>(open: boolean, close: () => void) {
  const container = useRef<Container>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    const onOutside = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) close()
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onOutside)
    addEventListener('focusin', onOutside)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onOutside)
      removeEventListener('focusin', onOutside)
    }
  }, [open, close])

  return { container, toggle }
}
