"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  Users, ClipboardCheck, CreditCard, Bus, Briefcase, Bell,
  Shield, ArrowRight, CheckCircle2, GraduationCap,
  BookOpen, UserCheck, Layers, Zap, Sun, Moon,
} from "lucide-react"
import { SCHOOL_NAME, SCHOOL_TAGLINE } from "@/lib/brand"

// ─── Theme ───────────────────────────────────────────────────────────────────

type C = {
  bg: string; bgAlt: string; card: string; cardHover: string
  border: string; borderStrong: string; brand: string; brandLight: string
  brandGlow: string; brandGrad: string; txt: string; txtSub: string; txtMuted: string
  navBg: string; dark: boolean
}

const PALETTE_YELLOW = "#E0B83D"
const PALETTE_SKY = "#4AABCC"
const PALETTE_BLUE_SOFT = "#2E88B0"
const PALETTE_BLUE_MED = "#1A6F94"
const PALETTE_YELLOW_TEXT = "#C49A28"
const GRAD_MAIN = `linear-gradient(135deg, ${PALETTE_YELLOW} 0%, ${PALETTE_SKY} 50%, ${PALETTE_BLUE_MED} 100%)`
const GRAD_H = `linear-gradient(90deg, ${PALETTE_YELLOW}, ${PALETTE_BLUE_MED})`

const DARK: C = {
  bg: "#0A1219", bgAlt: "#101C28", card: "rgba(255,255,255,0.05)",
  cardHover: "rgba(255,255,255,0.08)", border: "rgba(46,136,176,0.2)",
  borderStrong: "rgba(26,111,148,0.32)", brand: PALETTE_BLUE_MED, brandLight: PALETTE_BLUE_SOFT,
  brandGlow: "rgba(26,111,148,0.28)", brandGrad: GRAD_MAIN, txt: "#E4F0F7", txtSub: "#6AADCE",
  txtMuted: "#3D6A82", navBg: "rgba(10,18,25,0.94)", dark: true,
}

const LIGHT: C = {
  bg: "#E8F1F6", bgAlt: "#D8E8F0", card: "#F7FBFD",
  cardHover: "#EFF6FA", border: "rgba(26,111,148,0.22)", borderStrong: "rgba(26,111,148,0.34)",
  brand: PALETTE_BLUE_MED, brandLight: PALETTE_BLUE_SOFT, brandGlow: "rgba(26,111,148,0.22)",
  brandGrad: GRAD_MAIN, txt: "#0F2A3D", txtSub: "#2E5570", txtMuted: "#4A7A94",
  navBg: "rgba(232,241,246,0.94)", dark: false,
}

const Ctx = createContext<{ c: C; toggle: () => void }>({ c: DARK, toggle: () => {} })
const useT = () => useContext(Ctx)

// ─── Hooks ───────────────────────────────────────────────────────────────────

type Dir = "up" | "left" | "right" | "zoom"

function useReveal(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, vis }
}

