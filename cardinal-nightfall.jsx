import React, { useState, useEffect, useRef, useMemo } from "react";

/* ================================================================== */
/*  CARDINAL — "Escape the fog."                                       */
/*  Cinematic dark-editorial reskin: near-black · bone · ember,        */
/*  duotone photography, film grain, slow atmospheric motion.          */
/*  Same product: diagnose → roadmap → match → track.                  */
/* ================================================================== */

const C = {
  bg: "#0C0C0D", bg2: "#141315", panel: "#171519", panel2: "#1E1B20",
  bone: "#ECE4D6", bone2: "#CFC7B8", mut: "#827D74",
  ember: "#E4813C", emberDim: "#A85A26", emberSoft: "#F0A768",
  line: "rgba(236,228,214,0.12)", line2: "rgba(236,228,214,0.20)",
};

const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IMG = {
  hero: u("1499750310107-5fef28a66643", 1700),
  world: u("1451187580459-43490279c0fa", 1700),
  step1: u("1434030216411-0b793f4b4173", 800),
  step2: u("1524178232363-1fb2b075b655", 800),
  step3: u("1454165804606-c3d57bc86b40", 800),
};
const MENTORS = [
  { name: "Sarah Whitfield", role: "Former IELTS Examiner · London", img: u("1494790108377-be9c29b29330", 640), rating: 4.9, students: 1200, price: "$38/hr", tag: "IELTS 7.5+" },
  { name: "David Chen", role: "Business English · Singapore", img: u("1500648767791-00dcc994a43e", 640), rating: 4.8, students: 860, price: "$32/hr", tag: "Corporate & interviews" },
  { name: "Amara Okoye", role: "Fluency Coach · Toronto", img: u("1438761681033-6461ffad8d80", 640), rating: 5.0, students: 540, price: "$29/hr", tag: "Speaking confidence" },
];
const CENTERS = [
  { name: "Cambridge Global Academy", type: "Institution", mode: "Hybrid · Online", fit: 94, tuition: "$220/mo", rating: 4.7, reviews: 312, img: u("1523050854058-8df90110c9f1", 800), plan: "6-month B1→B2 path, small groups + 4 private sessions/mo focused on meetings & email.", why: "Strong business-English track — matches your goal and industry.", tag: "Best match" },
  { name: "Elena — IELTS 1:1 Coach", type: "Private mentor", mode: "Online", fit: 88, tuition: "$170/mo", img: u("1544005313-94ddf0286df2", 800), rating: 4.9, reviews: 87, plan: "1:1 focus on Writing & Speaking, target 6.5, 3 sessions/week with detailed feedback.", why: "Targets the two skills your test flagged as weakest.", tag: "Most flexible" },
  { name: "FluentWork — Online Cohort", type: "Platform", mode: "Online", fit: 81, tuition: "$95/mo", img: u("1516321318423-f06f85e504b3", 800), rating: 4.5, reviews: 540, plan: "12-week themed cohort for workplace English — group practice + daily AI pronunciation.", why: "In budget — a lighter start before committing to intensive study.", tag: "Best value" },
];

const INDUSTRIES = ["Engineering / IT", "Finance / Accounting", "Manufacturing / Logistics", "Healthcare / Pharma", "Sales / Marketing", "Other"];
const GOALS = [
  { id: "communication", label: "Workplace communication", note: "Meetings, email, global teams" },
  { id: "ielts", label: "IELTS", note: "Study abroad / migration" },
  { id: "toeic", label: "TOEIC", note: "Certification / hiring" },
  { id: "interview", label: "Job interviews", note: "Multinational roles" },
];
const TIMELINES = ["3 months", "6 months", "9–12 months"];
const BUDGETS = ["< $100 / mo", "$100–250 / mo", "> $250 / mo"];
const MODES = ["Online", "In-person", "Hybrid"];

const QUESTIONS = [
  { skill: "Vocabulary", w: 1, q: "Choose the word closest in meaning to \u201Cdeadline\u201D:", opts: ["Bonus", "Due date", "Meeting room", "Salary"], a: 1 },
  { skill: "Grammar", w: 1, q: "The report ____ by Friday.", opts: ["will finish", "will be finished", "finishing", "is finish"], a: 1 },
  { skill: "Email / Work", w: 2, q: "Most professional way to open a request email:", opts: ["Hey, do this now.", "I would appreciate it if you could\u2026", "Send me the file fast.", "You must reply."], a: 1 },
  { skill: "Reading", w: 2, q: "\u201CThe launch was postponed due to budget constraints.\u201D This means it was:", opts: ["Cancelled forever", "Delayed because of money", "Made bigger", "A success"], a: 1 },
  { skill: "Listening (sim.)", w: 2, q: "You hear: \u201CCould you walk me through the numbers?\u201D The speaker wants you to:", opts: ["Go for a walk", "Explain the figures", "Count the steps", "Leave"], a: 1 },
  { skill: "Business idiom", w: 3, q: "\u201CLet\u2019s touch base next week\u201D means:", opts: ["Play baseball", "Reconnect / check in", "Sign a contract", "Take a holiday"], a: 1 },
];

function cefrFrom(pct) {
  if (pct >= 85) return { level: "B2", band: "Upper-intermediate", desc: "Confident across most work situations.", exam: "IELTS 6.0–6.5 / TOEIC 700+" };
  if (pct >= 65) return { level: "B1+", band: "Intermediate +", desc: "Solid communicator — polish fluency & academic skills.", exam: "IELTS 5.0–5.5 / TOEIC 550–650" };
  if (pct >= 45) return { level: "B1", band: "Intermediate", desc: "Good base — expand professional vocabulary.", exam: "TOEIC 450–550" };
  return { level: "A2", band: "Elementary", desc: "Rebuild core grammar & vocabulary first.", exam: "TOEIC 300–450 · hold off on IELTS" };
}

const GRAIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
::selection{background:${C.ember};color:${C.bg}}
html{scroll-behavior:smooth}
body{background:${C.bg}}
.disp{font-family:'Fraunces',Georgia,serif}
.sans{font-family:'Space Grotesk',system-ui,sans-serif}
.mono{font-family:'Space Mono',monospace}
.lift{transition:transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .6s,border-color .6s}
.lift:hover{transform:translateY(-9px);box-shadow:0 34px 70px -30px rgba(0,0,0,.8);border-color:${C.line2}}
.zoom{overflow:hidden}
.zoom img{transition:transform 1.5s cubic-bezier(.2,.7,.2,1)}
.zoom:hover img{transform:scale(1.1)}
.arrow span{display:inline-block;transition:transform .3s}
.arrow:hover span{transform:translateX(5px)}
.navlink{position:relative;cursor:pointer}
.navlink::after{content:'';position:absolute;left:0;bottom:-5px;width:0;height:1px;background:${C.ember};transition:width .4s cubic-bezier(.2,.7,.2,1)}
.navlink:hover::after{width:100%}
.kb{animation:kb 32s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1.04)}to{transform:scale(1.2)}}
.cin{opacity:0;animation:cin 1.2s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes cin{from{opacity:0;filter:blur(16px);transform:translateY(26px)}to{opacity:1;filter:blur(0);transform:none}}
.float{animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
.spin{animation:spin 60s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.stepin{animation:stepin .55s cubic-bezier(.2,.7,.2,1)}
@keyframes stepin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.marquee{display:flex;gap:60px;animation:mq 34s linear infinite;white-space:nowrap}
@keyframes mq{to{transform:translateX(-50%)}}
.press:active{transform:scale(.97)}
.pulse{animation:pulse 4s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.5}50%{opacity:.85}}
select.field{-webkit-appearance:none;appearance:none;background:transparent;color:${C.bone}}
select.field option{background:${C.panel};color:${C.bone}}
@media (max-width:820px){.grid2{grid-template-columns:1fr!important}.grid3{grid-template-columns:1fr!important}.grid4{grid-template-columns:1fr 1fr!important}.mcard{grid-template-columns:1fr!important}.hidem{display:none!important}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

/* --------------------------- hooks ------------------------------- */
function useInView(threshold = 0.16) {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); ob.disconnect(); } }, { threshold });
    ob.observe(el); return () => ob.disconnect();
  }, [threshold]);
  return [ref, seen];
}
function Reveal({ children, delay = 0, y = 28, style }) {
  const [ref, seen] = useInView();
  return <div ref={ref} style={{ ...style, opacity: seen ? 1 : 0, transform: seen ? "none" : `translateY(${y}px)`, transition: `opacity .9s ease ${delay}ms, transform .9s cubic-bezier(.2,.7,.2,1) ${delay}ms` }}>{children}</div>;
}
function useCountUp(target, on, dur = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return; let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); setN(target * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [on, target, dur]);
  return n;
}

