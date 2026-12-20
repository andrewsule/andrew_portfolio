import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon } from './icons'

const k = (i: number) => ({ '--k': i }) as CSSProperties

/* ─── Syntax colouring for Power Fx, JavaScript and HTML ─── */
export type Lang = 'fx' | 'js' | 'html'

const RULES: Record<Lang, [RegExp, string[]]> = {
  fx: [
    /("[^"]*")|(\b[A-Z][A-Za-z0-9]*(?=\())|(\b\d+\b|\b(?:true|false)\b)|(\.[A-Za-z][A-Za-z0-9]*)/g,
    ['str', 'fn', 'num', 'prop'],
  ],
  js: [
    /(\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|\b(const|let|await|async|return|function|import|from|export|default|if|else|new|of|for|true|false)\b|([A-Za-z_$][\w$]*(?=\())|(\b\d+\b)|(\.[A-Za-z_$][\w$]*)/g,
    ['com', 'str', 'kw', 'fn', 'num', 'prop'],
  ],
  html: [/(<!--.*?-->)|(<\/?[a-zA-Z][\w-]*|\/?>)|([a-zA-Z-]+(?==))|("[^"]*")/g, ['com', 'mk', 'attr', 'str']],
}

function highlight(src: string, lang: Lang = 'fx'): ReactNode[] {
  const [re, classes] = RULES[lang]
  const out: ReactNode[] = []
  let last = 0
  for (const m of src.matchAll(re)) {
    const i = m.index ?? 0
    if (i > last) out.push(src.slice(last, i))
    const g = m.slice(1).findIndex((x) => x !== undefined)
    out.push(
      <span key={i} className={classes[g]}>
        {m[0]}
      </span>,
    )
    last = i + m[0].length
  }
  if (last < src.length) out.push(src.slice(last))
  return out
}

const FORMULAS = [
  {
    target: 'btnSubmit',
    prop: 'OnSelect',
    code: `If(
    IsBlank(txtReason.Text),
    Notify("Add a reason", NotificationType.Error),
    Patch(LeaveRequests, Defaults(LeaveRequests), {
        Title: txtReason.Text,
        Days: DateDiff(dpStart.SelectedDate, dpEnd.SelectedDate) + 1,
        Status: "Pending"
    });
    Navigate(scrDone, ScreenTransition.Fade)
)`,
  },
  {
    target: 'galRequests',
    prop: 'Items',
    code: `SortByColumns(
    Filter(
        LeaveRequests,
        Requester.Email = User().Email,
        StartsWith(Title, txtSearch.Text)
    ),
    "Created",
    SortOrder.Descending
)`,
  },
  {
    target: 'App',
    prop: 'OnStart',
    code: `Set(varUser, Office365Users.MyProfileV2());
ClearCollect(
    colPending,
    Filter(LeaveRequests, Status = "Pending")
);
Set(varCount, CountRows(colPending))`,
  },
]

/** A Power Apps formula bar that cycles through a few real-world formulas. */
export function FxEditor() {
  const [n, setN] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setN((v) => (v + 1) % FORMULAS.length), 6000)
    return () => window.clearInterval(t)
  }, [hold])
  const f = FORMULAS[n]
  return (
    <figure className="fx-card" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className="fx-bar">
        <span className="fx-prop">{f.prop}</span>
        <span className="fx-eq">
          <i>f</i>x
        </span>
        <span className="fx-target">{f.target}</span>
      </div>
      <div className="fx-tabs" role="tablist" aria-label="Power Fx examples">
        {FORMULAS.map((x, i) => (
          <button
            key={x.target}
            role="tab"
            aria-selected={i === n}
            className={i === n ? 'on' : ''}
            onClick={() => setN(i)}
          >
            {x.target}.{x.prop}
          </button>
        ))}
      </div>
      <pre key={n} className="fx-code" aria-label={`Power Fx: ${f.target}.${f.prop}`}>
        {f.code.split('\n').map((line, i) => (
          <span key={i} className="ln" style={k(i)}>
            <em>{i + 1}</em>
            <code>{highlight(line, 'fx')}</code>
          </span>
        ))}
      </pre>
      <figcaption>Power Fx · Power Apps</figcaption>
    </figure>
  )
}

/* ─── Power Automate: a leave-approval cloud flow ─── */
function Step({ icon, title, sub, i, tone }: { icon: string; title: string; sub: string; i: number; tone?: string }) {
  return (
    <div className={`fl-step ${tone ?? ''}`} style={k(i)}>
      <span className="fl-ic">
        <Icon name={icon} />
      </span>
      <div>
        <b>{title}</b>
        <small>{sub}</small>
      </div>
      <span className="fl-ok" aria-hidden>
        ✓
      </span>
    </div>
  )
}

