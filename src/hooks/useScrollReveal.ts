import { useEffect, useRef } from 'react'

// Reveals each [data-reveal] element inside the returned ref once, when about
// 20% of it is in view. It never replays, and elements are unobserved after
// their first reveal. With reduced motion the final state is shown at once.
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!targets.length) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          // Elements taller than most of the viewport can never reach a 0.2
          // ratio, so for those the first visible sliver is enough.
          const tall = el.getBoundingClientRect().height > window.innerHeight * 0.8
          if (!tall && entry.intersectionRatio < 0.2) return
          el.classList.add('is-revealed')
          observer.unobserve(el)
        })
      },
      { threshold: [0, 0.2, 0.5] },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}
