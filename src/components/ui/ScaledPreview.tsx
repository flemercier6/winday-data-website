import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Renders `children` at a fixed logical size (baseWidth × baseHeight) and scales
 * the whole thing to fit the available width — so a dense product UI stays
 * pixel-perfect and never scrolls (neither axis) while remaining fully
 * responsive. The wrapper reserves height via `aspect-ratio`, so there is no
 * layout shift while the scale is measured.
 */
export function ScaledPreview({
  baseWidth,
  baseHeight,
  children,
  className,
}: {
  baseWidth: number
  baseHeight: number
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const set = (w: number) => setScale(w / baseWidth)
    set(el.clientWidth)
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) set(e.contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [baseWidth])

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: '100%', aspectRatio: `${baseWidth} / ${baseHeight}`, overflow: 'hidden' }}
    >
      <div
        style={{
          width: baseWidth,
          height: baseHeight,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          visibility: scale ? 'visible' : 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  )
}
