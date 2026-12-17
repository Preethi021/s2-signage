import { useCallback, useEffect, useRef, useState } from 'react'
import { Move } from 'lucide-react'

interface Props {
  beforeImage: string
  afterImage: string
  alt: string
}

export default function BeforeAfterSlider({ beforeImage, afterImage, alt }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const [containerWidth, setContainerWidth] = useState(0)
  const dragging = useRef(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new ResizeObserver((entries) => {
      setContainerWidth(entries[0].contentRect.width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    updatePosition(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    updatePosition(e.clientX)
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/3] w-full select-none overflow-hidden bg-s2-black"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <img src={afterImage} alt={`${alt} - after`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <span className="absolute right-3 top-3 z-10 bg-s2-yellow px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-s2-black">
        After
      </span>

      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img
          src={beforeImage}
          alt={`${alt} - before`}
          className="absolute inset-0 h-full max-w-none object-cover"
          style={{ width: containerWidth ? `${containerWidth}px` : '100%', height: '100%' }}
          draggable={false}
        />
        <span className="absolute left-3 top-3 z-10 bg-black/70 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
          Before
        </span>
      </div>

      <div
        className="absolute top-0 z-20 h-full w-0.5 bg-s2-yellow"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-s2-yellow text-s2-black shadow-lg">
          <Move size={16} />
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-white/70 opacity-0 transition-opacity group-hover:opacity-100">
        Drag to reveal
      </p>
    </div>
  )
}