/* --------------------------- pieces ------------------------------ */
function Photo({ src, alt, style, cls, duotone }) {
  const [err, setErr] = useState(false);
  return (
    <div className={cls} style={{ position: "relative", overflow: "hidden", background: C.bg2, ...style }}>
      {!err && <img src={src} alt={alt || ""} loading="lazy" onError={() => setErr(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: duotone ? "grayscale(1) contrast(1.08) brightness(.8)" : "contrast(1.02) brightness(.86)" }} />}
      {duotone && <div style={{ position: "absolute", inset: 0, background: C.ember, mixBlendMode: "color", opacity: .28 }} />}
      {duotone && <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg,transparent 38%,${C.bg}dd)` }} />}
    </div>
  );
}
function Compass({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <circle cx="60" cy="60" r="56" fill="none" stroke={C.ember} strokeWidth="1.2" opacity="0.9" />
      <g className="spin" style={{ transformOrigin: "60px 60px" }}>
        {[...Array(24)].map((_, i) => {
          const a = (i * 15 * Math.PI) / 180, r1 = i % 6 === 0 ? 40 : 50;
          return <line key={i} x1={60 + Math.sin(a) * r1} y1={60 - Math.cos(a) * r1} x2={60 + Math.sin(a) * 54} y2={60 - Math.cos(a) * 54} stroke={C.ember} strokeWidth={i % 6 === 0 ? 1 : 0.4} opacity="0.5" />;
        })}
      </g>
      <polygon points="60,18 66,60 60,67 54,60" fill={C.ember} />
      <polygon points="60,102 66,60 60,53 54,60" fill={C.bone2} opacity="0.4" />
      <circle cx="60" cy="60" r="3.5" fill={C.bg} stroke={C.ember} strokeWidth="1.2" />
    </svg>
  );
}
function Btn({ children, onClick, kind = "ember", small, disabled }) {
  const base = { cursor: disabled ? "not-allowed" : "pointer", border: "none", borderRadius: 4, fontWeight: 600, letterSpacing: .3, fontSize: small ? 13.5 : 15, padding: small ? "10px 18px" : "15px 28px", opacity: disabled ? .35 : 1, transition: "background .25s,transform .12s,box-shadow .25s,color .25s", fontFamily: "'Space Grotesk',sans-serif" };
  const k = {
    ember: { background: C.ember, color: C.bg, boxShadow: `0 14px 40px -14px ${C.ember}` },
    bone: { background: C.bone, color: C.bg },
    ghost: { background: "transparent", color: C.bone, border: `1px solid ${C.line2}` },
  }[kind];
  return <button className="press arrow" disabled={disabled} onClick={onClick} style={{ ...base, ...k }}>{children}</button>;
}
function Eyebrow({ children }) {
  return <div className="mono" style={{ fontSize: 11.5, letterSpacing: 3, textTransform: "uppercase", color: C.ember, display: "flex", alignItems: "center", gap: 10 }}>
    <span style={{ width: 24, height: 1, background: C.ember, opacity: .7 }} />{children}
  </div>;
}
function Stars({ n }) {
  return <span style={{ color: C.ember, letterSpacing: 1 }}>{"★★★★★".slice(0, Math.round(n))}<span style={{ color: C.line2 }}>{"★★★★★".slice(Math.round(n))}</span></span>;
}

/* ============================ APP ================================ */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled((window.scrollY || document.documentElement.scrollTop) > 60);
    window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on);
  }, []);
  const startRef = useRef(null);
  const scrollToStart = () => startRef.current && startRef.current.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div style={{ fontFamily: "'Space Grotesk',system-ui,sans-serif", color: C.bone, background: C.bg, minHeight: "100%", overflowX: "hidden", position: "relative" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* film grain + vignette */}
      <div style={{ position: "fixed", inset: 0, zIndex: 60, pointerEvents: "none", backgroundImage: `url("${GRAIN}")`, opacity: .045, mixBlendMode: "overlay" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 59, pointerEvents: "none", boxShadow: "inset 0 0 240px 60px rgba(0,0,0,.75)" }} />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px clamp(18px,5vw,54px)", transition: "background .4s,box-shadow .4s", background: scrolled ? "rgba(12,12,13,.82)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: scrolled ? `1px solid ${C.line}` : "1px solid transparent" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{ width: 32, height: 32 }}><Compass size={32} /></div>
          <span className="disp" style={{ fontSize: 22, fontWeight: 600, color: C.bone, letterSpacing: .3 }}>Cardinal</span>
        </div>
        <div className="hidem" style={{ display: "flex", gap: 34, fontSize: 14, color: C.bone2, fontWeight: 500 }}>
          {["How it works", "Assessment", "Mentors", "For teams"].map((t) => <span key={t} className="navlink" onClick={scrollToStart}>{t}</span>)}
        </div>
        <Btn small kind={scrolled ? "ember" : "ghost"} onClick={scrollToStart}>Start free <span>→</span></Btn>
      </nav>

      {/* HERO */}
      <header style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px clamp(18px,5vw,54px) 70px" }}>
        <div className="kb" style={{ position: "absolute", inset: 0, zIndex: 0 }}><Photo src={IMG.hero} alt="" duotone style={{ position: "absolute", inset: 0 }} /></div>
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: `radial-gradient(120% 90% at 15% 40%, ${C.bg}cc 0%, ${C.bg}f2 55%, ${C.bg} 100%)` }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div style={{ maxWidth: 820 }}>
            <div className="cin" style={{ animationDelay: ".05s", marginBottom: 26 }}><Eyebrow>For working professionals · worldwide</Eyebrow></div>
            <h1 className="disp" style={{ fontSize: "clamp(46px,7.2vw,96px)", lineHeight: .98, fontWeight: 500, letterSpacing: -1.6 }}>
              <span className="cin" style={{ display: "block", animationDelay: ".14s" }}>Escape the</span>
              <span className="cin disp" style={{ display: "block", fontStyle: "italic", color: C.ember, fontWeight: 400, animationDelay: ".28s" }}>“where do I even start”</span>
              <span className="cin" style={{ display: "block", animationDelay: ".42s" }}>of learning English.</span>
            </h1>
            <p className="cin" style={{ animationDelay: ".58s", fontSize: "clamp(16px,1.7vw,19px)", lineHeight: 1.6, color: C.bone2, marginTop: 30, maxWidth: 560 }}>
              Cardinal pinpoints your level in five minutes, draws a plan built around your career, then connects you with the right mentors and schools — anywhere in the world.
            </p>
            <div className="cin" style={{ animationDelay: ".72s", marginTop: 36, background: C.panel, border: `1px solid ${C.line}`, borderRadius: 8, padding: 10, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", maxWidth: 640, boxShadow: "0 40px 80px -40px rgba(0,0,0,.9)" }}>
              <StartBar onStart={scrollToStart} />
            </div>
            <div className="cin" style={{ animationDelay: ".86s", display: "flex", gap: 26, marginTop: 26, flexWrap: "wrap", color: C.mut, fontSize: 13 }}>
              <span style={{ color: C.ember }}>✦</span><span>Free diagnosis</span><span style={{ color: C.ember }}>✦</span><span>No ads, no bias</span><span style={{ color: C.ember }}>✦</span><span>190+ countries</span>
            </div>
          </div>
        </div>
        <div className="float" style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", zIndex: 2, color: C.mut, textAlign: "center" }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: 2 }}>SCROLL</div><div style={{ fontSize: 18, marginTop: 2, color: C.ember }}>↓</div>
        </div>
      </header>

      {/* MARQUEE */}
      <div style={{ background: C.bg2, color: C.bone2, padding: "16px 0", overflow: "hidden", borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
        <div className="marquee mono" style={{ fontSize: 14, letterSpacing: 1 }}>
          {[...Array(2)].map((_, r) => (
            <React.Fragment key={r}>
              {["IELTS", "✦", "TOEIC", "✦", "TOEFL", "✦", "CAMBRIDGE", "✦", "DUOLINGO ENGLISH TEST", "✦", "PTE", "✦", "BUSINESS ENGLISH", "✦"].map((t, i) => <span key={r + "-" + i} style={{ color: t === "✦" ? C.ember : C.bone2, opacity: t === "✦" ? .8 : 1 }}>{t}</span>)}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* STATS */}
      <Stats />

      {/* HOW IT WORKS */}
      <section style={{ padding: "clamp(60px,9vw,120px) clamp(18px,5vw,54px)", background: C.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal><Eyebrow>How Cardinal works</Eyebrow>
            <h2 className="disp" style={{ fontSize: "clamp(30px,4.6vw,56px)", fontWeight: 500, letterSpacing: -1, color: C.bone, marginTop: 16, maxWidth: 640, lineHeight: 1.06 }}>From <span style={{ fontStyle: "italic", color: C.ember }}>“no idea where to begin”</span> to a clear, guided path.</h2>
          </Reveal>
          <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 54 }}>
            {[
              { n: "01", img: IMG.step1, t: "Tell us your situation", d: "Your industry, goal, budget and timeline — in under a minute." },
              { n: "02", img: IMG.step2, t: "Take a 5-minute test", d: "We score five skills and place you on the CEFR scale (A2–C1)." },
              { n: "03", img: IMG.step3, t: "Get roadmap & matches", d: "A phased plan, the right exam to target, and vetted mentors that fit." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 130}>
                <div className="lift" style={{ background: C.panel, borderRadius: 10, overflow: "hidden", border: `1px solid ${C.line}` }}>
                  <div className="zoom" style={{ height: 220 }}><Photo src={s.img} duotone style={{ height: "100%" }} /></div>
                  <div style={{ padding: "24px 24px 28px" }}>
                    <div className="mono" style={{ color: C.ember, fontSize: 13, marginBottom: 10 }}>{s.n} /</div>
                    <h3 className="disp" style={{ fontSize: 23, fontWeight: 500, color: C.bone, marginBottom: 8 }}>{s.t}</h3>
                    <p style={{ color: C.mut, fontSize: 14.5, lineHeight: 1.6 }}>{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ASSESSMENT */}
      <section ref={startRef} id="start" style={{ padding: "clamp(60px,9vw,110px) clamp(18px,5vw,54px)", background: C.bg2, borderTop: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 42 }}>
            <div style={{ display: "flex", justifyContent: "center" }}><Eyebrow>Try it now — live</Eyebrow></div>
            <h2 className="disp" style={{ fontSize: "clamp(32px,4.8vw,56px)", fontWeight: 500, color: C.bone, letterSpacing: -1, marginTop: 16 }}>Chart your course</h2>
          </Reveal>
          <Assessment />
        </div>
      </section>

      {/* MENTORS */}
      <section style={{ padding: "clamp(60px,9vw,120px) clamp(18px,5vw,54px)", background: C.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <div><Eyebrow>The marketplace</Eyebrow>
              <h2 className="disp" style={{ fontSize: "clamp(30px,4.6vw,56px)", fontWeight: 500, letterSpacing: -1, color: C.bone, marginTop: 16, maxWidth: 560, lineHeight: 1.06 }}>Matched to you — <span style={{ fontStyle: "italic", color: C.ember }}>not sold</span> to you.</h2>
            </div>
            <p style={{ color: C.mut, maxWidth: 320, fontSize: 15, lineHeight: 1.6 }}>Every match is ranked by fit and reputation. Providers send a transparent proposal; you choose. No pay-to-rank.</p>
          </Reveal>
          <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 52 }}>
            {MENTORS.map((m, i) => (
              <Reveal key={m.name} delay={i * 120}>
                <div className="lift" style={{ background: C.panel, borderRadius: 10, overflow: "hidden", border: `1px solid ${C.line}` }}>
                  <div className="zoom" style={{ height: 280, position: "relative" }}>
                    <Photo src={m.img} alt={m.name} duotone style={{ height: "100%" }} />
                    <span className="mono" style={{ position: "absolute", top: 14, left: 14, background: C.ember, color: C.bg, fontSize: 10.5, padding: "5px 11px", borderRadius: 3, fontWeight: 700, letterSpacing: .5 }}>{m.tag}</span>
                    <span style={{ position: "absolute", bottom: 14, right: 14, background: "rgba(12,12,13,.8)", color: C.bone, fontSize: 14, fontWeight: 600, padding: "6px 13px", borderRadius: 3, border: `1px solid ${C.line}`, backdropFilter: "blur(4px)" }}>{m.price}</span>
                  </div>
                  <div style={{ padding: "20px 22px 24px" }}>
                    <h3 className="disp" style={{ fontSize: 22, fontWeight: 500, color: C.bone }}>{m.name}</h3>
                    <div style={{ color: C.mut, fontSize: 13, margin: "4px 0 12px" }}>{m.role}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13.5 }}>
                      <span><Stars n={m.rating} /> <b>{m.rating}</b></span>
                      <span style={{ color: C.mut }}>{m.students.toLocaleString()} learners</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", padding: "clamp(80px,12vw,150px) clamp(18px,5vw,54px)", textAlign: "center", overflow: "hidden" }}>
        <Photo src={IMG.world} duotone style={{ position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(100% 100% at 50% 50%, ${C.bg}cc, ${C.bg} 80%)` }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: 780, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 26 }}><div className="pulse" style={{ width: 64 }}><Compass size={64} /></div></div>
            <h2 className="disp" style={{ fontSize: "clamp(34px,5.6vw,68px)", fontWeight: 500, letterSpacing: -1.4, lineHeight: 1.02, color: C.bone }}>Your journey starts with <span style={{ fontStyle: "italic", color: C.ember }}>one bearing.</span></h2>
            <p style={{ color: C.bone2, fontSize: 18, marginTop: 22, lineHeight: 1.55 }}>Five minutes to a clear direction. No cost, no commitment.</p>
            <div style={{ marginTop: 36, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Btn onClick={scrollToStart}>Start free assessment <span>→</span></Btn>
              <Btn kind="ghost" onClick={scrollToStart}>For companies</Btn>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: C.bg, color: C.mut, padding: "50px clamp(18px,5vw,54px)", borderTop: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{ width: 28 }}><Compass size={28} /></div>
            <div><span className="disp" style={{ fontSize: 20, color: C.bone, fontWeight: 600 }}>Cardinal</span>
              <span className="mono" style={{ fontSize: 11, marginLeft: 10, color: C.ember }}>English, charted.</span></div>
          </div>
          <div style={{ display: "flex", gap: 26, fontSize: 13.5, flexWrap: "wrap" }}>
            {["How it works", "Mentors", "For teams", "About", "Contact"].map((t) => <span key={t} className="navlink" style={{ color: C.bone2 }}>{t}</span>)}
          </div>
          <div className="mono" style={{ fontSize: 11.5 }}>Prototype · demo</div>
        </div>
      </footer>
    </div>
  );
}

