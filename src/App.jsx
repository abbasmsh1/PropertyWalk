import { useEffect, useRef, useState } from 'react'

const FRAME_COUNT = 240
const VH_PER_FRAME = 6 // scroll length of the walkthrough: 240 frames * 6vh

const frameSrc = (i) => `/frames/frame-${String(i + 1).padStart(3, '0')}.jpg`

const ROOMS = [
  {
    id: 'exterior',
    start: 0,
    end: 35,
    eyebrow: 'Arrival',
    title: 'A travertine facade, day into dusk',
    body: 'Hand-cut travertine panels fold across the front elevation, lit at night by recessed coving along every cantilever. A one-kanal corner plot behind a powder-coated steel fence.',
    specs: ['1 kanal corner plot', 'Travertine + porcelain cladding', 'Gated forecourt for 4 cars'],
  },
  {
    id: 'foyer',
    start: 36,
    end: 62,
    eyebrow: 'Foyer',
    title: 'A double-height welcome',
    body: 'The entrance opens to a 22-foot ceiling, a floating marble staircase and a cascading leaf chandelier. Glass balustrades keep the volume open to the gallery above.',
    specs: ['22 ft double-height ceiling', 'Floating marble staircase', 'Designer leaf chandelier'],
  },
  {
    id: 'kitchen',
    start: 63,
    end: 104,
    eyebrow: 'Kitchen',
    title: 'The fluted-walnut island',
    body: 'A black quartz waterfall island with fluted walnut panelling anchors the kitchen. High-gloss acrylic cabinetry runs floor to ceiling, with built-in ovens and layered cove lighting.',
    specs: ['Black quartz waterfall island', 'Built-in double ovens', 'Floor-to-ceiling gloss cabinetry'],
  },
  {
    id: 'suite',
    start: 105,
    end: 134,
    eyebrow: 'Master suite',
    title: 'A suite that opens to the sky',
    body: 'The master bedroom pairs a walnut media wall with a full-width glass corner to its private balcony. A concealed door leads to the dressing room and en-suite beyond.',
    specs: ['Private balcony access', 'Walnut media wall', 'Concealed en-suite entry'],
  },
  {
    id: 'bath',
    start: 135,
    end: 182,
    eyebrow: 'Dressing & bath',
    title: 'Through the wardrobe, into stone',
    body: 'Smoked-glass wardrobes line the dressing corridor, ending at a stone-clad bathroom with a backlit twin-circle mirror, pedestal basin and a frameless walk-in rain shower.',
    specs: ['Smoked-glass walk-in wardrobes', 'Backlit sculptural mirror', 'Frameless rain shower'],
  },
  {
    id: 'guest',
    start: 183,
    end: 206,
    eyebrow: 'Guest suite',
    title: 'An atelier-glass en-suite',
    body: 'The guest suite is wrapped in ribbed panelling and daylight, its bathroom enclosed in black-framed atelier glass with patterned mullions, a nod to the railing ironwork outside.',
    specs: ['Atelier-glass en-suite', 'Ribbed acoustic panelling', 'Corner glazing on two sides'],
  },
  {
    id: 'terrace',
    start: 207,
    end: 239,
    eyebrow: 'Terrace',
    title: 'The rooftop terrace',
    body: 'Timber-look porcelain decking, laser-cut floral railings and a picture window looking back over the stairwell chandelier. Evening light, both floors below you.',
    specs: ['500 sq ft entertaining terrace', 'Laser-cut steel railings', 'Overlooks double-height foyer'],
  },
]

const HOUSE = {
  name: 'The Travertine House',
  location: 'DHA Phase II, Islamabad',
  stats: [
    ['5', 'Bedrooms'],
    ['6', 'Bathrooms'],
    ['1', 'Kanal plot'],
    ['2', 'Floors + terrace'],
  ],
}

function useFrameScrub(containerRef, canvasRef, onFrame) {
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const images = new Array(FRAME_COUNT)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let target = 0
    let current = 0
    let drawn = -1
    let raf
    let disposed = false

    const load = (i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.onload = () => { images[i] = img; resolve() }
        img.onerror = resolve
        img.src = frameSrc(i)
      })

    // ponytail: sequential-ish batch preload, 240 jpgs ~31MB total; add priority windows if slow networks matter
    const preload = async () => {
      await load(0)
      drawn = -1
      const BATCH = 12
      for (let i = 1; i < FRAME_COUNT && !disposed; i += BATCH) {
        await Promise.all(
          Array.from({ length: Math.min(BATCH, FRAME_COUNT - i) }, (_, k) => load(i + k))
        )
      }
    }

    const nearestLoaded = (i) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (images[i - d]) return images[i - d]
        if (images[i + d]) return images[i + d]
      }
      return null
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      drawn = -1
    }

    const draw = (i) => {
      const img = nearestLoaded(i)
      if (!img) return
      const cw = canvas.width
      const ch = canvas.height
      const scale = Math.max(cw / img.width, ch / img.height)
      const w = img.width * scale
      const h = img.height * scale
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
      drawn = i
    }

    const readScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // 1 frame per VH_PER_FRAME vh of scroll, so sections sized span*VH_PER_FRAME align exactly
      const pxPerFrame = (window.innerHeight * VH_PER_FRAME) / 100
      target = Math.min(FRAME_COUNT - 1, Math.max(0, -rect.top / pxPerFrame))
      onFrame(target)
    }

    const tick = () => {
      current = reduceMotion ? target : current + (target - current) * 0.22
      if (Math.abs(target - current) < 0.5) current = target
      const i = Math.round(current)
      if (i !== drawn) draw(i)
      raf = requestAnimationFrame(tick)
    }

    resize()
    readScroll()
    preload()
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', resize)
    }
  }, [containerRef, canvasRef, onFrame])
}

