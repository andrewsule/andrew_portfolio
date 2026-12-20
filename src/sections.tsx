import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import emailjs from "@emailjs/browser";
import { Icon, FlutterMark } from "./icons";
import { scrollToId } from "./scroll";
import {
  CodeChips,
  CodeWindow,
  FlowDiagram,
  FxEditor,
  FxSprinkles,
} from "./code";
import {
  photo,
  contact,
  career,
  powerPlatform,
  devSkills,
  services,
  projects,
  automations,
  education,
  stats,
} from "./data";

/** `on` turns true the first time the section scrolls into view. */
export type SectionProps = { on: boolean };

/** Stagger index for a reveal: style={d(2)} */
const d = (i: number) => ({ "--i": i }) as CSSProperties;

function Title({ a, b, sub }: { a: string; b?: string; sub?: string }) {
  return (
    <header className="sec-head">
      <h2 className="ttl" data-r style={d(0)}>
        <b>{a}</b> {b}
      </h2>
      {sub && (
        <p className="lead" data-r style={d(1)}>
          {sub}
        </p>
      )}
    </header>
  );
}

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Counter({
  to,
  on,
  suffix = "",
}: {
  to: number;
  on: boolean;
  suffix?: string;
}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (reduced()) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1500);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  return (
    <>
      {v}
      {suffix}
    </>
  );
}

/* ─── Home ─── */
const WORDS = [
  "Power Apps",
  "automated workflows",
  "SharePoint sites",
  "web apps",
  "mobile apps",
];