/* --------------------------- start bar --------------------------- */
function StartBar({ onStart }) {
  const [goal, setGoal] = useState("Business English");
  const [why, setWhy] = useState("my career");
  const fld = { fontFamily: "'Space Grotesk',sans-serif", border: "none", fontSize: 14.5, fontWeight: 600, color: C.ember, padding: "10px 8px", cursor: "pointer", outline: "none" };
  return (
    <>
      <span style={{ color: C.mut, fontSize: 14, paddingLeft: 8 }}>I want</span>
      <select className="field" style={fld} value={goal} onChange={(e) => setGoal(e.target.value)}>{["Business English", "IELTS", "TOEIC", "Interview English"].map((o) => <option key={o}>{o}</option>)}</select>
      <span style={{ color: C.mut, fontSize: 14 }}>for</span>
      <select className="field" style={fld} value={why} onChange={(e) => setWhy(e.target.value)}>{["my career", "study abroad", "a new job", "confidence"].map((o) => <option key={o}>{o}</option>)}</select>
      <div style={{ marginLeft: "auto" }}><Btn small onClick={onStart}>Start <span>→</span></Btn></div>
    </>
  );
}

/* ------------------------ assessment ----------------------------- */
function Assessment() {
  const [step, setStep] = useState("intake");
  const [intake, setIntake] = useState({ industry: "", goal: "", timeline: "", budget: "", mode: "" });
  const [answers, setAnswers] = useState({});
  const [qi, setQi] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [word, setWord] = useState("");

  const score = useMemo(() => { let g = 0, t = 0; QUESTIONS.forEach((q, i) => { t += q.w; if (answers[i] === q.a) g += q.w; }); return Math.round((g / t) * 100); }, [answers]);
  const cefr = cefrFrom(score);
  const skills = useMemo(() => { const m = {}; QUESTIONS.forEach((q, i) => { m[q.skill] = m[q.skill] || { g: 0, t: 0 }; m[q.skill].t += q.w; if (answers[i] === q.a) m[q.skill].g += q.w; }); return Object.entries(m).map(([k, v]) => ({ skill: k, pct: Math.round((v.g / v.t) * 100) })); }, [answers]);
  const DICT = { leverage: "to use something you already have to gain a bigger advantage.", stakeholder: "a person or group with an interest in a project's outcome.", deadline: "the latest time by which something must be finished.", scope: "the boundaries of what a project will and won't cover." };

  const stages = ["Situation", "Test", "Diagnosis", "Match", "Track"];
  const idx = { intake: 0, test: 1, result: 2, match: 3, track: 4 }[step];
  const shell = { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, boxShadow: "0 40px 90px -50px rgba(0,0,0,.9)", overflow: "hidden" };
  const pad = { padding: "clamp(22px,3.5vw,40px)" };

  return (
    <div style={shell}>
      <div style={{ display: "flex", padding: "16px clamp(20px,3.5vw,40px)", background: C.panel2, borderBottom: `1px solid ${C.line}`, flexWrap: "wrap", alignItems: "center" }}>
        {stages.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 22, height: 22, borderRadius: 22, display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, background: i < idx ? C.ember : i === idx ? C.bone : "transparent", color: i <= idx ? C.bg : C.mut, border: `1px solid ${i <= idx ? (i === idx ? C.bone : C.ember) : C.line2}` }}>{i < idx ? "✓" : i + 1}</span>
              <span className="hidem" style={{ fontSize: 13, fontWeight: i === idx ? 600 : 400, color: i <= idx ? C.bone : C.mut }}>{s}</span>
            </div>
            {i < stages.length - 1 && <span style={{ flex: 1, minWidth: 14, height: 1, background: i < idx ? C.ember : C.line, margin: "0 10px" }} />}
          </React.Fragment>
        ))}
      </div>

      <div key={step} className="stepin" style={pad}>
        {step === "intake" && (
          <div>
            <h3 className="disp" style={{ fontSize: 27, fontWeight: 500, color: C.bone, marginBottom: 4 }}>Your situation</h3>
            <p style={{ color: C.mut, marginBottom: 22, fontSize: 14.5 }}>The more specific you are, the sharper your roadmap and matches.</p>
            <Field label="Which industry are you in?"><Grid>{INDUSTRIES.map((x) => <Chip key={x} label={x} active={intake.industry === x} onClick={() => setIntake({ ...intake, industry: x })} />)}</Grid></Field>
            <Field label="Your main goal?"><Grid>{GOALS.map((g) => <Chip key={g.id} label={g.label} note={g.note} active={intake.goal === g.id} onClick={() => setIntake({ ...intake, goal: g.id })} />)}</Grid></Field>
            <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
              <Field label="Timeline"><Col>{TIMELINES.map((x) => <Chip key={x} label={x} active={intake.timeline === x} onClick={() => setIntake({ ...intake, timeline: x })} />)}</Col></Field>
              <Field label="Budget"><Col>{BUDGETS.map((x) => <Chip key={x} label={x} active={intake.budget === x} onClick={() => setIntake({ ...intake, budget: x })} />)}</Col></Field>
              <Field label="Format"><Col>{MODES.map((x) => <Chip key={x} label={x} active={intake.mode === x} onClick={() => setIntake({ ...intake, mode: x })} />)}</Col></Field>
            </div>
            <Nav right={<Btn onClick={() => setStep("test")} disabled={!intake.industry || !intake.goal || !intake.timeline || !intake.budget || !intake.mode}>Take the test <span>→</span></Btn>} />
          </div>
        )}

        {step === "test" && (
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <h3 className="disp" style={{ fontSize: 25, fontWeight: 500, color: C.bone }}>Quick placement</h3>
              <span className="mono" style={{ color: C.ember, fontSize: 13 }}>{qi + 1} / {QUESTIONS.length}</span>
            </div>
            <div style={{ height: 3, background: C.line, borderRadius: 4, margin: "10px 0 24px" }}><div style={{ height: 3, borderRadius: 4, background: C.ember, width: `${((qi + 1) / QUESTIONS.length) * 100}%`, transition: "width .4s cubic-bezier(.2,.7,.2,1)" }} /></div>
            <div key={qi} className="stepin">
              <div className="mono" style={{ fontSize: 11, letterSpacing: 1.5, color: C.ember, marginBottom: 10, textTransform: "uppercase" }}>{QUESTIONS[qi].skill}</div>
              <div className="disp" style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.35, marginBottom: 20, color: C.bone }}>{QUESTIONS[qi].q}</div>
              <div style={{ display: "grid", gap: 10 }}>
                {QUESTIONS[qi].opts.map((o, i) => {
                  const sel = answers[qi] === i;
                  return <button key={i} className="press" onClick={() => setAnswers({ ...answers, [qi]: i })} style={{ textAlign: "left", cursor: "pointer", padding: "14px 18px", borderRadius: 6, fontSize: 15, fontFamily: "'Space Grotesk',sans-serif", border: `1px solid ${sel ? C.ember : C.line}`, background: sel ? C.ember : C.bg2, color: sel ? C.bg : C.bone, transition: "all .18s", fontWeight: sel ? 600 : 400 }}>{o}</button>;
                })}
              </div>
            </div>
            <Nav left={<Btn kind="ghost" small onClick={() => qi === 0 ? setStep("intake") : setQi(qi - 1)}>← Back</Btn>}
              right={qi < QUESTIONS.length - 1
                ? <Btn small disabled={answers[qi] === undefined} onClick={() => setQi(qi + 1)}>Next <span>→</span></Btn>
                : <Btn small disabled={answers[qi] === undefined} onClick={() => setStep("result")}>See diagnosis <span>→</span></Btn>} />
          </div>
        )}

        {step === "result" && (
          <div>
            <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 20 }}>
              <div style={{ background: `linear-gradient(150deg, ${C.emberDim}, ${C.bg2})`, border: `1px solid ${C.line2}`, color: C.bone, borderRadius: 10, padding: 28, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: 2, color: C.emberSoft }}>ESTIMATED LEVEL</div>
                <div className="disp" style={{ fontSize: 74, fontWeight: 500, lineHeight: 1, margin: "6px 0" }}>{cefr.level}</div>
                <div style={{ fontWeight: 600, fontSize: 16 }}>{cefr.band}</div>
                <div style={{ fontSize: 13.5, color: C.bone2, marginTop: 8, lineHeight: 1.5 }}>{cefr.desc}</div>
                <div style={{ borderTop: `1px solid ${C.line2}`, marginTop: 18, paddingTop: 14 }}>
                  <div className="mono" style={{ fontSize: 11, color: C.emberSoft, letterSpacing: 1 }}>TARGET EXAM</div>
                  <div style={{ fontSize: 14.5, marginTop: 4 }}>{cefr.exam}</div>
                </div>
              </div>
              <div style={{ background: C.bg2, borderRadius: 10, padding: 26, border: `1px solid ${C.line}` }}>
                <div className="disp" style={{ fontSize: 20, fontWeight: 500, color: C.bone, marginBottom: 16 }}>Your skill map</div>
                <div style={{ display: "grid", gap: 13 }}>
                  {skills.map((s) => (
                    <div key={s.skill}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}><span>{s.skill}</span><span className="mono" style={{ color: s.pct >= 60 ? C.bone2 : C.ember }}>{s.pct}%</span></div>
                      <div style={{ height: 7, background: C.line, borderRadius: 8 }}><div style={{ height: 7, borderRadius: 8, width: `${s.pct}%`, background: s.pct >= 60 ? C.bone2 : C.ember, transition: "width .8s cubic-bezier(.2,.7,.2,1)" }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 28 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 16 }}>
                <h3 className="disp" style={{ fontSize: 24, fontWeight: 500, color: C.bone }}>Your {intake.timeline || "6-month"} roadmap</h3>
                <span className="mono" style={{ fontSize: 12, color: C.mut }}>{cefr.level} → target</span>
              </div>
              <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                {[
                  { deg: "N", t: "Foundations", d: "Core grammar repair + 300 role-specific work words.", wk: "Weeks 1–6" },
                  { deg: "E", t: "Application", d: "Email, meetings, presentations — real-scenario speaking & listening.", wk: "Weeks 7–16" },
                  { deg: "S", t: "Breakthrough", d: "Targeted exam drills + mock tests. Ready to sit & interview.", wk: "Weeks 17–24" },
                ].map((w) => (
                  <div key={w.deg} className="lift" style={{ background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span className="mono" style={{ width: 26, height: 26, borderRadius: 26, display: "grid", placeItems: "center", background: C.ember, color: C.bg, fontSize: 12, fontWeight: 700 }}>{w.deg}</span>
                      <span className="disp" style={{ fontWeight: 500, fontSize: 18, color: C.bone }}>{w.t}</span>
                    </div>
                    <div style={{ fontSize: 13, color: C.mut, lineHeight: 1.55, marginBottom: 10 }}>{w.d}</div>
                    <div className="mono" style={{ fontSize: 11, color: C.emberSoft }}>{w.wk}</div>
                  </div>
                ))}
              </div>
            </div>
            <Nav left={<Btn kind="ghost" small onClick={() => { setStep("test"); setQi(0); }}>← Retake</Btn>} right={<Btn onClick={() => setStep("match")}>Meet your matches <span>→</span></Btn>} />
          </div>
        )}

        {step === "match" && (
          <div>
            <h3 className="disp" style={{ fontSize: 27, fontWeight: 500, color: C.bone, marginBottom: 4 }}>Three curated matches</h3>
            <p style={{ color: C.mut, marginBottom: 20, fontSize: 14.5 }}>Your profile went to providers that fit. They return a <b style={{ color: C.bone }}>transparent proposal</b> — plan and price. You choose. No bidding wars.</p>
            <div style={{ display: "grid", gap: 16 }}>
              {CENTERS.map((c) => (
                <div key={c.name} className="lift mcard" style={{ background: C.bg2, border: `${chosen === c.name ? 1.5 : 1}px solid ${chosen === c.name ? C.ember : C.line}`, borderRadius: 10, overflow: "hidden", display: "grid", gridTemplateColumns: "190px 1fr" }}>
                  <div className="zoom" style={{ position: "relative", minHeight: 170 }}>
                    <Photo src={c.img} alt={c.name} duotone style={{ position: "absolute", inset: 0 }} />
                    <span className="mono" style={{ position: "absolute", top: 12, left: 12, background: C.ember, color: C.bg, fontSize: 10, padding: "4px 10px", borderRadius: 3, fontWeight: 700, letterSpacing: .5 }}>{c.tag}</span>
                  </div>
                  <div style={{ padding: "20px 22px", display: "flex", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <div className="disp" style={{ fontSize: 21, fontWeight: 500, color: C.bone }}>{c.name}</div>
                      <div style={{ fontSize: 12.5, color: C.mut, margin: "3px 0 8px" }}>{c.type} · {c.mode} · <Stars n={c.rating} /> {c.rating} ({c.reviews})</div>
                      <div style={{ fontSize: 13.5, lineHeight: 1.55, marginBottom: 6, color: C.bone2 }}>{c.plan}</div>
                      <div style={{ fontSize: 12.5, color: C.emberSoft }}>◈ {c.why}</div>
                    </div>
                    <div style={{ textAlign: "right", minWidth: 120 }}>
                      <div className="mono" style={{ fontSize: 10.5, color: C.mut }}>FIT</div>
                      <div className="disp" style={{ fontSize: 36, fontWeight: 500, color: C.ember, lineHeight: 1 }}>{c.fit}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: C.bone, margin: "8px 0 10px" }}>{c.tuition}</div>
                      <Btn small kind={chosen === c.name ? "ember" : "bone"} onClick={() => setChosen(c.name)}>{chosen === c.name ? "✓ Chosen" : "Choose"}</Btn>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Nav left={<Btn kind="ghost" small onClick={() => setStep("result")}>← Roadmap</Btn>} right={<Btn disabled={!chosen} onClick={() => setStep("track")}>Open dashboard <span>→</span></Btn>} />
          </div>
        )}

        {step === "track" && (
          <div>
            <h3 className="disp" style={{ fontSize: 27, fontWeight: 500, color: C.bone, marginBottom: 4 }}>Your dashboard</h3>
            <p style={{ color: C.mut, marginBottom: 20, fontSize: 14.5 }}>You're learning with <b style={{ color: C.bone }}>{chosen}</b>. Track your progress toward target here.</p>
            <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {[["Current level", cefr.level], ["Target", "B2 · IELTS 6.5"], ["Next waypoint", "Application (E)"]].map(([a, b], i) => (
                <div key={a} style={{ background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 18 }}>
                  <div className="mono" style={{ fontSize: 10.5, color: C.mut, letterSpacing: 1 }}>{a.toUpperCase()}</div>
                  <div className="disp" style={{ fontSize: 22, fontWeight: 500, color: i === 2 ? C.ember : C.bone, marginTop: 6 }}>{b}</div>
                </div>
              ))}
            </div>
            <div className="grid2" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16, marginTop: 16 }}>
              <div style={{ background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 22 }}>
                <div className="disp" style={{ fontWeight: 500, fontSize: 18, color: C.bone, marginBottom: 16 }}>Progress to target</div>
                <div style={{ display: "grid", gap: 14 }}>
                  {[["Foundations", 100], ["Application", 45], ["Breakthrough", 0]].map(([t, p]) => (
                    <div key={t}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}><span>{t}</span><span className="mono" style={{ color: p === 100 ? C.bone2 : C.mut }}>{p}%</span></div>
                      <div style={{ height: 8, background: C.line, borderRadius: 9 }}><div style={{ height: 8, borderRadius: 9, width: `${p}%`, background: p === 100 ? C.bone2 : C.ember, transition: "width 1s" }} /></div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 18, padding: 14, borderRadius: 6, background: C.panel2, border: `1px solid ${C.line}` }}>
                  <div className="mono" style={{ fontSize: 11, color: C.emberSoft, marginBottom: 4 }}>RECOMMENDED EXAM</div>
                  <div style={{ fontSize: 14, color: C.bone2 }}>Book <b style={{ color: C.bone }}>TOEIC</b> around week 10 to benchmark mid-roadmap, before moving to IELTS prep.</div>
                </div>
              </div>
              <div style={{ background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 22 }}>
                <div className="disp" style={{ fontWeight: 500, fontSize: 18, color: C.bone, marginBottom: 10 }}>Context dictionary</div>
                <input value={word} onChange={(e) => setWord(e.target.value)} placeholder="Look up: leverage, stakeholder…" style={{ width: "100%", padding: "11px 14px", borderRadius: 6, border: `1px solid ${C.line2}`, fontSize: 14, fontFamily: "'Space Grotesk',sans-serif", background: C.panel, color: C.bone, outline: "none" }} />
                <div style={{ marginTop: 12, minHeight: 56 }}>
                  {word && (DICT[word.toLowerCase().trim()]
                    ? <div style={{ fontSize: 13.5, lineHeight: 1.55, padding: 12, background: C.panel, borderRadius: 6, border: `1px solid ${C.line}` }}><b style={{ color: C.ember }}>{word.toLowerCase().trim()}</b> — {DICT[word.toLowerCase().trim()]}</div>
                    : <div style={{ fontSize: 12.5, color: C.mut, padding: 12 }}>Try: leverage · stakeholder · deadline · scope</div>)}
                </div>
                <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 10, paddingTop: 12 }}>
                  <div className="disp" style={{ fontWeight: 500, fontSize: 16, color: C.bone, marginBottom: 6 }}>Rate your class</div>
                  <div style={{ fontSize: 22 }}><Stars n={5} /></div>
                  <div style={{ fontSize: 11.5, color: C.mut, marginTop: 4 }}>Your review helps the next learner choose well.</div>
                </div>
              </div>
            </div>
            <Nav left={<Btn kind="ghost" small onClick={() => setStep("match")}>← Matches</Btn>} right={<Btn onClick={() => { setStep("intake"); setAnswers({}); setQi(0); setChosen(null); setIntake({ industry: "", goal: "", timeline: "", budget: "", mode: "" }); }}>Run demo again ↺</Btn>} />
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------- stats ------------------------------- */
function Stats() {
  const [ref, seen] = useInView(0.4);
  const data = [
    { v: 3, suf: "M+", l: "Learners guided worldwide" },
    { v: 190, suf: "+", l: "Countries served" },
    { v: 12, suf: "", l: "Exams mapped to your level" },
    { v: 4.9, suf: "★", l: "Average mentor rating", dec: 1 },
  ];
  return (
    <section ref={ref} style={{ background: C.bg, padding: "clamp(46px,6vw,78px) clamp(18px,5vw,54px)", borderBottom: `1px solid ${C.line}` }}>
      <div className="grid4" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 30 }}>
        {data.map((d, i) => <Stat key={i} {...d} on={seen} />)}
      </div>
    </section>
  );
}
function Stat({ v, suf, l, dec = 0, on }) {
  const n = useCountUp(v, on);
  return (
    <div style={{ textAlign: "center" }}>
      <div className="disp" style={{ fontSize: "clamp(40px,5vw,62px)", fontWeight: 500, color: C.bone, letterSpacing: -1 }}>{n.toFixed(dec)}<span style={{ color: C.ember }}>{suf}</span></div>
      <div style={{ color: C.mut, fontSize: 13, marginTop: 4, maxWidth: 160, marginInline: "auto", lineHeight: 1.4 }}>{l}</div>
    </div>
  );
}