const Wire = ({ i }: { i: number }) => <span className="fl-wire" style={k(i)} aria-hidden />

export function FlowDiagram() {
  return (
    <figure className="flow-card" aria-label="Power Automate approval flow">
      <div className="fl-head">
        <span className="fl-badge">
          <Icon name="automate" />
        </span>
        <div>
          <b>Leave request approval</b>
          <small>Automated cloud flow · Run succeeded</small>
        </div>
      </div>
      <div className="fl-body">
        <Step i={0} tone="trigger" icon="sharepoint" title="When an item is created" sub="SharePoint · Leave Requests" />
        <Wire i={0} />
        <Step i={1} icon="support" title="Get manager (V2)" sub="Office 365 Users" />
        <Wire i={1} />
        <Step i={2} icon="automate" title="Start and wait for an approval" sub="Approvals · Approve/Reject" />
        <Wire i={2} />
        <Step i={3} tone="cond" icon="flow" title="Condition" sub="Outcome is equal to Approve" />
        <div className="fl-branches">
          <div className="fl-branch yes">
            <span className="fl-label">If yes</span>
            <Step i={4} icon="sharepoint" title="Update item" sub="Status = Approved" />
            <Wire i={4} />
            <Step i={5} icon="mail" title="Send an email (V2)" sub="To: requester" />
          </div>
          <div className="fl-branch no">
            <span className="fl-label">If no</span>
            <Step i={4} icon="send" title="Post message" sub="Teams · Rejected" />
          </div>
        </div>
      </div>
    </figure>
  )
}

/* ─── Small code chips that float beside headings ─── */
const BADGE: Record<Lang, string> = { fx: 'fx', js: 'JS', html: '</>' }

export type Chip = { lang: Lang; code: string }

export function CodeChips({ chips, className = '' }: { chips: Chip[]; className?: string }) {
  return (
    <div className={`fx-sprinkles ${className}`} aria-hidden>
      {chips.map((c, i) => (
        <span key={c.code} className={`fx-chip c${i} ${c.lang}`} style={k(i)}>
          <i>{BADGE[c.lang]}</i>
          <code>{highlight(c.code, c.lang)}</code>
        </span>
      ))}
    </div>
  )
}

export function FxSprinkles() {
  return (
    <CodeChips
      className="hero-chips"
      chips={[
        { lang: 'fx', code: 'Filter(Assets, Status = "Active")' },
        { lang: 'fx', code: 'LookUp(Staff, Email = User().Email)' },
        { lang: 'fx', code: 'Patch(Orders, ThisItem, {Paid: true})' },
        { lang: 'fx', code: 'Navigate(scrHome, ScreenTransition.Fade)' },
      ]}
    />
  )
}

/* ─── A small editor window with HTML and JS files ─── */
const FILES: { name: string; lang: Lang; code: string }[] = [
  {
    name: 'index.html',
    lang: 'html',
    code: `<section id="projects">
  <h2 class="ttl">Selected <b>Projects</b></h2>
  <div class="grid" data-r="up">
    <!-- cards are added by main.js -->
  </div>
</section>
<script type="module" src="/main.js"></script>`,
  },
  {
    name: 'main.js',
    lang: 'js',
    code: `const grid = document.querySelector('.grid')

// load the projects and draw a card for each
const res = await fetch('/api/projects')
const projects = await res.json()

for (const p of projects) {
  grid.insertAdjacentHTML('beforeend', \`<article>\${p.name}</article>\`)
}`,
  },
  {
    name: 'reveal.js',
    lang: 'js',
    code: `const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) e.target.classList.add('on')
  }
}, { threshold: 0.2 })

document.querySelectorAll('[data-r]').forEach((el) => io.observe(el))`,
  },
]

export function CodeWindow() {
  const [n, setN] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setN((v) => (v + 1) % FILES.length), 6500)
    return () => window.clearInterval(t)
  }, [hold])
  const f = FILES[n]
  return (
    <figure className="fx-card code-win" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className="cw-bar">
        <span className="cw-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <div className="fx-tabs" role="tablist" aria-label="Code examples">
          {FILES.map((x, i) => (
            <button key={x.name} role="tab" aria-selected={i === n} className={i === n ? 'on' : ''} onClick={() => setN(i)}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
      <pre key={n} className="fx-code" aria-label={f.name}>
        {f.code.split('\n').map((line, i) => (
          <span key={i} className="ln" style={k(i)}>
            <em>{i + 1}</em>
            <code>{highlight(line, f.lang)}</code>
          </span>
        ))}
      </pre>
      <figcaption>{f.lang === 'html' ? 'HTML' : 'JavaScript'} · vanilla, no framework</figcaption>
    </figure>
  )
}