function Reveal({ children, dir = "up", delay = 0, style: sx, className = "" }: {
  children: React.ReactNode; dir?: Dir; delay?: number
  style?: React.CSSProperties; className?: string
}) {
  const { ref, vis } = useReveal()
  const FROM: Record<Dir, string> = {
    up: "translateY(28px)", left: "translateX(-28px)",
    right: "translateX(28px)", zoom: "scale(0.95)",
  }
  return (
    <div ref={ref} className={className} style={{
      ...sx,
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : FROM[dir],
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  )
}

function useCount(to: number, suffix = "", ms = 1400) {
  const ref = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current; if (!el) return
    let fired = false
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired) {
        fired = true; obs.disconnect()
        let s: number | null = null
        const tick = (t: number) => {
          if (!s) s = t
          const p = Math.min((t - s) / ms, 1)
          setN(Math.round((1 - (1 - p) ** 3) * to))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [to, ms])
  return { ref, val: n + suffix }
}

function useMobile(bp = 768) {
  const [m, setM] = useState(false)
  useEffect(() => {
    const fn = () => setM(window.innerWidth < bp)
    fn(); window.addEventListener("resize", fn)
    return () => window.removeEventListener("resize", fn)
  }, [bp])
  return m
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const { c, toggle } = useT()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? c.navBg : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? `1px solid ${c.border}` : "1px solid transparent",
      transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: GRAD_MAIN, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GraduationCap size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: c.txt, letterSpacing: "-0.02em" }}>{SCHOOL_NAME}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={toggle} aria-label="Toggle theme" style={{
            width: 34, height: 34, borderRadius: 8, border: `1px solid ${c.border}`,
            background: c.card, cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", color: c.txtSub, transition: "border-color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = c.borderStrong}
          onMouseLeave={e => e.currentTarget.style.borderColor = c.border}
          >
            {c.dark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <Link href="#get-access" style={{ fontSize: 13, fontWeight: 500, color: c.txtSub, textDecoration: "none", padding: "8px 12px" }}>Sign in</Link>
          <Link href="#get-access" style={{
            fontSize: 13, fontWeight: 600, color: "#fff", background: c.brandGrad,
            padding: "8px 18px", borderRadius: 8, textDecoration: "none",
            display: "flex", alignItems: "center", gap: 5,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Get access <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </nav>
  )
}

// ─── Hero Widgets ─────────────────────────────────────────────────────────────

function AttendanceWidget() {
  const { c } = useT()
  return (
    <div style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 16, padding: "20px 22px", boxShadow: c.dark ? "0 12px 40px rgba(0,0,0,0.4)" : "0 8px 32px rgba(0,0,0,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: c.txtSub }}>Live attendance</span>
        <span style={{ fontSize: 10, fontWeight: 700, color: PALETTE_SKY, background: "rgba(26,111,148,0.28)", padding: "3px 8px", borderRadius: 999, letterSpacing: "0.04em" }}>● LIVE</span>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 800, color: c.txt, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 14 }}>96.4%</div>
      <div style={{ height: 5, background: c.border, borderRadius: 999, marginBottom: 10 }}>
        <div style={{ height: "100%", width: "96.4%", background: GRAD_H, borderRadius: 999 }} />
      </div>
      <div style={{ fontSize: 12, color: c.txtSub }}><b style={{ color: c.txt }}>47</b> present · <b style={{ color: "#D48C8C" }}>2</b> absent</div>
    </div>
  )
}

function FeeWidget() {
  const { c } = useT()
  const bars = [55, 72, 40, 88, 65, 80, 95]
  return (
    <div style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 16, padding: "20px 22px", boxShadow: c.dark ? "0 12px 40px rgba(0,0,0,0.4)" : "0 8px 32px rgba(0,0,0,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: c.txtSub }}>Fee collection</span>
        <span style={{ fontSize: 11, color: c.txtMuted }}>This month</span>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, color: c.txt, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 4 }}>₹84,200</div>
      <div style={{ fontSize: 12, color: PALETTE_BLUE_SOFT, fontWeight: 600, marginBottom: 14 }}>↑ 12% vs last month</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 36, marginBottom: 10 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, height: `${h}%`, background: GRAD_H, borderRadius: "3px 3px 0 0", opacity: i === 6 ? 1 : 0.25 + i * 0.1 }} />
        ))}
      </div>
      <div style={{ fontSize: 12, color: c.txtSub }}><b style={{ color: PALETTE_YELLOW_TEXT }}>6 pending</b> · <b style={{ color: PALETTE_BLUE_SOFT }}>43 cleared</b></div>
    </div>
  )
}

