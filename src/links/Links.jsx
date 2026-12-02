import { useEffect, useRef, useState } from 'react'

/* ───────── Datos editables ───────── */
// Número con código de país, sin + ni espacios (ej. 593991234567). Vacío = "Próximamente".
const WHATSAPP = ''
const WHATSAPP_TEXT = '¡Hola! Te escribo por los XV años de María Emilia.'

const LINKS = [
  {
    kind: 'map',
    title: 'Ceremonia religiosa',
    place: 'Iglesia San Gabriel',
    area: 'Valle de los Chillos',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QW8uU_LfROpfQQcnwvuQtZQVGCWQJ77umbiSJAOhdmBcqfoYMHfQgP7xb1Z881x74yqh22_lCaI5rHwYzxOIVDOAR9a841yZ5X8Z805PZkOiUvolfCSI_nfveF8-QunfCbPnRT=w900-k-no',
    detail: '11:00 a. m.',
    href: 'https://maps.app.goo.gl/vJcQS1UN3inPum4M7',
  },
  {
    kind: 'map',
    title: 'Recepción',
    place: 'Quinta Carolina',
    // Foto desde Google Maps; si deja de cargar, la tarjeta se muestra sin ella
    image: 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QMLQbQi7zujueEuqNGlEhQVwwS4JeLc1_UbK_cfozBM2Pd83QwhrQRP5EAT98BJsCYLFvqMpk79PYm44jSWLyJ0hcr63l1fZ5KsXNjym7qpr3EUTqL8m4lJKjjl6CobENvoovZrg=w900-k-no',
    detail: '',
    href: 'https://maps.app.goo.gl/pNK979NrgHzibax27',
  },
  {
    kind: 'whatsapp',
    title: 'WhatsApp',
    place: '¿Dudas? Escríbenos',
    detail: '',
    href: WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_TEXT)}` : '',
  },
]

/* ───────── Iconos ───────── */
function Sparkle({ size = 14, filled = false }) {
  return (
    <svg className="sparkle" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1.5c.6 5.4 2.4 8.4 9.5 10.5-7.1 2.1-8.9 5.1-9.5 10.5-.6-5.4-2.4-8.4-9.5-10.5C9.6 9.9 11.4 6.9 12 1.5z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Icon({ kind }) {
  if (kind === 'whatsapp')
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

/* ───────── Reveal ───────── */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setOn(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${on ? 'is-on' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ───────── App ───────── */
export default function Links() {
  const photoRef = useRef(null)
  const heroRef = useRef(null)

  // Respaldo para navegadores sin animaciones por scroll (CSS animation-timeline)
  useEffect(() => {
    if (window.CSS?.supports?.('animation-timeline: scroll()')) return
    let raf = 0
    const update = () => {
      raf = 0
      const h = window.innerHeight
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.6)))
      const photo = photoRef.current
      const hero = heroRef.current
      if (photo) {
        photo.style.opacity = String(1 - p * 0.88)
        photo.style.transform = `translate3d(0, ${(p * h * 0.06).toFixed(1)}px, 0) scale(${1 + p * 0.06})`
      }
      if (hero) hero.style.opacity = String(Math.max(0, 1 - p * 1.4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <main className="lt">
      <div className="lt-bg" aria-hidden="true">
        <div className="lt-glow" />
        <div className="lt-photo-wrap">
          <img ref={photoRef} className="lt-photo" src="./muti.webp" alt="" decoding="async" />
          <div className="lt-photo-fade" />
        </div>
      </div>

      <header ref={heroRef} className="lt-hero">
        <p className="lt-kicker">Mis <span>XV años</span></p>
        <h1 className="lt-name">María Emilia</h1>
        <p className="lt-date"><Sparkle size={11} filled /> 6 de febrero de 2027 <Sparkle size={11} filled /></p>
        <div className="lt-hint" aria-hidden="true">
          <span>Desliza</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
        </div>
      </header>

      <section className="lt-links">
        <Reveal>
          <p className="lt-eyebrow">Todo lo que necesitas</p>
        </Reveal>
        {LINKS.map((l, i) => {
          const disabled = !l.href
          const Tag = disabled ? 'div' : 'a'
          return (
            <Reveal key={l.title} delay={120 + i * 120}>
              <Tag
                className={`lt-btn lt-btn--${l.kind} ${l.image ? 'has-image' : ''} ${disabled ? 'is-disabled' : ''}`}
                {...(disabled ? { 'aria-disabled': true } : { href: l.href, target: '_blank', rel: 'noreferrer' })}
              >
                {l.image && (
                  <span className="lt-btn__media">
                    <img
                      src={l.image}
                      alt={l.place}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.parentElement.style.display = 'none' }}
                    />
                  </span>
                )}
                <span className="lt-btn__icon"><Icon kind={l.kind} /></span>
                <span className="lt-btn__text">
                  <span className="lt-btn__title">{l.title}</span>
                  <span className="lt-btn__place">{l.place}</span>
                  {l.area && <span className="lt-btn__area">{l.area}</span>}
                  {l.detail && <span className="lt-btn__detail">{l.detail}</span>}
                </span>
                <span className="lt-btn__cta">{disabled ? 'Próximamente' : l.kind === 'map' ? 'Abrir mapa' : 'Escribir'}</span>
              </Tag>
            </Reveal>
          )
        })}
        <Reveal delay={500}>
          <p className="lt-foot">✦ Te esperamos ✦</p>
        </Reveal>
      </section>
    </main>
  )
}