/* --------------------------- form bits --------------------------- */
function Field({ label, children }) {
  return <div style={{ marginBottom: 22 }}><div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10, color: C.bone }}>{label}</div>{children}</div>;
}
function Grid({ children }) { return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 10 }}>{children}</div>; }
function Col({ children }) { return <div style={{ display: "grid", gap: 10 }}>{children}</div>; }
function Chip({ label, note, active, onClick }) {
  return (
    <button className="press" onClick={onClick} style={{ textAlign: "left", cursor: "pointer", borderRadius: 7, padding: "12px 15px", border: `1px solid ${active ? C.ember : C.line}`, background: active ? "rgba(228,129,60,0.1)" : C.panel, transition: "all .18s", display: "flex", flexDirection: "column", gap: 2, fontFamily: "'Space Grotesk',sans-serif", boxShadow: active ? `0 0 0 3px rgba(228,129,60,0.12)` : "none" }}>
      <span style={{ fontWeight: 600, fontSize: 14, color: active ? C.ember : C.bone }}>{label}</span>
      {note && <span style={{ fontSize: 11.5, color: C.mut }}>{note}</span>}
    </button>
  );
}
function Nav({ left, right }) {
  return <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 28, gap: 12 }}><div>{left}</div><div>{right}</div></div>;
}