function BusWidget() {
  const { c } = useT()
  const [pulse, setPulse] = useState(false)
  useEffect(() => { const i = setInterval(() => setPulse(p => !p), 1000); return () => clearInterval(i) }, [])
  return (
    <div style={{ background: c.brandGrad, borderRadius: 16, padding: "20px 22px", boxShadow: `0 12px 40px ${c.brandGlow}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bus size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>GPS tracking</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>Live route update</div>
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 44, fontWeight: 900, color: "#fff", letterSpacing: "-0.05em", lineHeight: 1, marginBottom: 12 }}>4 min</div>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff", opacity: pulse ? 1 : 0.35, boxShadow: pulse ? "0 0 8px rgba(255,255,255,0.8)" : "none", transition: "opacity 0.5s, box-shadow 0.5s" }} />
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>Tracked across all routes · Live</span>
      </div>
    </div>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const { c } = useT()
  const mob = useMobile()
  const [in_, setIn] = useState(false)
  useEffect(() => { const t = setTimeout(() => setIn(true), 60); return () => clearTimeout(t) }, [])
  const f = (d: number): React.CSSProperties => ({
    opacity: in_ ? 1 : 0,
    transform: in_ ? "none" : "translateY(22px)",
    transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${d}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${d}ms`,
  })
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: mob ? "100px 24px 60px" : "100px 24px 80px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "55%", height: "100%", background: `radial-gradient(ellipse 65% 55% at 75% 45%, rgba(224,184,61,0.16) 0%, rgba(26,111,148,0.18) 45%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "20%", left: "-10%", width: "40%", height: "50%", background: "radial-gradient(ellipse, rgba(74,171,204,0.14) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${c.border} 1px, transparent 1px), linear-gradient(90deg, ${c.border} 1px, transparent 1px)`, backgroundSize: "52px 52px", maskImage: "radial-gradient(ellipse 65% 85% at 25% 50%, black 0%, transparent 75%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: mob ? "1fr" : "55fr 45fr", gap: mob ? 56 : 72, alignItems: "center", position: "relative" }}>
        <div>
          <div style={{ ...f(0), display: "inline-flex", alignItems: "center", gap: 7, fontSize: 11, fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color: c.brandLight, background: `linear-gradient(135deg, rgba(224,184,61,0.22), rgba(74,171,204,0.22))`, border: `1px solid rgba(26,111,148,0.38)`, padding: "5px 12px", borderRadius: 999, marginBottom: 28 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: GRAD_H, display: "inline-block" }} />
            {SCHOOL_TAGLINE}
          </div>
          <h1 style={{ ...f(80), fontFamily: "var(--font-display)", fontSize: `clamp(46px, 5.5vw, 78px)`, fontWeight: 800, color: c.txt, letterSpacing: "-0.038em", lineHeight: 1.03, margin: "0 0 24px" }}>
            Every school.<br />
            <span style={{ background: GRAD_H, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>One</span><br />
            platform.
          </h1>
          <p style={{ ...f(160), fontSize: 17, color: c.txtSub, lineHeight: 1.72, maxWidth: 440, margin: "0 0 40px" }}>
            {SCHOOL_NAME} is a complete school management platform — admissions, attendance, fees, payroll, and parent communication in one place, built for schools of every size with a dedicated portal for every role.
          </p>
          <div style={{ ...f(240), display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="#get-access" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: c.brandGrad, color: "#fff", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: 10, textDecoration: "none", boxShadow: `0 4px 20px ${c.brandGlow}`, transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 10px 28px ${c.brandGlow}` }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 4px 20px ${c.brandGlow}` }}
            >Get started <ArrowRight size={16} /></Link>
            <a href="#features" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: c.txtSub, fontWeight: 600, fontSize: 15, padding: "13px 26px", borderRadius: 10, textDecoration: "none", border: `1px solid ${c.border}`, background: c.card, transition: "border-color 0.2s, color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderStrong; e.currentTarget.style.color = c.txt }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.txtSub }}
            >Explore features</a>
          </div>
        </div>

        {!mob && (
          <div style={{ ...f(300), display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ transform: "translateX(20px)" }}><AttendanceWidget /></div>
            <div style={{ transform: "translateX(-16px)" }}><FeeWidget /></div>
            <div style={{ transform: "translateX(12px)" }}><BusWidget /></div>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Marquee ─────────────────────────────────────────────────────────────────

const ITEMS = ["Admissions", "Attendance Tracking", "Fee Management", "Staff Payroll", "Live GPS Tracking", "Parent Portal", "Communication Hub", "Timetable", "Exam Results", "Identity Card", "Salary Slips", "HR Management", "Daily Reports"]

function Marquee() {
  const { c } = useT()
  const all = [...ITEMS, ...ITEMS]
  return (
    <div style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`, background: c.bgAlt, padding: "13px 0", overflow: "hidden" }}>
      <style>{`@keyframes lp-run { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      <div style={{ display: "flex", width: "max-content", animation: "lp-run 32s linear infinite" }}>
        {all.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "0 28px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: c.txtMuted, whiteSpace: "nowrap" }}>{item}</span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: c.txtMuted, flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function Stats() {
  const { c } = useT()
  const STATS = [
    { to: 100, suffix: "+", label: "Schools onboarded" },
    { to: 50, suffix: "K+", label: "Students managed" },
    { to: 12, suffix: "+", label: "Core modules" },
    { to: 5, suffix: "", label: "Role portals" },
  ]
  function Stat({ to, suffix, label }: { to: number; suffix: string; label: string }) {
    const { ref, val } = useCount(to, suffix)
    return (
      <div ref={ref} style={{ textAlign: "center", padding: "8px 24px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 800, color: c.txt, letterSpacing: "-0.04em", lineHeight: 1 }}>{val}</div>
        <div style={{ fontSize: 13, color: c.txtSub, marginTop: 8, fontWeight: 500 }}>{label}</div>
      </div>
    )
  }
  return (
    <section style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            {STATS.map((s, i) => (
              <div key={i} style={{ borderLeft: i > 0 ? `1px solid ${c.border}` : "none" }}>
                <Stat {...s} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Bento Features ───────────────────────────────────────────────────────────

function BCard({ children, style: sx }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const { c } = useT()
  return (
    <div style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 20, padding: "32px 28px", height: "100%", boxSizing: "border-box", transition: "border-color 0.3s", ...sx }}
      onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = c.borderStrong}
      onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = c.border}
    >
      {children}
    </div>
  )
}

function Tag({ label, color }: { label: string; color: string }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", color, marginBottom: 16 }}>{label}</div>
}

function AdmissionsCard() {
  const { c } = useT()
  const stages = [
    { label: "Enquiry received", n: 48, pct: 100, color: c.brand },
    { label: "Documents verified", n: 31, pct: 65, color: c.brandLight },
    { label: "Interview done", n: 24, pct: 50, color: PALETTE_BLUE_SOFT },
    { label: "Enrolled", n: 18, pct: 38, color: PALETTE_BLUE_MED },
  ]
  return (
    <BCard>
      <Tag label="Admissions Pipeline" color={c.brand} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>From enquiry to enrolled — for every school</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 28 }}>Multi-step forms, document uploads, and stage tracking — configurable per school, from first contact to final enrolment.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {stages.map(s => (
          <div key={s.label}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: c.txtSub }}>{s.label}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: c.txt }}>{s.n}</span>
            </div>
            <div style={{ height: 4, background: c.border, borderRadius: 999 }}>
              <div style={{ height: "100%", width: `${s.pct}%`, background: s.color, borderRadius: 999 }} />
            </div>
          </div>
        ))}
      </div>
    </BCard>
  )
}

function AttCard() {
  const { c } = useT()
  const heat = [1,1,1,0.9,1,0.8,1, 1,0.7,1,1,0,1,1, 0.9,1,1,1,0.6,1,1, 1,1,0,1,1,0.85,1, 1,0.9,1,1,1,1,0]
  return (
    <BCard>
      <Tag label="Attendance" color={PALETTE_YELLOW_TEXT} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>Attendance across every classroom</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 24 }}>One-click marking, leave tracking, holiday calendars, and exportable reports — standardised for all schools on the platform.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5, marginBottom: 12 }}>
        {heat.map((v, i) => (
          <div key={i} style={{ aspectRatio: "1", borderRadius: 4, background: v > 0.7 ? PALETTE_YELLOW : v > 0.3 ? `${PALETTE_BLUE_SOFT}66` : c.border }} />
        ))}
      </div>
      <div style={{ fontSize: 12, color: c.txtSub }}>Monthly heatmap · <b style={{ color: c.txt }}>96.4%</b> avg rate</div>
    </BCard>
  )
}

function FeeCard() {
  const { c } = useT()
  const bars = [62, 78, 48, 90, 70, 85, 95]
  return (
    <BCard>
      <Tag label="Fee & Finance" color={PALETTE_BLUE_MED} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>Finance that scales with your school</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 20 }}>Each school structures fees by class, collects via Razorpay, and auto-generates statements — no spreadsheets required.</p>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 800, color: c.txt, letterSpacing: "-0.04em", marginBottom: 14 }}>
        ₹84,200 <span style={{ fontSize: 13, fontWeight: 500, color: PALETTE_BLUE_SOFT }}>this month</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 44 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, height: `${h}%`, background: GRAD_H, borderRadius: "3px 3px 0 0", opacity: i === 6 ? 1 : 0.2 + i * 0.1 }} />
        ))}
      </div>
    </BCard>
  )
}

function TransportCard() {
  const { c } = useT()
  const pts = [[30,90],[60,52],[100,72],[140,34],[175,52]]
  return (
    <BCard>
      <Tag label="Transport & GPS" color={PALETTE_BLUE_SOFT} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>Live transport tracking for every parent</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 20 }}>Schools register routes, assign students, and give parents real-time bus tracking on their phones.</p>
      <div style={{ position: "relative", height: 100, background: c.dark ? "linear-gradient(135deg, rgba(224,184,61,0.14), rgba(26,111,148,0.16))" : "linear-gradient(135deg, rgba(224,184,61,0.22), rgba(74,171,204,0.28))", borderRadius: 12, border: `1px solid rgba(26,111,148,0.32)`, overflow: "hidden" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 200 110" preserveAspectRatio="none">
          <polyline points={pts.map(p => p.join(",")).join(" ")} fill="none" stroke="rgba(26,111,148,0.65)" strokeWidth={2} strokeDasharray="5 3" />
        </svg>
        {pts.map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: `${(x / 200) * 100}%`, top: `${(y / 110) * 100}%`, width: i === 2 ? 10 : 7, height: i === 2 ? 10 : 7, borderRadius: "50%", background: i === 2 ? PALETTE_BLUE_MED : PALETTE_YELLOW, transform: "translate(-50%,-50%)", boxShadow: i === 2 ? `0 0 10px ${PALETTE_BLUE_MED}` : undefined }} />
        ))}
        <div style={{ position: "absolute", bottom: 8, left: 12, fontSize: 11, color: c.txtSub, fontWeight: 600 }}>Multi-route · Real-time fleet view</div>
      </div>
    </BCard>
  )
}

function PayrollCard() {
  const { c } = useT()
  const rows = [
    { name: "Teaching Staff", n: 24, amt: "₹6.2L" },
    { name: "Admin Staff", n: 18, amt: "₹3.8L" },
    { name: "Support Staff", n: 45, amt: "₹5.1L" },
  ]
  return (
    <BCard>
      <Tag label="Payroll & HR" color={PALETTE_BLUE_MED} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>Payroll built for school staff</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 20 }}>Calculate salaries, generate PDF slips, and track revisions — monthly payroll for teaching, admin, and support staff in minutes.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map(r => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: c.dark ? "rgba(26,111,148,0.16)" : "rgba(74,171,204,0.22)", borderRadius: 10, border: `1px solid rgba(26,111,148,0.28)` }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: c.txt }}>{r.name}</div>
              <div style={{ fontSize: 11, color: c.txtSub }}>{r.n} members</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE_BLUE_MED }}>{r.amt}</div>
          </div>
        ))}
      </div>
    </BCard>
  )
}

function CommCard() {
  const { c } = useT()
  const msgs = [
    { ch: "WhatsApp", txt: "Fee reminder dispatched to parents", time: "2m ago", dot: "#25D366" },
    { ch: "Push", txt: "Holiday notice sent across schools", time: "1h ago", dot: c.brand },
    { ch: "SMS", txt: "Exam schedule published platform-wide", time: "3h ago", dot: PALETTE_YELLOW_TEXT },
  ]
  return (
    <BCard>
      <Tag label="Communication Hub" color={PALETTE_BLUE_SOFT} />
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 8 }}>Reach parents at every school</h3>
      <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.65, marginBottom: 20 }}>WhatsApp, SMS, push, and in-app messaging from one hub — with approval workflows before anything goes out.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {msgs.map(m => (
          <div key={m.ch} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", background: c.dark ? "linear-gradient(135deg, rgba(224,184,61,0.12), rgba(26,111,148,0.16))" : "linear-gradient(135deg, rgba(224,184,61,0.18), rgba(74,171,204,0.24))", borderRadius: 10, border: `1px solid rgba(26,111,148,0.28)` }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.dot, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: PALETTE_BLUE_SOFT, marginBottom: 1 }}>{m.ch}</div>
              <div style={{ fontSize: 12, color: c.txtSub, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.txt}</div>
            </div>
            <div style={{ fontSize: 11, color: c.txtMuted, flexShrink: 0 }}>{m.time}</div>
          </div>
        ))}
      </div>
    </BCard>
  )
}

function Features() {
  const { c } = useT()
  const mob = useMobile()
  const items = [
    { span: mob ? 1 : 2, el: <AdmissionsCard /> },
    { span: 1,           el: <AttCard /> },
    { span: 1,           el: <FeeCard /> },
    { span: mob ? 1 : 2, el: <TransportCard /> },
    { span: mob ? 1 : 2, el: <PayrollCard /> },
    { span: 1,           el: <CommCard /> },
  ]
  return (
    <section id="features" style={{ padding: "0 24px 120px", background: c.bgAlt }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 96 }}>
        <Reveal>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: c.brand, marginBottom: 12 }}>Platform capabilities</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 800, color: c.txt, letterSpacing: "-0.035em", lineHeight: 1.1, marginBottom: 12 }}>Everything schools need, in one OS</h2>
          <p style={{ fontSize: 16, color: c.txtSub, lineHeight: 1.7, maxWidth: 480, marginBottom: 56 }}>Purpose-built modules that work together across every school on the platform — not a bundle of disconnected tools.</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(3, 1fr)", gap: 14 }}>
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 65} style={{ gridColumn: `span ${item.span}` }}>
              {item.el}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Portals ─────────────────────────────────────────────────────────────────

const PORTALS = [
  { role: "Admin", color: PALETTE_BLUE_MED, glow: "rgba(26,111,148,0.18)", icon: Shield, sub: "School-wide control", pts: ["Manage students & staff", "Finance dashboards", "Granular access controls", "Payroll & HR"] },
  { role: "Teacher", color: PALETTE_YELLOW_TEXT, glow: "rgba(224,184,61,0.2)", icon: BookOpen, sub: "Classroom tools", pts: ["Mark daily attendance", "Student grades", "Class timetable", "Message parents"] },
  { role: "Parent", color: PALETTE_BLUE_SOFT, glow: "rgba(46,136,176,0.18)", icon: UserCheck, sub: "Full child visibility", pts: ["Live GPS tracking", "Pay fees online", "View attendance", "School alerts"] },
  { role: "Student", color: PALETTE_SKY, glow: "rgba(74,171,204,0.2)", icon: GraduationCap, sub: "Academic access", pts: ["Own attendance", "Study materials", "Test scores", "Notifications"] },
]

function Portals() {
  const { c } = useT()
  return (
    <section id="portals" style={{ padding: "96px 24px 120px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: PALETTE_BLUE_MED, marginBottom: 12 }}>Role-based portals</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 800, color: c.txt, letterSpacing: "-0.035em", lineHeight: 1.1, marginBottom: 56 }}>
            One platform.<br />Every role, every school.
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
          {PORTALS.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.role} delay={i * 80}>
                <div style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 20, overflow: "hidden", cursor: "default", transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-5px)"; el.style.borderColor = `${p.color}45`; el.style.boxShadow = `0 20px 48px ${p.glow}` }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "none"; el.style.borderColor = c.border; el.style.boxShadow = "none" }}
                >
                  <div style={{ height: 4, background: p.color }} />
                  <div style={{ padding: "24px 22px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: p.glow, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${p.color}20` }}>
                        <Icon size={17} color={p.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: p.color }}>{p.role}</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: c.txt }}>{p.sub}</div>
                      </div>
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                      {p.pts.map(pt => (
                        <li key={pt} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <CheckCircle2 size={13} color={p.color} style={{ flexShrink: 0 }} />
                          <span style={{ fontSize: 13, color: c.txtSub }}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── How it works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const { c } = useT()
  const STEPS = [
    { n: "01", title: "Schools onboard in minutes", body: "Each school sets up classes, sections, subjects, and staff roles quickly. Import existing student records from Excel in one click.", icon: Layers },
    { n: "02", title: "Connect every stakeholder", body: "Teachers, parents, and students get role-specific portals — configured per school, managed from one platform.", icon: Users },
    { n: "03", title: "One OS, unlimited schools", body: "Attendance, fees, payroll, and communication run through a single operating system. Reports update in real time for every school.", icon: Zap },
  ]
  return (
    <section id="how-it-works" style={{ padding: "0 24px 120px", background: c.bgAlt }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 96 }}>
        <Reveal>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: c.brand, marginBottom: 12 }}>Getting started</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 800, color: c.txt, letterSpacing: "-0.035em", lineHeight: 1.1, marginBottom: 56 }}>
            Any school live<br />in a day.
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <Reveal key={step.n} delay={i * 100}>
                <div style={{ padding: "36px", position: "relative", borderLeft: i > 0 ? `1px solid ${c.border}` : "none" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 96, fontWeight: 900, color: c.brand, opacity: 0.06, lineHeight: 1, position: "absolute", top: 16, right: 20, userSelect: "none", pointerEvents: "none" }}>{step.n}</div>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: c.brandGlow, border: `1px solid ${c.brand}25`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
                    <Icon size={20} color={c.brandLight} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 700, color: c.txt, letterSpacing: "-0.02em", marginBottom: 10 }}>{step.title}</h3>
                  <p style={{ fontSize: 14, color: c.txtSub, lineHeight: 1.75, margin: 0 }}>{step.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── CTA ─────────────────────────────────────────────────────────────────────

function CtaBanner() {
  const { c } = useT()
  return (
    <section id="get-access" style={{ padding: "96px 24px 120px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal dir="zoom">
          <div style={{ background: c.brandGrad, borderRadius: 24, padding: "clamp(48px,6vw,88px) clamp(32px,6vw,80px)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(255,255,255,0.08)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -100, left: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(26,111,148,0.2)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: "30%", right: "15%", width: 200, height: 200, borderRadius: "50%", background: "rgba(224,184,61,0.18)", pointerEvents: "none" }} />
            <div style={{ position: "relative", maxWidth: 580 }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.035em", lineHeight: 1.1, marginBottom: 18 }}>
                Bring {SCHOOL_NAME} to your school
              </h2>
              <p style={{ fontSize: 17, color: "rgba(255,255,255,0.72)", lineHeight: 1.65, marginBottom: 36 }}>
                Join schools already running admissions, fees, attendance, and payroll on one unified platform — built for institutions of every size.
              </p>
              <Link href="#get-access" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: PALETTE_BLUE_MED, fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: 10, textDecoration: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.15)", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.22)" }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)" }}
              >Get access now <ArrowRight size={16} /></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  const { c } = useT()
  return (
    <footer style={{ borderTop: `1px solid ${c.border}`, padding: "36px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: GRAD_MAIN, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <GraduationCap size={14} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: c.txt }}>{SCHOOL_NAME}</span>
          <span style={{ fontSize: 13, color: c.txtMuted }}>· {SCHOOL_TAGLINE}</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: c.txtMuted }}>Built by Aviontive LLP</span>
          <Link href="#get-access" style={{ fontSize: 13, color: c.txtSub, textDecoration: "none", fontWeight: 500 }}>Sign in →</Link>
        </div>
      </div>
    </footer>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export function LandingPage() {
  const [isDark, setIsDark] = useState(true)
  useEffect(() => {
    const saved = localStorage.getItem("lp-theme")
    if (saved) setIsDark(saved === "dark")
  }, [])
  const toggle = () => setIsDark(d => { localStorage.setItem("lp-theme", !d ? "dark" : "light"); return !d })
  const c = isDark ? DARK : LIGHT
  return (
    <Ctx.Provider value={{ c, toggle }}>
      <div style={{ background: c.bg, minHeight: "100vh", color: c.txt, transition: "background 0.4s, color 0.3s" }}>
        <Nav />
        <Hero />
        <Marquee />
        <Stats />
        <Features />
        <Portals />
        <HowItWorks />
        <CtaBanner />
        <Footer />
      </div>
    </Ctx.Provider>
  )
}
