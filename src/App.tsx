import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { Icon } from './icons'
import { contact } from './data'
import {
  Hero,
  About,
  Career,
  Skills,
  Services,
  Projects,
  Education,
  Contact,
  type SectionProps,
} from './sections'
import { scrollToId } from './scroll'

const SECTIONS: { id: string; label: string; C: (p: SectionProps) => JSX.Element }[] = [
  { id: 'home', label: 'Home', C: Hero },
  { id: 'about', label: 'About', C: About },
  { id: 'career', label: 'Career', C: Career },
  { id: 'skills', label: 'Skills', C: Skills },
  { id: 'services', label: 'Services', C: Services },
  { id: 'projects', label: 'Projects', C: Projects },
  { id: 'education', label: 'Education', C: Education },
  { id: 'contact', label: 'Contact', C: Contact },
]

export default function App() {
  const [active, setActive] = useState('home')
  // Empty at first, so the first screen animates in once the page has painted.
  const [shown, setShown] = useState<Set<string>>(() => new Set())
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [deep, setDeep] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null)

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)!)

    // Reveal each section the first time it comes into view.
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown((s) => (s.has(e.target.id) ? s : new Set(s).add(e.target.id)))
            reveal.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    // Highlight the menu item for the section in the middle of the screen.
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => {
      reveal.observe(el)
      spy.observe(el)
    })

    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? y / max : 0})`)
      setScrolled(y > 10)
      setDeep(y > window.innerHeight * 0.8)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      reveal.disconnect()
      spy.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Slide the menu's highlight pill under the active link.
  useLayoutEffect(() => {
    const place = () => {
      const a = list.current?.querySelector<HTMLElement>('a.active')
      const li = a?.parentElement
      setInd(a && li && a.offsetParent ? { x: li.offsetLeft, w: a.offsetWidth } : null)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  const jump = (e: MouseEvent, id: string) => {
    e.preventDefault()
    setMenu(false)
    scrollToId(id)
    history.replaceState(null, '', id === 'home' ? ' ' : `#${id}`)
  }

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}${menu ? ' open' : ''}`}>
        <div className="nav-in">
          <a className="brand" href="#home" onClick={(e) => jump(e, 'home')}>
            Yengi<span>.</span>
          </a>

          <nav id="menu" aria-label="Main">
            <ul ref={list}>
              {ind && (
                <span className="ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} />
              )}
              {SECTIONS.slice(1).map((s, i) => (
                <li key={s.id} style={{ '--i': i } as CSSProperties}>
                  <a
                    href={`#${s.id}`}
                    className={active === s.id ? 'active' : ''}
                    aria-current={active === s.id ? 'true' : undefined}
                    onClick={(e) => jump(e, s.id)}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="btn dark sm cv" href={contact.cv} download>
            <Icon name="download" className="drop" /> <span>Download CV</span>
          </a>
          <button
            className="burger"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => setMenu(!menu)}
          >
            <span className="bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
        <div className="scrollbar" ref={bar} />
      </header>

      <main>
        {SECTIONS.map(({ id, label, C }) => (
          <section key={id} id={id} aria-label={label} className={`sec${shown.has(id) ? ' on' : ''}`}>
            <C on={shown.has(id)} />
          </section>
        ))}
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Andrew Yengi</span>
          <a href="#home" onClick={(e) => jump(e, 'home')}>
            Back to top ↑
          </a>
        </div>
      </footer>

      <a
        href="#home"
        className={`totop${deep ? ' show' : ''}`}
        aria-label="Back to top"
        tabIndex={deep ? 0 : -1}
        onClick={(e) => jump(e, 'home')}
      >
        <Icon name="left" className="up" />
      </a>
    </>
  )
}