/** Cycles through WORDS, each sliding up into place. */
function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rot" aria-live="off">
      {WORDS.map((w, n) => (
        <span
          key={w}
          className={
            n === i
              ? "cur"
              : n === (i - 1 + WORDS.length) % WORDS.length
                ? "prev"
                : ""
          }
          aria-hidden={n !== i}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <div className="wrap hero">
      <FxSprinkles />
      <div className="hero-text">
        <span className="chip" data-r style={d(0)}>
          <i className="dot" /> {contact.title}
        </span>
        <h1>
          <span className="mask">
            <span data-r="rise" style={d(1)}>
              Andrew
            </span>
          </span>
          <span className="mask">
            <b data-r="rise" style={d(2)}>
              Yengi
            </b>
          </span>
        </h1>
        <p className="builds" data-r style={d(3)}>
          I build <Rotator />
        </p>
        <p className="lead" data-r style={d(4)}>
          Apps and automations that replace paperwork, built with Power
          Platform, React and Flutter.
        </p>
        <div className="row" data-r style={d(5)}>
          <button className="btn primary" onClick={() => scrollToId("contact")}>
            Let’s work together <Icon name="arrow" className="nudge" />
          </button>
          <a className="btn dark" href={contact.cv} download>
            <Icon name="download" className="drop" /> Download CV
          </a>
        </div>
        <div className="socials">
          {[
            {
              href: contact.linkedin,
              label: "LinkedIn",
              icon: "linkedin",
              ext: true,
            },
            { href: `mailto:${contact.email}`, label: "Email", icon: "mail" },
            { href: contact.phoneHref, label: "Phone", icon: "phone" },
          ].map((s, n) => (
            <a
              key={s.label}
              className="round"
              href={s.href}
              aria-label={s.label}
              target={s.ext ? "_blank" : undefined}
              rel="noreferrer"
              data-r="pop"
              style={d(6 + n)}
            >
              <Icon name={s.icon} />
            </a>
          ))}
        </div>
      </div>

      <div className="hero-photo" data-r="zoom" style={d(2)}>
        <div className="orbit" />
        <div className="disc" />
        <img src={photo} alt="Andrew Yengi" width={640} height={640} />
        <div className="badge b1" data-r="right" style={d(6)}>
          <span className="sq sm">
            <Icon name="automate" />
          </span>
          Power Platform
        </div>
        <div className="badge b2" data-r="left" style={d(7)}>
          <b>4+</b> years building
        </div>
      </div>
    </div>
  );
}

/* ─── About ─── */
export function About({ on }: SectionProps) {
  const info: [string, string][] = [
    ["Based in", contact.location],
    ["Languages", "English, Kiswahili, Arabic"],
    ["Freelancing", "Available"],
    ["Tutoring", "Available"],
  ];
  return (
    <div className="wrap split about">
      <div>
        <Title
          a="About"
          b="Me"
          sub="Software developer turning business processes into simple digital tools."
        />
        <dl className="info card" data-r style={d(2)}>
          {info.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="stats">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="stat card"
            data-r="pop"
            style={d(i + 3)}
          >
            <b>
              <Counter to={s.value} on={on} suffix={s.suffix} />
            </b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Career path: a line of stops, oldest on the left. The line fills as you scroll. ─── */
export function Career() {
  const flow = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = flow.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(r.height * 0.9, vh * 0.45);
      setP(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / span)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const n = career.length;
  return (
    <div className="wrap">
      <Title
        a="Career"
        b="Path"
        sub="Plus freelance development and training since 2023."
      />
      <CodeChips
        className="head-chips"
        chips={[
          { lang: "js", code: "career.at(-1).role // 'Automation Dev'" },
          { lang: "js", code: "years++" },
        ]}
      />
      <div className="flow" ref={flow} style={{ "--prog": p } as CSSProperties}>
        <div className="line">
          <span className="fill" />
        </div>
        <ol>
          {career.map((c, i) => {
            const lit = p >= (i / (n - 1)) * 0.96;
            return (
              <li
                key={c.company + c.dates}
                className={`${c.now ? "now" : ""}${lit ? " lit" : ""}`}
                data-r="up"
                style={d(i + 1)}
              >
                <span className="yr">{c.dates}</span>
                <span className="node">
                  <Icon name={c.icon} />
                </span>
                <div className="card">
                  {c.now && <span className="live">Current</span>}
                  <h3>{c.role}</h3>
                  <p>{c.company}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
/* ─── Skills ─── */
export function Skills() {
  return (
    <div className="wrap">
      <Title a="Technical" b="Skills" />
      <section className="pp card" data-r style={d(1)}>
        <header>
          <h3>Microsoft Power Platform</h3>
          <span className="tag">Main focus</span>
        </header>
        <div className="pp-grid">
          {powerPlatform.map((p, i) => (
            <div key={p.name} className="pp-tile" data-r="pop" style={d(i + 2)}>
              <span className="sq">
                <Icon name={p.icon} />
              </span>
              <div>
                <b>{p.name}</b>
                <small>{p.note}</small>
              </div>
            </div>
          ))}
        </div>
        <div className="pp-demo">
          <div data-r="up" style={d(4)}>
            <FlowDiagram />
          </div>
          <div data-r="up" style={d(5)}>
            <FxEditor />
          </div>
        </div>
      </section>
      <h4 className="label" data-r style={d(5)}>
        Development
      </h4>
      <div className="dev-row">
        <div className="dev-grid">
          {devSkills.map((s, i) => (
            <div
              key={s.name}
              className="dev card"
              data-r="pop"
              style={d(i + 6)}
            >
              <span className="app-ic">
                {s.logo ? <img src={s.logo} alt="" /> : <FlutterMark />}
              </span>
              <span>{s.name}</span>
            </div>
          ))}
        </div>
        <div data-r="up" style={d(8)}>
          <CodeWindow />
        </div>
      </div>
    </div>
  );
}

/* Cards lean towards the pointer. */
const tilt = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reduced()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 10}deg`);
    el.style.setProperty("--rx", `${-y * 10}deg`);
  },
  onPointerLeave: (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  },
};

/* ─── Services ─── */
export function Services() {
  return (
    <div className="wrap">
      <Title a="What I" b="Do" />
      <CodeChips
        className="head-chips"
        chips={[
          { lang: "html", code: '<button onclick="automate()">Go</button>' },
          { lang: "fx", code: 'Notify("Done!", NotificationType.Success)' },
        ]}
      />
      <div className="svc-grid">
        {services.map((s, i) => (
          <div key={s.title} className="tilt-wrap" data-r="up" style={d(i + 2)}>
            <article className="svc card tilt" {...tilt}>
              <span className="sq">
                <Icon name={s.icon} />
              </span>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
/* ─── Projects ─── */
type VTDoc = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

/** Runs a state change as a View Transition where the browser has them, so the screenshot
 *  grows from its card into the pop-up and back. Elsewhere it just runs. */
function morph(change: () => void, before?: () => void, after?: () => void) {
  const doc = document as VTDoc;
  if (!doc.startViewTransition || reduced()) return change();
  before?.();
  const vt = doc.startViewTransition(() => flushSync(change));
  vt.finished.finally(() => after?.());
}

const FIRST = 3;

/** "See more" under a group of cards; folding back scrolls to the group's label. */
function More({
  open,
  hidden,
  onToggle,
  label,
}: {
  open: boolean;
  hidden: number;
  onToggle: () => void;
  label: string;
}) {
  if (hidden <= 0) return null;
  return (
    <div className="more">
      <button className="more-btn" onClick={onToggle} aria-expanded={open}>
        {open ? "Show less" : `See ${hidden} more ${label}`}
        <Icon name="right" className={open ? "up" : "down"} />
      </button>
    </div>
  );
}

/** Cards past the first three, revealed by "See more", get a short entrance. */
const extra = (i: number) =>
  i < FIRST
    ? { "data-r": "up", style: d(i + 2) }
    : { className: "fresh", style: { "--j": i - FIRST } as CSSProperties };

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const [moreAuto, setMoreAuto] = useState(false);
  const [moreWeb, setMoreWeb] = useState(false);
  const autoHead = useRef<HTMLHeadingElement>(null);
  const webHead = useRef<HTMLHeadingElement>(null);
  const fold = (
    set: (v: boolean) => void,
    now: boolean,
    head: HTMLElement | null,
  ) => {
    set(!now);
    if (now)
      head?.scrollIntoView({
        behavior: reduced() ? "auto" : "smooth",
        block: "start",
      });
  };
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const shotOf = (i: number) =>
    cards.current[i]?.querySelector<HTMLElement>(".shot");

  const show = (i: number) => {
    const s = shotOf(i);
    morph(
      () => {
        if (s) s.style.viewTransitionName = "";
        setOpen(i);
      },
      () => s && (s.style.viewTransitionName = "proj-shot"),
    );
  };
  const hide = () => {
    if (open === null) return;
    const s = shotOf(open);
    morph(
      () => {
        setOpen(null);
        if (s) s.style.viewTransitionName = "proj-shot";
      },
      undefined,
      () => s && (s.style.viewTransitionName = ""),
    );
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  const p = open === null ? null : projects[open];
  return (
    <div className="wrap">
      <Title
        a="Selected"
        b="Projects"
        sub="Automations and apps I have built."
      />
      <CodeChips
        className="head-chips"
        chips={[
          { lang: "js", code: "const res = await fetch('/api/projects')" },
          { lang: "html", code: '<img src="app.webp" loading="lazy" />' },
        ]}
      />
      <h4 className="label" data-r style={d(1)} ref={autoHead}>
        Power Platform automation
      </h4>
      <div className="auto-grid">
        {automations.slice(0, moreAuto ? undefined : FIRST).map((a, i) => {
          const x = extra(i);
          return (
            <article
              key={a.name}
              {...x}
              className={`auto card ${x.className ?? ""}`}
            >
              <div
                className="auto-flow"
                aria-label={a.steps.map((s) => s[1]).join(", then ")}
              >
                {a.steps.map(([icon, label], j) => (
                  <div
                    key={label}
                    className="af-step"
                    style={{ "--k": j, "--c": i } as CSSProperties}
                  >
                    <span className="af-node">
                      <Icon name={icon} />
                    </span>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
              <div className="auto-body">
                <h3>{a.name}</h3>
                <p>{a.text}</p>
                <Pills items={a.tech} />
              </div>
            </article>
          );
        })}
      </div>
      <More
        open={moreAuto}
        hidden={automations.length - FIRST}
        label="automations"
        onToggle={() => fold(setMoreAuto, moreAuto, autoHead.current)}
      />

      <h4 className="label" data-r style={d(5)} ref={webHead}>
        Web &amp; mobile <span className="hint">· tap for details</span>
      </h4>
      <div className="proj-grid">
        {projects.slice(0, moreWeb ? undefined : FIRST).map((pr, i) => {
          const x = extra(i);
          return (
            <div
              key={pr.name}
              {...x}
              className={`tilt-wrap ${x.className ?? ""}`}
            >
              <button
                ref={(el) => (cards.current[i] = el)}
                className="proj card tilt"
                onClick={() => show(i)}
                {...tilt}
              >
                <Shot src={pr.image} />
                <span className="proj-body">
                  <b>{pr.name}</b>
                  <Pills items={pr.tech} />
                </span>
              </button>
            </div>
          );
        })}
      </div>
      <More
        open={moreWeb}
        hidden={projects.length - FIRST}
        label="projects"
        onToggle={() => fold(setMoreWeb, moreWeb, webHead.current)}
      />

      {p && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={p.name}
          onClick={hide}
        >
          <div className="modal-card card" onClick={(e) => e.stopPropagation()}>
            <button className="close round" onClick={hide} aria-label="Close">
              <Icon name="close" />
            </button>
            <Shot src={p.image} name="proj-shot" />
            <div className="modal-body">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <Pills items={p.tech} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Shot({ src, name }: { src: string; name?: string }) {
  return (
    <span
      className="shot"
      style={name ? ({ viewTransitionName: name } as CSSProperties) : undefined}
    >
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt="" loading="lazy" />
    </span>
  );
}
function Pills({ items }: { items: string[] }) {
  return (
    <span className="pills">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  );
}

/* ─── Education ─── */
export function Education() {
  return (
    <div className="wrap">
      <Title a="Education" />
      <CodeChips
        className="head-chips"
        chips={[
          { lang: "js", code: "const degree = 'B.E. CSE' // 2024" },
          { lang: "html", code: '<h3 class="grad">Graduated!</h3>' },
        ]}
      />
      <div className="edu-grid">
        {education.map((e, i) => (
          <article
            key={e.title}
            className={`edu card${e.main ? " main" : ""}`}
            data-r
            style={d(i + 2)}
          >
            <span className="sq">
              <Icon name="school" />
            </span>
            <span className="yrs">{e.years}</span>
            <h3>{e.title}</h3>
            <p>
              {e.school}
              <br />
              <small>{e.place}</small>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ─── Contact ─── */
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "service_0pahyc9",
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "template_zddaahe",
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "ajvUkgMFOkz3gFVgq",
};
const empty = { user_name: "", user_phone: "", user_email: "", message: "" };

export function Contact() {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    emailjs.send(EMAILJS.service, EMAILJS.template, form, EMAILJS.key).then(
      () => {
        setForm(empty);
        setState("sent");
      },
      () => setState("error"),
    );
  };
  const field = (name: keyof typeof empty) => ({
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) =>
      setForm({ ...form, [name]: e.target.value }),
  });

  const items: {
    icon: string;
    label: string;
    value: ReactNode;
    href?: string;
  }[] = [
    {
      icon: "phone",
      label: "Phone",
      value: contact.phone,
      href: contact.phoneHref,
    },
    {
      icon: "mail",
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: "Andrew Yengi",
      href: contact.linkedin,
    },
    { icon: "pin", label: "Address", value: contact.location },
  ];

  return (
    <div className="wrap split contact">
      <div>
        <Title a="Let’s work" b="together" sub="I reply within 24 hours." />
        <ul className="clist">
          {items.map((it, i) => {
            const body = (
              <>
                <span className="c-ic">
                  <Icon name={it.icon} />
                </span>
                <span>
                  <small>{it.label}</small>
                  <b>{it.value}</b>
                </span>
              </>
            );
            return (
              <li key={it.label} data-r style={d(i + 2)}>
                {it.href ? (
                  <a
                    href={it.href}
                    target={it.icon === "linkedin" ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <div>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <form className="cform card" onSubmit={submit} data-r style={d(2)}>
        <h3>Send a message</h3>
        <div className="two">
          <input
            required
            placeholder="Name"
            autoComplete="name"
            aria-label="Name"
            {...field("user_name")}
          />
          <input
            required
            placeholder="Phone"
            type="tel"
            autoComplete="tel"
            aria-label="Phone"
            {...field("user_phone")}
          />
        </div>
        <input
          required
          placeholder="Email"
          type="email"
          autoComplete="email"
          aria-label="Email"
          {...field("user_email")}
        />
        <textarea
          required
          placeholder="How can I help?"
          rows={5}
          aria-label="Message"
          {...field("message")}
        />
        <div className="row">
          <button className="btn primary" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send message"}{" "}
            <Icon name="send" />
          </button>
          <span className={`status ${state}`} role="status">
            {state === "sent" && "Thank you. Your message has been sent."}
            {state === "error" &&
              "It did not send. Please check your connection and try again."}
          </span>
        </div>
      </form>
    </div>
  );
}
