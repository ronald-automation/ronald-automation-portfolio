import { useEffect, useRef } from 'react'

interface DotGridLayerProps {
  /** Hero only: shift the grid slower than the page as it scrolls past. */
  parallax?: boolean
}

// Shared dot-grid background for every dot-grid section. A static grid sits in
// the layer, and a masked copy of the same grid sits on top. A soft diagonal
// band in that copy's mask sweeps over it, so only the dots under the band read
// brighter. Decorative only.
export function DotGridLayer({ parallax = false }: DotGridLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null)

  // Hero only: one rAF per scroll burst, and never with reduced motion.
  useEffect(() => {
    if (!parallax) return
    const layer = layerRef.current
    if (!layer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const offset = Math.max(-70, Math.min(70, window.scrollY * 0.5))
      layer.style.transform = `translate3d(0, ${offset}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [parallax])

  // Keep the sweep running only while the section is near the viewport, so an
  // off-screen section costs nothing. Reduced motion hides the layer in CSS.
  useEffect(() => {
    const layer = layerRef.current
    const sweep = layer?.querySelector<HTMLElement>('.sweep-dots')
    if (!layer || !sweep) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        sweep.style.animationPlayState = entries[0].isIntersecting ? 'running' : 'paused'
      },
      { rootMargin: '120px 0px' },
    )
    observer.observe(layer)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={layerRef}
      className={parallax ? 'dot-grid-layer dot-grid-layer--parallax' : 'dot-grid-layer'}
      aria-hidden="true"
    >
      <div className="sweep-dots" />
    </div>
  )
}