function RoomCard({ room, index, align }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.35 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`sticky top-0 flex h-screen items-center px-6 sm:px-12 lg:px-20 ${align === 'right' ? 'justify-end lg:pr-48' : 'justify-start'}`}>
      <div
        ref={ref}
        className={`room-card max-w-md rounded-sm border border-white/10 bg-[#131110]/80 p-8 backdrop-blur-md sm:p-10 ${visible ? 'is-visible' : ''}`}
      >
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a25e]">
          {String(index + 1).padStart(2, '0')} · {room.eyebrow}
        </p>
        <h2 className="font-display text-3xl font-light leading-tight text-[#f2ede3] sm:text-4xl">
          {room.title}
        </h2>
        <p className="mt-4 font-sans text-sm leading-relaxed text-[#b5ad9e]">{room.body}</p>
        <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
          {room.specs.map((s) => (
            <li key={s} className="flex items-baseline gap-3 font-sans text-[13px] text-[#e8e2d6]">
              <span aria-hidden="true" className="h-px w-4 shrink-0 translate-y-[-3px] bg-[#c9a25e]" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function App() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const railRefs = useRef({})
  const frameRef = useRef(null)
  const activeRef = useRef(-1)

  // rail + frame counter update imperatively; a re-render per scroll frame is waste
  useFrameScrub(containerRef, canvasRef, (frame) => {
    if (frameRef.current) frameRef.current.textContent = String(Math.round(frame) + 1).padStart(3, '0')
    const active = ROOMS.findIndex((r) => frame >= r.start && frame <= r.end)
    if (active !== activeRef.current) {
      activeRef.current = active
      ROOMS.forEach((r, i) => railRefs.current[r.id]?.classList.toggle('rail-active', i === active))
    }
  })

  const scrollToRoom = (room) => {
    const el = containerRef.current
    const pxPerFrame = (window.innerHeight * VH_PER_FRAME) / 100
    window.scrollTo({ top: el.offsetTop + room.start * pxPerFrame, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#0d0c0a] text-[#f2ede3]">
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#0d0c0a]/60 via-transparent to-[#0d0c0a]/70" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 sm:px-12">
        <p className="font-display text-lg tracking-wide">PropertyWalk</p>
        <p className="hidden font-sans text-[11px] uppercase tracking-[0.25em] text-[#b5ad9e] sm:block">
          {HOUSE.location}
        </p>
      </header>

      <nav aria-label="Rooms" className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
        <p ref={frameRef} className="mb-4 text-right font-sans text-[11px] tabular-nums tracking-[0.2em] text-[#c9a25e]">001</p>
        <ul className="space-y-3 text-right">
          {ROOMS.map((room) => (
            <li key={room.id}>
              <button
                ref={(el) => (railRefs.current[room.id] = el)}
                onClick={() => scrollToRoom(room)}
                className="rail-item font-sans text-[11px] uppercase tracking-[0.25em] text-[#b5ad9e]/60 transition-colors hover:text-[#f2ede3]"
              >
                {room.eyebrow}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={containerRef} className="relative z-10">
        <section style={{ height: `${(ROOMS[0].end + 1) * VH_PER_FRAME}vh` }}>
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 text-center">
            <p className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a25e]">
              Private walkthrough
            </p>
            <h1 className="font-display text-5xl font-light leading-none sm:text-7xl lg:text-8xl">
              {HOUSE.name}
            </h1>
            <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#d8d2c4]">
              Scroll to walk through every room, from the travertine gate to the rooftop terrace.
            </p>
            <div className="mt-14 flex flex-col items-center gap-3 text-[#b5ad9e]" aria-hidden="true">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em]">Scroll</span>
              <span className="scroll-line block h-12 w-px bg-[#c9a25e]" />
            </div>
          </div>
        </section>

        {ROOMS.slice(1).map((room, i) => (
          <section
            key={room.id}
            aria-label={room.eyebrow}
            style={{ height: `${(room.end - room.start + 1) * VH_PER_FRAME}vh` }}
          >
            <RoomCard room={room} index={i + 1} align={i % 2 === 0 ? 'left' : 'right'} />
          </section>
        ))}
        <div className="h-screen" aria-hidden="true" />
      </div>

      <section className="relative z-10 border-t border-white/10 bg-[#0d0c0a] px-6 py-24 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a25e]">
            The residence
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-light leading-tight sm:text-5xl">
            Built in stone, finished in light.
          </h2>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-4">
            {HOUSE.stats.map(([value, label]) => (
              <div key={label} className="bg-[#131110] p-8">
                <dd className="font-display text-4xl font-light text-[#f2ede3]">{value}</dd>
                <dt className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#b5ad9e]">{label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-14 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#b5ad9e]">
              Viewings by appointment. Walk it in person, {HOUSE.location}.
            </p>
            <a
              href="mailto:viewings@propertywalk.example"
              className="rounded-sm border border-[#c9a25e] px-8 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.25em] text-[#c9a25e] transition-colors hover:bg-[#c9a25e] hover:text-[#0d0c0a]"
            >
              Book a viewing
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#0d0c0a] px-6 py-8 sm:px-12">
        <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#b5ad9e]/60">
          PropertyWalk · {HOUSE.location}
        </p>
      </footer>
    </div>
  )
}
