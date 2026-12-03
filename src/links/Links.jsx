import { useEffect, useRef, useState } from 'react'

/* ───────── Datos editables ───────── */
// Número con código de país, sin + ni espacios (ej. 593991234567). Vacío = "Próximamente".
const WHATSAPP = '593999810982'
const WHATSAPP_TEXT = '¡Hola! Tengo una duda sobre los XV años de María Emilia.'

const LINKS = [
  {
    kind: 'map',
    title: 'Ceremonia religiosa',
    icon: 'church',
    place: 'Iglesia San Gabriel',
    area: 'Valle de los Chillos',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QW8uU_LfROpfQQcnwvuQtZQVGCWQJ77umbiSJAOhdmBcqfoYMHfQgP7xb1Z881x74yqh22_lCaI5rHwYzxOIVDOAR9a841yZ5X8Z805PZkOiUvolfCSI_nfveF8-QunfCbPnRT=w900-k-no',
    detail: '11:00 a. m.',
    href: 'https://maps.app.goo.gl/vJcQS1UN3inPum4M7',
  },
  {
    kind: 'map',
    title: 'Recepción',
    icon: 'food',
    place: 'Quinta Carolina',
    // Foto desde Google Maps; si deja de cargar, la tarjeta se muestra sin ella
    image: 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QMLQbQi7zujueEuqNGlEhQVwwS4JeLc1_UbK_cfozBM2Pd83QwhrQRP5EAT98BJsCYLFvqMpk79PYm44jSWLyJ0hcr63l1fZ5KsXNjym7qpr3EUTqL8m4lJKjjl6CobENvoovZrg=w900-k-no',
    detail: '',
    href: 'https://maps.app.goo.gl/pNK979NrgHzibax27',
  },
  {
    kind: 'whatsapp',
    title: '¿Tienes alguna duda?',
    place: 'Comunícate con la mamá de la quinceañera',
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

// Iconos de Hugeicons (core-free-icons, licencia MIT)
const HUGEICONS = {
  church: [
    'M18.7889 14.3944L17 13.5V22C18.8856 22 19.8284 22 20.4142 21.4142C21 20.8284 21 19.8799 21 17.9828C21 16.7729 21 16.1679 20.7013 15.6846C20.4026 15.2013 19.8647 14.9323 18.7889 14.3944Z',
    'M5.21114 14.3944L7 13.5V22C5.11438 22 4.17157 22 3.58579 21.4142C3 20.8284 3 19.8799 3 17.9828C3 16.7729 3 16.1679 3.2987 15.6846C3.5974 15.2013 4.13531 14.9323 5.21114 14.3944Z',
    'M8.7812 8.81253L11.084 7.27735C11.3552 7.0965 11.674 7 12 7C12.326 7 12.6448 7.0965 12.916 7.27735L15.2188 8.81253C16.0907 9.39382 16.5267 9.68447 16.7633 10.1267C17 10.5688 17 11.0928 17 12.1407V22H7V12.1407C7 11.0928 7 10.5688 7.23665 10.1267C7.4733 9.68447 7.90927 9.39382 8.7812 8.81253Z',
    'M10 22V19C10 17.8954 10.8954 17 12 17C13.1046 17 14 17.8954 14 19V22',
    'M12 7V2',
    'M10 4H14',
    'M12.125 12.25H12M12.25 12.25C12.25 12.3881 12.1381 12.5 12 12.5C11.8619 12.5 11.75 12.3881 11.75 12.25C11.75 12.1119 11.8619 12 12 12C12.1381 12 12.25 12.1119 12.25 12.25Z',
  ],
  food: [
    'M4 14H22',
    'M5 22L5.93056 21.0694C6.45933 20.5407 6.72371 20.2763 7.05684 20.126C7.38997 19.9756 7.76314 19.9523 8.50947 19.9057L11.7619 19.7024C13.3604 19.6025 14.1597 19.5525 14.863 19.2148C15.5664 18.877 16.1051 18.2844 17.1824 17.0993L20 14H16.5L14.7071 15.7929C14.5879 15.9121 14.5282 15.9718 14.4662 16.0244C14.1472 16.2954 13.7512 16.4594 13.3341 16.4934C13.2529 16.5 13.1686 16.5 13 16.5M2 19L5.07774 15.9223C5.81669 15.1833 6.18617 14.8138 6.62171 14.5564C6.94612 14.3647 7.29599 14.2198 7.66095 14.126C8.15093 14 8.67345 14 9.71849 14H10.5C10.9647 14 11.197 14 11.3902 14.0384C12.1836 14.1962 12.8038 14.8164 12.9616 15.6098C13 15.803 13 16.0353 13 16.5M13 16.5H9.5',
    'M5 11.5C5 7.08171 8.58171 3.5 13 3.5M13 3.5C17.4183 3.5 21 7.08171 21 11.5M13 3.5V2',
  ],
}

function Icon({ kind }) {
  if (HUGEICONS[kind])
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {HUGEICONS[kind].map((d) => <path key={d} d={d} />)}
      </svg>
    )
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

/* ───────── Cuenta regresiva ───────── */
const EVENT_DATE = new Date('2027-02-06T11:00:00-05:00')

function Countdown() {
  const calc = () => Math.max(0, EVENT_DATE.getTime() - Date.now())
  const [ms, setMs] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setMs(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.floor(ms / 1000)
  const parts = [
    ['días', Math.floor(s / 86400)],
    ['horas', Math.floor((s % 86400) / 3600)],
    ['min', Math.floor((s % 3600) / 60)],
    ['seg', s % 60],
  ]
  if (ms === 0) return <p className="lt-today">¡Hoy es el gran día! ✦</p>
  return (
    <div className="lt-countdown" role="timer" aria-label="Tiempo restante para la celebración">
      {parts.map(([label, value]) => (
        <span key={label} className="lt-countdown__cell">
          <span className="lt-countdown__num">{String(value).padStart(2, '0')}</span>
          <span className="lt-countdown__label">{label}</span>
        </span>
      ))}
    </div>
  )
}

/* ───────── Mariposas y destellos ───────── */
// Cada mariposa entra, revolotea y se va; con 6 escalonadas cada 3 s, nunca hay más de 3 a la vez.
// x / y en % de la escena de la foto, s = tamaño en px, p = recorrido, dl = desfase (s)
const BF_CYCLE = 18
const BUTTERFLIES = {
  back: [
    { x: 8, y: 30, s: 22, c: 'sky', p: 'bf-a', dl: 0 },
    { x: 80, y: 46, s: 18, c: 'gold', p: 'bf-b', dl: -6 },
    { x: 16, y: 66, s: 17, c: 'white', p: 'bf-c', dl: -12 },
  ],
  front: [
    { x: 58, y: 4, s: 20, c: 'gold', p: 'bf-head', dl: -3 },
    { x: 30, y: 50, s: 24, c: 'white', p: 'bf-c', dl: -9 },
    { x: 68, y: 60, s: 19, c: 'sky', p: 'bf-b', dl: -15 },
  ],
}

// Destellos tipo luciérnaga: x / y en %, s = tamaño px, d = duración, dl = desfase, g = dorado
const SPARKS = {
  back: [
    { x: 6, y: 18, s: 6, d: 4.2, dl: -1, g: 1 }, { x: 90, y: 24, s: 5, d: 5.1, dl: -3 },
    { x: 14, y: 46, s: 4, d: 3.6, dl: -2, g: 1 }, { x: 86, y: 58, s: 6, d: 4.8, dl: -4 },
    { x: 10, y: 80, s: 5, d: 5.4, dl: -1.5, g: 1 }, { x: 92, y: 82, s: 4, d: 3.9, dl: -2.5 },
  ],
  front: [
    { x: 44, y: 2, s: 5, d: 4.4, dl: -2, g: 1 }, { x: 62, y: 16, s: 4, d: 3.4, dl: -0.5 },
    { x: 34, y: 36, s: 5, d: 5, dl: -3.5, g: 1 }, { x: 70, y: 42, s: 4, d: 4.1, dl: -1.2 },
    { x: 24, y: 72, s: 6, d: 4.6, dl: -2.8 }, { x: 74, y: 78, s: 5, d: 3.8, dl: -0.8, g: 1 },
  ],
}

function Butterflies({ layer }) {
  return BUTTERFLIES[layer].map((b, i) => (
    <span
      key={i}
      className={`bf bf--${b.c}`}
      style={{
        left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s,
        animationName: b.p, animationDuration: `${BF_CYCLE}s`, animationDelay: `${b.dl}s`,
      }}
    >
      <svg viewBox="0 0 40 32" style={{ animationDuration: `${0.18 + (i % 3) * 0.04}s` }}>
        <path d="M20 16C14 4 2 2 3 10c1 5 9 6 17 6zM20 16c-7 1-14 6-11 11 3 3 9-4 11-11z" />
        <path d="M20 16C26 4 38 2 37 10c-1 5-9 6-17 6zM20 16c7 1 14 6 11 11-3 3-9-4-11-11z" />
        <path className="bf__body" d="M20 9v14M20 10l-3-5M20 10l3-5" />
      </svg>
    </span>
  ))
}

function Sparks({ layer }) {
  return SPARKS[layer].map((f, i) => (
    <span
      key={i}
      className={`ff ${f.g ? 'ff--gold' : ''}`}
      style={{
        left: `${f.x}%`, top: `${f.y}%`, width: f.s, height: f.s,
        animationDuration: `${f.d}s`, animationDelay: `${f.dl}s`,
      }}
    />
  ))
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
          <div ref={photoRef} className="lt-scene">
            <Sparks layer="back" />
            <Butterflies layer="back" />
            <img className="lt-photo" src="./muti.webp" alt="" decoding="async" />
            <Butterflies layer="front" />
            <Sparks layer="front" />
          </div>
          <div className="lt-photo-fade" />
        </div>
      </div>

      <header ref={heroRef} className="lt-hero">
        <p className="lt-kicker">Mis <span>XV años</span></p>
        <h1 className="lt-name">María Emilia</h1>
        <p className="lt-date"><Sparkle size={11} filled /> 6 de febrero de 2027 <Sparkle size={11} filled /></p>
        <Countdown />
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
                {l.detail && (
                  <span className="lt-btn__tab">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                    {l.detail}
                  </span>
                )}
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
                <span className="lt-btn__icon"><Icon kind={l.icon || l.kind} /></span>
                <span className="lt-btn__text">
                  <span className="lt-btn__title">{l.title}</span>
                  <span className="lt-btn__place">{l.place}</span>
                  {l.area && <span className="lt-btn__area">{l.area}</span>}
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
