import { useState, useEffect, useRef } from "react";

const COLORS = {
  navy: "#0F2942",
  navyLight: "#1A3D5C",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  cream: "#F7F6F3",
  white: "#FFFFFF",
  slate: "#6B7FA3",
  slateLight: "#EEF1F7",
  success: "#2D7A4F",
  text: "#1A1A2E",
  textLight: "#5A6478",
};

const styles = {
  app: {
    fontFamily: "'Inter', sans-serif",
    background: COLORS.cream,
    minHeight: "100vh",
    color: COLORS.text,
  },
  // NAV
  nav: {
    background: COLORS.navy,
    padding: "0 clamp(16px, 4vw, 32px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(15,41,66,0.18)",
    flexWrap: "nowrap",
    gap: 8,
  },
  navLogo: {
    fontFamily: "'Playfair Display', serif",
    color: COLORS.gold,
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: 1,
    cursor: "pointer",
  },
  navLinks: {
    display: "flex",
    gap: 6,
    alignItems: "center",
    flexShrink: 0,
  },
  navBtn: (active) => ({
    background: active ? COLORS.gold : "transparent",
    color: active ? COLORS.navy : COLORS.white,
    border: "none",
    borderRadius: 8,
    padding: "7px 16px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .18s",
    letterSpacing: 0.3,
  }),
  // HERO
  hero: {
    background: `linear-gradient(135deg, ${COLORS.navy} 60%, ${COLORS.navyLight} 100%)`,
    padding: "clamp(40px, 8vw, 72px) clamp(16px, 5vw, 32px) clamp(48px, 8vw, 80px)",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  },
  heroEyebrow: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 20,
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    color: COLORS.white,
    fontSize: "clamp(32px, 5vw, 54px)",
    fontWeight: 700,
    lineHeight: 1.15,
    marginBottom: 20,
    maxWidth: 700,
    margin: "0 auto 20px",
  },
  heroSub: {
    color: COLORS.slate,
    fontSize: 17,
    maxWidth: 520,
    margin: "0 auto 40px",
    lineHeight: 1.6,
  },
  heroCtas: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
    padding: "0 16px",
  },
  btnPrimary: {
    background: COLORS.gold,
    color: COLORS.navy,
    border: "none",
    borderRadius: 10,
    padding: "14px 32px",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all .18s",
    letterSpacing: 0.3,
  },
  btnSecondary: {
    background: "transparent",
    color: COLORS.white,
    border: `2px solid rgba(255,255,255,0.3)`,
    borderRadius: 10,
    padding: "14px 32px",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .18s",
  },
  // STATS
  statsBar: {
    background: COLORS.white,
    borderBottom: `3px solid ${COLORS.gold}`,
    padding: "clamp(16px, 4vw, 24px) clamp(16px, 4vw, 32px)",
    display: "flex",
    justifyContent: "center",
    gap: "clamp(16px, 5vw, 80px)",
    flexWrap: "wrap",
  },
  stat: {
    textAlign: "center",
  },
  statNum: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(22px, 5vw, 32px)",
    fontWeight: 700,
    color: COLORS.navy,
    lineHeight: 1,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
    letterSpacing: 0.5,
    fontWeight: 500,
  },
  // SECTION
  section: {
    padding: "clamp(32px, 6vw, 56px) clamp(16px, 4vw, 32px)",
    maxWidth: 1100,
    margin: "0 auto",
  },
  sectionTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(24px, 3vw, 36px)",
    fontWeight: 700,
    color: COLORS.navy,
    marginBottom: 8,
  },
  sectionSub: {
    color: COLORS.textLight,
    fontSize: 15,
    marginBottom: 40,
    lineHeight: 1.5,
  },
  // MATCH SECTION
  matchSection: {
    background: COLORS.navy,
    padding: "clamp(32px, 6vw, 56px) clamp(16px, 4vw, 32px)",
  },
  matchInner: {
    maxWidth: 1100,
    margin: "0 auto",
  },
  matchTitleW: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(24px, 3vw, 36px)",
    color: COLORS.white,
    marginBottom: 8,
  },
  matchSubW: {
    color: COLORS.slate,
    fontSize: 15,
    marginBottom: 40,
  },
  matchGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
    gap: 16,
    marginBottom: 32,
  },
  execCard: (selected) => ({
    background: selected ? `linear-gradient(135deg, ${COLORS.gold}18, ${COLORS.gold}08)` : "rgba(255,255,255,0.05)",
    border: selected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
    borderRadius: 16,
    padding: 24,
    cursor: "pointer",
    transition: "all .22s",
    position: "relative",
  }),
  execName: {
    color: COLORS.white,
    fontWeight: 700,
    fontSize: 17,
    marginBottom: 4,
  },
  execRole: {
    color: COLORS.gold,
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 12,
  },
  execBio: {
    color: COLORS.slate,
    fontSize: 13,
    lineHeight: 1.5,
    marginBottom: 16,
  },
  tag: (gold) => ({
    display: "inline-block",
    background: gold ? `${COLORS.gold}22` : "rgba(255,255,255,0.08)",
    color: gold ? COLORS.gold : COLORS.slate,
    border: gold ? `1px solid ${COLORS.gold}44` : "1px solid rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: "3px 10px",
    fontSize: 11,
    fontWeight: 600,
    marginRight: 6,
    marginBottom: 6,
    letterSpacing: 0.3,
  }),
  matchScore: {
    position: "absolute",
    top: 16,
    right: 16,
    background: COLORS.gold,
    color: COLORS.navy,
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 12,
    fontWeight: 800,
  },
  matchBtn: {
    display: "block",
    margin: "0 auto",
    background: COLORS.gold,
    color: COLORS.navy,
    border: "none",
    borderRadius: 12,
    padding: "16px 48px",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: 0.5,
  },
  // ONBOARDING
  onboardWrap: {
    maxWidth: 560,
    margin: "0 auto",
    padding: "clamp(24px, 5vw, 48px) clamp(16px, 4vw, 24px)",
  },
  stepBar: {
    display: "flex",
    gap: 8,
    marginBottom: 40,
  },
  step: (active, done) => ({
    flex: 1,
    height: 4,
    borderRadius: 4,
    background: done ? COLORS.gold : active ? COLORS.navyLight : COLORS.slateLight,
    transition: "background .3s",
  }),
  card: {
    background: COLORS.white,
    borderRadius: 20,
    padding: "clamp(24px, 5vw, 36px) clamp(16px, 4vw, 32px)",
    boxShadow: "0 4px 32px rgba(15,41,66,0.08)",
  },
  cardTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 26,
    fontWeight: 700,
    color: COLORS.navy,
    marginBottom: 6,
  },
  cardSub: {
    color: COLORS.textLight,
    fontSize: 14,
    marginBottom: 28,
    lineHeight: 1.5,
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: COLORS.navy,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: `1.5px solid ${COLORS.slateLight}`,
    borderRadius: 10,
    fontSize: 14,
    color: COLORS.text,
    background: COLORS.cream,
    outline: "none",
    marginBottom: 18,
    boxSizing: "border-box",
    fontFamily: "'Inter', sans-serif",
    transition: "border .15s",
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    border: `1.5px solid ${COLORS.slateLight}`,
    borderRadius: 10,
    fontSize: 14,
    color: COLORS.text,
    background: COLORS.cream,
    outline: "none",
    marginBottom: 18,
    boxSizing: "border-box",
    fontFamily: "'Inter', sans-serif",
    appearance: "none",
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
    width: "100%",
  },
  chip: (sel) => ({
    padding: "8px 16px",
    borderRadius: 24,
    border: `1.5px solid ${sel ? COLORS.gold : COLORS.slateLight}`,
    background: sel ? `${COLORS.gold}18` : COLORS.white,
    color: sel ? COLORS.navy : COLORS.textLight,
    fontSize: 13,
    fontWeight: sel ? 700 : 400,
    cursor: "pointer",
    transition: "all .15s",
  }),
  profileCard: (type) => ({
    flex: 1,
    border: `2px solid ${type === "pyme" ? COLORS.navy : COLORS.gold}`,
    borderRadius: 16,
    padding: 28,
    cursor: "pointer",
    background: COLORS.white,
    textAlign: "center",
    transition: "all .2s",
  }),
  profileIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  profileTitle: {
    fontWeight: 700,
    fontSize: 16,
    color: COLORS.navy,
    marginBottom: 6,
  },
  profileDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 1.5,
  },
  successWrap: {
    textAlign: "center",
    padding: "24px 0",
  },
  successIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  // CÓMO FUNCIONA
  howGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
    gap: 16,
  },
  howCard: {
    background: COLORS.white,
    borderRadius: 16,
    padding: 28,
    boxShadow: "0 2px 16px rgba(15,41,66,0.06)",
    borderTop: `4px solid ${COLORS.gold}`,
  },
  howNum: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 40,
    fontWeight: 700,
    color: `${COLORS.gold}44`,
    lineHeight: 1,
    marginBottom: 12,
  },
  howTitle: {
    fontWeight: 700,
    fontSize: 15,
    color: COLORS.navy,
    marginBottom: 8,
  },
  howDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 1.6,
  },
  // TESTIMONIOS
  testiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
    gap: 16,
  },
  testiCard: {
    background: COLORS.white,
    borderRadius: 16,
    padding: 28,
    boxShadow: "0 2px 16px rgba(15,41,66,0.06)",
    borderLeft: `4px solid ${COLORS.gold}`,
  },
  testiQuote: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 1.7,
    fontStyle: "italic",
    marginBottom: 20,
  },
  testiName: {
    fontWeight: 700,
    fontSize: 14,
    color: COLORS.navy,
  },
  testiRole: {
    fontSize: 12,
    color: COLORS.slate,
    marginTop: 2,
  },
  // FOOTER
  footer: {
    background: COLORS.navy,
    padding: "40px 32px",
    textAlign: "center",
    color: COLORS.slate,
    fontSize: 13,
  },
};

// DATA
const executives = [
  {
    id: 1,
    name: "Carlos Méndez",
    role: "Ex CFO · Grupo Techint",
    bio: "Resuelve crisis de flujo de caja, reestructuración de costos y preparación para financiamiento externo. Resultados visibles en 30 días.",
    tags: ["Flujo de caja", "Costos", "Financiamiento"],
    score: 98,
    avail: "Disponible esta semana",
    responseTime: "Responde en < 4 hs",
    img: "CM",
    solved: "Ordenó la estructura financiera de 12 PyMEs en el último año.",
  },
  {
    id: 2,
    name: "Adriana Volpe",
    role: "Ex Directora Comercial · Arcor",
    bio: "Diagnóstica y reconstruye equipos y procesos de ventas estancados. Especialista en activar canales comerciales con resultados en semanas.",
    tags: ["Ventas caídas", "Equipos comerciales", "Canales"],
    score: 94,
    avail: "Disponible en 48 hs",
    responseTime: "Responde en < 6 hs",
    img: "AV",
    solved: "Aumentó ventas en un 35% promedio en sus últimos 8 proyectos.",
  },
  {
    id: 3,
    name: "Roberto Heim",
    role: "Ex CEO · Grupo Newsan",
    bio: "Interviene en empresas con problemas de organización interna, conflictos societarios o necesidad urgente de profesionalizar la gestión.",
    tags: ["Organización", "Conflictos societarios", "Dirección"],
    score: 91,
    avail: "Disponible en 72 hs",
    responseTime: "Responde en < 8 hs",
    img: "RH",
    solved: "Acompañó 9 procesos de reestructuración en PyMEs medianas.",
  },
];

const AREAS = ["Finanzas", "Ventas", "Operaciones", "Marketing", "Tecnología", "RRHH", "Estrategia", "Legal"];
const CHALLENGES = ["Caída de ventas", "Crisis de flujo de caja", "Organización interna", "Expansión frenada", "Conflicto societario", "Quiero escalar pero no sé cómo"];

// AVATAR
function Avatar({ initials, size = 44, gold = false }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: gold ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})` : `linear-gradient(135deg, ${COLORS.navyLight}, ${COLORS.navy})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: gold ? COLORS.navy : COLORS.white,
      fontWeight: 800, fontSize: size * 0.35,
      fontFamily: "'Playfair Display', serif",
      flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}


function LogoSymbol({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <circle cx="32" cy="32" r="30" fill="#FFFFFF"/>
      <path d="M 17 54 L 17 26 L 11 26 L 24 4 L 37 26 L 31 26 L 31 54 Z" fill="#0F2942"/>
      <path d="M 17 54 L 17 43 L 46 43 L 46 37 L 56 48 L 46 59 L 46 54 Z" fill="#C9A84C"/>
    </svg>
  );
}

// MATCH ANIMATION
function MatchLine({ visible }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (visible) {
      let p = 0;
      const iv = setInterval(() => { p += 2; setProgress(p); if (p >= 100) clearInterval(iv); }, 12);
      return () => clearInterval(iv);
    } else setProgress(0);
  }, [visible]);
  if (!visible) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", margin: "24px 0", gap: 12 }}>
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS.gold }} />
      <div style={{ position: "relative", flex: 1, maxWidth: 200, height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 4, transition: "width .05s linear" }} />
        {progress > 50 && <div style={{ position: "absolute", left: `${Math.min(progress, 95)}%`, top: "50%", transform: "translate(-50%,-50%)", width: 6, height: 6, borderRadius: "50%", background: COLORS.gold, boxShadow: `0 0 8px ${COLORS.gold}` }} />}
      </div>
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: progress >= 100 ? COLORS.gold : "rgba(255,255,255,0.2)", transition: "background .3s" }} />
    </div>
  );
}

// ── VIEWS ──────────────────────────────────────────────────────────────────

function Hero({ onRegister }) {
  return (
    <div style={styles.hero}>
      <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: `${COLORS.gold}08`, pointerEvents: "none" }} />
      <p style={styles.heroEyebrow}>Experto en tu problema · En días, no en meses</p>
      <h1 style={styles.heroTitle}>Tu empresa tiene un problema crítico. <span style={{ color: COLORS.gold }}>Ya tenemos al experto.</span></h1>
      <p style={styles.heroSub}>LeadOn conecta dueños y directores de PyMEs con el profesional senior exacto para resolver su desafío más urgente — sin búsquedas largas, sin costos fijos, sin riesgos.</p>
      <div style={styles.heroCtas}>
        <button style={styles.btnPrimary} onClick={() => onRegister("pyme")}>Describir mi problema →</button>
        <button style={styles.btnSecondary} onClick={() => onRegister("senior")}>Soy ejecutivo senior</button>
      </div>
    </div>
  );
}

function StatsBar() {
  const stats = [
    { num: "72 hs", label: "Tiempo promedio hasta el primer contacto" },
    { num: "+500", label: "Expertos senior validados" },
    { num: "94%", label: "Problemas resueltos en el primer proyecto" },
    { num: "8x", label: "Más rápido que una búsqueda tradicional" },
  ];
  return (
    <div style={styles.statsBar}>
      {stats.map(s => (
        <div key={s.label} style={styles.stat}>
          <div style={styles.statNum}>{s.num}</div>
          <div style={styles.statLabel}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Describís tu problema (10 min)", desc: "No tu empresa en general — el problema específico que necesitás resolver ahora. Cuanto más concreto, mejor el match." },
    { n: "02", title: "Recibís tu experto en 24–72 hs", desc: "Nuestro motor identifica al profesional que ya resolvió ese problema antes, no al que tiene el CV más largo." },
    { n: "03", title: "Primera sesión de diagnóstico", desc: "En la primera reunión ya sabés si hay fit. Sin compromiso de largo plazo hasta que vos lo decidás." },
    { n: "04", title: "Problema resuelto, no solo asesorado", desc: "Objetivos concretos, seguimiento semanal y resultados medibles desde el primer mes." },
  ];
  return (
    <div style={{ background: COLORS.slateLight, padding: "clamp(32px,6vw,56px) clamp(16px,4vw,32px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Cómo funciona</p>
        <h2 style={styles.sectionTitle}>Del problema al experto en 72 horas</h2>
        <p style={{ ...styles.sectionSub, marginBottom: 36 }}>Cada día sin resolver un problema crítico tiene un costo. LeadOn lo reduce al mínimo.</p>
        <div style={styles.howGrid}>
          {steps.map(s => (
            <div key={s.n} style={styles.howCard}>
              <div style={styles.howNum}>{s.n}</div>
              <div style={styles.howTitle}>{s.title}</div>
              <p style={styles.howDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MatchSection({ onConnect }) {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState(false);
  const [animating, setAnimating] = useState(false);

  const handleMatch = () => {
    if (!selected) return;
    setAnimating(true);
    setTimeout(() => { setAnimating(false); setMatched(true); }, 1400);
  };

  return (
    <div style={styles.matchSection}>
      <div style={styles.matchInner}>
        <p style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Match por problema</p>
        <h2 style={styles.matchTitleW}>¿Cuál es tu problema crítico hoy?</h2>
        <p style={styles.matchSubW}>Estos expertos ya resolvieron problemas como el tuyo. Seleccioná el más cercano a tu situación.</p>

        {!matched ? (
          <>
            <div style={styles.matchGrid}>
              {executives.map(e => (
                <div key={e.id} style={styles.execCard(selected === e.id)} onClick={() => setSelected(e.id)}>
                  <div style={matchScore}>{e.score}% match</div>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
                    <Avatar initials={e.img} size={48} gold />
                    <div>
                      <div style={styles.execName}>{e.name}</div>
                      <div style={styles.execRole}>{e.role}</div>
                      <div style={{ fontSize: 11, color: COLORS.success, fontWeight: 700, marginTop: 3 }}>🟢 {e.avail}</div>
                    </div>
                  </div>
                  <p style={styles.execBio}>{e.bio}</p>
                  <div style={{ background: `${COLORS.gold}12`, borderRadius: 8, padding: "8px 12px", marginBottom: 12, fontSize: 12, color: COLORS.goldLight, fontStyle: "italic" }}>
                    "{e.solved}"
                  </div>
                  <div>
                    {e.tags.map(t => <span key={t} style={styles.tag(true)}>{t}</span>)}
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: COLORS.slate }}>⚡ {e.responseTime}</div>
                </div>
              ))}
            </div>
            <MatchLine visible={animating} />
            <button
              style={{ ...styles.matchBtn, opacity: selected ? 1 : 0.5 }}
              onClick={handleMatch}
              disabled={!selected}
            >
              {animating ? "Conectando con el experto..." : "Quiero resolver este problema →"}
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>⚡</div>
            <h3 style={{ color: COLORS.white, fontFamily: "'Playfair Display', serif", fontSize: 28, marginBottom: 12 }}>
              ¡Experto asignado!
            </h3>
            <p style={{ color: COLORS.slate, fontSize: 15, marginBottom: 32, maxWidth: 400, margin: "0 auto 32px" }}>
              {executives.find(e => e.id === selected)?.name} recibió tu caso. Te contactará en las próximas <strong style={{ color: COLORS.gold }}>4 horas</strong> para coordinar la sesión de diagnóstico.
            </p>
            <button style={styles.matchBtn} onClick={() => { setMatched(false); setSelected(null); onConnect(); }}>
              Ver mi panel →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const matchScore = {
  position: "absolute",
  top: 16, right: 16,
  background: COLORS.gold,
  color: COLORS.navy,
  borderRadius: 20,
  padding: "4px 12px",
  fontSize: 12,
  fontWeight: 800,
};

function Testimonials() {
  const testis = [
    { q: "Teníamos una crisis de flujo de caja y en 48 horas LeadOn nos conectó con Carlos. En la primera reunión ya teníamos un plan de acción. Algo que hubiera tardado meses por canales tradicionales.", name: "Martín Reboledo", role: "CEO · TechSolutions (45 empleados)" },
    { q: "Las ventas llevaban 3 meses cayendo y no sabíamos por dónde empezar. Adriana llegó, diagnosticó el problema en dos semanas y reestructuró el equipo. Los resultados se vieron en el mes siguiente.", name: "Valeria Sanz", role: "Fundadora · Grupo Dartagnan" },
    { q: "Teníamos un conflicto societario que nos estaba paralizando. Roberto medió, ordenó roles y procesos, y en 6 semanas volvimos a funcionar. No sé cuánto tiempo más hubiéramos durado sin esa intervención.", name: "Diego Fontana", role: "Socio · Infraestructura Alfa" },
  ];
  return (
    <div style={{ padding: "clamp(32px,6vw,56px) clamp(16px,4vw,32px)", maxWidth: 1100, margin: "0 auto" }}>
      <p style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Casos reales</p>
      <h2 style={styles.sectionTitle}>Problemas críticos resueltos, no solo asesorados</h2>
      <p style={{ ...styles.sectionSub, marginBottom: 36 }}>Lo que distingue a LeadOn no es el perfil del experto. Es el resultado concreto para la empresa.</p>
      <div style={styles.testiGrid}>
        {testis.map(t => (
          <div key={t.name} style={styles.testiCard}>
            <p style={styles.testiQuote}>"{t.q}"</p>
            <div style={styles.testiName}>{t.name}</div>
            <div style={styles.testiRole}>{t.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwAiXd2UUiTbaWNNeCa6PtkFUuIfRsHCD3cnlmRrS16lKlyENRBTBrDyjii3fGqn_iggg/exec";

async function sendToSheet(payload) {
  try {
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    console.error("Error enviando datos:", e);
  }
}

// ONBOARDING
function Onboarding({ type, onDone }) {
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [data, setData] = useState({ name: "", company: "", email: "", sector: "", size: "", challenges: [], areas: [], role: "", experience: "", expertise: [] });

  const isPyme = type === "pyme";
  const totalSteps = 3;

  const toggleArr = (key, val) => {
    setData(d => ({
      ...d,
      [key]: d[key].includes(val) ? d[key].filter(x => x !== val) : [...d[key], val]
    }));
  };

  const steps = isPyme ? [
    <div key="s0">
      <h2 style={styles.cardTitle}>¿Cuál es tu problema crítico?</h2>
      <p style={styles.cardSub}>No tu empresa en general — el problema específico que necesitás resolver ahora. Cuanto más concreto, más preciso el match.</p>
      <label style={styles.label}>Tu nombre</label>
      <input style={styles.input} placeholder="Ej: Martín García" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
      <label style={styles.label}>Nombre de la empresa</label>
      <input style={styles.input} placeholder="Ej: Soluciones Alfa S.A." value={data.company} onChange={e => setData({ ...data, company: e.target.value })} />
      <label style={styles.label}>Email de contacto</label>
      <input style={styles.input} placeholder="Ej: martin@miempresa.com" type="email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
      <label style={styles.label}>Sector</label>
      <select style={styles.select} value={data.sector} onChange={e => setData({ ...data, sector: e.target.value })}>
        <option value="">Seleccioná un sector</option>
        {["Tecnología", "Servicios", "Industria", "Gastronomía", "Retail", "Salud", "Construcción", "Otro"].map(s => <option key={s}>{s}</option>)}
      </select>
      <label style={styles.label}>Cantidad de empleados</label>
      <select style={styles.select} value={data.size} onChange={e => setData({ ...data, size: e.target.value })}>
        <option value="">Seleccioná un rango</option>
        {["1–10", "11–50", "51–100", "Más de 100"].map(s => <option key={s}>{s}</option>)}
      </select>
    </div>,
    <div key="s1">
      <h2 style={styles.cardTitle}>Describí el problema con más detalle</h2>
      <p style={styles.cardSub}>Seleccioná lo que mejor describe tu situación actual. Esto define qué tipo de experto necesitás.</p>
      <label style={styles.label}>¿Cuál es tu problema principal? (elegí hasta 2)</label>
      <div style={styles.chipRow}>
        {CHALLENGES.map(c => <span key={c} style={styles.chip(data.challenges.includes(c))} onClick={() => toggleArr("challenges", c)}>{c}</span>)}
      </div>
      <label style={styles.label}>Áreas donde necesitás apoyo</label>
      <div style={styles.chipRow}>
        {AREAS.map(a => <span key={a} style={styles.chip(data.areas.includes(a))} onClick={() => toggleArr("areas", a)}>{a}</span>)}
      </div>
    </div>,
    <div key="s2">
      <h2 style={styles.cardTitle}>¿Con qué urgencia lo necesitás?</h2>
      <p style={styles.cardSub}>Esto nos ayuda a priorizar la búsqueda y darte tiempos de respuesta realistas.</p>
      <label style={styles.label}>Urgencia</label>
      <div style={styles.chipRow}>
        {["Lo necesito esta semana", "En los próximos 15 días", "En el próximo mes", "Estoy explorando opciones"].map(m => (
          <span key={m} style={styles.chip(data.role === m)} onClick={() => setData({ ...data, role: m })}>{m}</span>
        ))}
      </div>
      <label style={styles.label}>Presupuesto mensual estimado (USD)</label>
      <div style={styles.chipRow}>
        {["Menos de 200", "200–500", "500–1.000", "Más de 1.000"].map(b => (
          <span key={b} style={styles.chip(data.experience === b)} onClick={() => setData({ ...data, experience: b })}>{b}</span>
        ))}
      </div>
    </div>
  ] : [
    <div key="e0">
      <h2 style={styles.cardTitle}>Tu trayectoria profesional</h2>
      <p style={styles.cardSub}>Construimos tu perfil para que las PyMEs vean tu valor antes del primer contacto.</p>
      <label style={styles.label}>Tu nombre</label>
      <input style={styles.input} placeholder="Ej: Carlos Méndez" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
      <label style={styles.label}>Último cargo y empresa</label>
      <input style={styles.input} placeholder="Ej: CFO · Grupo Techint" value={data.company} onChange={e => setData({ ...data, company: e.target.value })} />
      <label style={styles.label}>Email de contacto</label>
      <input style={styles.input} placeholder="Ej: carlos@gmail.com" type="email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
      <label style={styles.label}>Años de trayectoria</label>
      <select style={styles.select} value={data.experience} onChange={e => setData({ ...data, experience: e.target.value })}>
        <option value="">Seleccioná un rango</option>
        {["20–25 años", "26–30 años", "31–35 años", "36–40 años", "Más de 40 años"].map(y => <option key={y}>{y}</option>)}
      </select>
    </div>,
    <div key="e1">
      <h2 style={styles.cardTitle}>Tus áreas de expertise</h2>
      <p style={styles.cardSub}>Seleccioná las áreas donde más valor podés generar en una PyME.</p>
      <label style={styles.label}>Expertise principal (elegí hasta 4)</label>
      <div style={styles.chipRow}>
        {AREAS.map(a => <span key={a} style={styles.chip(data.expertise.includes(a))} onClick={() => toggleArr("expertise", a)}>{a}</span>)}
      </div>
      <label style={styles.label}>Tipo de colaboración que buscás</label>
      <div style={styles.chipRow}>
        {["Asesoría puntual", "Proyecto específico", "Mentoría periódica", "Advisory board", "Directorio"].map(c => (
          <span key={c} style={styles.chip(data.role === c)} onClick={() => setData({ ...data, role: c })}>{c}</span>
        ))}
      </div>
    </div>,
    <div key="e2">
      <h2 style={styles.cardTitle}>Disponibilidad y condiciones</h2>
      <p style={styles.cardSub}>Esto nos permite mostrarte solo proyectos que se adapten a tu etapa de vida.</p>
      <label style={styles.label}>Horas semanales disponibles</label>
      <div style={styles.chipRow}>
        {["Menos de 5 hs", "5–10 hs", "10–20 hs", "Proyecto puntual"].map(h => (
          <span key={h} style={styles.chip(data.size === h)} onClick={() => setData({ ...data, size: h })}>{h}</span>
        ))}
      </div>
      <label style={styles.label}>Compensación esperada</label>
      <div style={styles.chipRow}>
        {["Por hora", "Por proyecto", "Abono mensual", "Participación en resultados"].map(c => (
          <span key={c} style={styles.chip(data.sector === c)} onClick={() => setData({ ...data, sector: c })}>{c}</span>
        ))}
      </div>
    </div>
  ];

  return (
    <div style={{ background: COLORS.cream, minHeight: "calc(100vh - 60px)", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      <div style={styles.onboardWrap}>
        <div style={{ marginBottom: 8, display: "flex", gap: 8, alignItems: "center" }}>
          <Avatar initials={isPyme ? "P" : "E"} size={32} gold={!isPyme} />
          <span style={{ fontSize: 13, color: COLORS.textLight, fontWeight: 600 }}>
            {isPyme ? "Registro PyME" : "Registro Ejecutivo Senior"} · Paso {step + 1} de {totalSteps}
          </span>
        </div>
        <div style={styles.stepBar}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} style={styles.step(i === step, i < step)} />
          ))}
        </div>
        <div style={styles.card}>
          {step < totalSteps ? steps[step] : null}
          {step < totalSteps && (
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              {step > 0 && (
                <button style={{ ...styles.btnSecondary, color: COLORS.navy, borderColor: COLORS.slateLight, flex: 1 }} onClick={() => setStep(s => s - 1)}>
                  ← Volver
                </button>
              )}
              <button
                style={{ ...styles.btnPrimary, flex: 2, opacity: sending ? 0.7 : 1 }}
                disabled={sending}
                onClick={async () => {
                  if (step < totalSteps - 1) {
                    setStep(s => s + 1);
                  } else {
                    setSending(true);
                    await sendToSheet({
                      timestamp: new Date().toISOString(),
                      tipo: type === "pyme" ? "PyME" : "Ejecutivo Senior",
                      nombre: data.name,
                      empresa_o_cargo: data.company,
                      email: data.email,
                      sector: data.sector,
                      tamano: data.size,
                      problemas: Array.isArray(data.challenges) ? data.challenges.join(", ") : data.challenges,
                      areas: Array.isArray(data.areas) ? data.areas.join(", ") : data.areas,
                      expertise: Array.isArray(data.expertise) ? data.expertise.join(", ") : data.expertise,
                      modalidad_o_urgencia: data.role,
                      presupuesto_o_experiencia: data.experience,
                      disponibilidad: data.size,
                      compensacion: data.sector,
                    });
                    setSending(false);
                    onDone();
                  }
                }}
              >
                {sending ? "Guardando..." : step < totalSteps - 1 ? "Continuar →" : "Crear mi perfil →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// DASHBOARD
function Dashboard({ type }) {
  const isPyme = type === "pyme";
  const proj = {
    exec: "Carlos Méndez",
    role: "Ex CFO · Techint",
    area: "Finanzas",
    next: "Martes 1 julio · 10:00 hs",
    progress: 35,
  };
  return (
    <div style={{ background: COLORS.cream, minHeight: "calc(100vh - 60px)", padding: "clamp(20px,4vw,40px) clamp(16px,4vw,32px)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ marginBottom: 32, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p style={{ color: COLORS.textLight, fontSize: 13, marginBottom: 4 }}>Bienvenido de nuevo</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: COLORS.navy, margin: 0 }}>
              {isPyme ? "Tu panel de gestión" : "Tus proyectos activos"}
            </h2>
          </div>
          {!isPyme && (
            <div style={{ background: COLORS.white, borderRadius: 12, padding: "10px 16px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 2px 12px rgba(15,41,66,0.06)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.success }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy }}>Suscripción activa</div>
                <div style={{ fontSize: 11, color: COLORS.textLight }}>USD 40/mes · Próximo cobro 1 ago</div>
              </div>
            </div>
          )}
        </div>

        {/* KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 32 }}>
          {(isPyme
            ? [{ n: "1", l: "Proyecto activo" }, { n: "3", l: "Sesiones realizadas" }, { n: "35%", l: "Avance del proyecto" }, { n: "USD 500", l: "Invertido este mes" }]
            : [{ n: "2", l: "PyMEs activas" }, { n: "8", l: "Sesiones este mes" }, { n: "USD 1.400", l: "Ingresos acumulados" }, { n: "4.9★", l: "Valoración promedio" }]
          ).map(k => (
            <div key={k.l} style={{ background: COLORS.white, borderRadius: 14, padding: "20px 20px", boxShadow: "0 2px 12px rgba(15,41,66,0.06)" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: COLORS.navy }}>{k.n}</div>
              <div style={{ fontSize: 12, color: COLORS.textLight, marginTop: 4 }}>{k.l}</div>
            </div>
          ))}
        </div>

        {/* Proyecto activo */}
        <div style={{ background: COLORS.white, borderRadius: 18, padding: 28, boxShadow: "0 2px 16px rgba(15,41,66,0.07)", marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: COLORS.gold, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Proyecto activo</p>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <Avatar initials={proj.exec.split(" ").map(n => n[0]).join("")} gold />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.navy }}>{proj.exec}</div>
                  <div style={{ fontSize: 13, color: COLORS.textLight }}>{proj.role}</div>
                </div>
              </div>
            </div>
            <span style={{ ...styles.tag(true), fontSize: 13, padding: "6px 14px" }}>{proj.area}</span>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: COLORS.textLight }}>Avance del proyecto</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{proj.progress}%</span>
            </div>
            <div style={{ height: 8, background: COLORS.slateLight, borderRadius: 8 }}>
              <div style={{ height: "100%", width: `${proj.progress}%`, background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 8, transition: "width .5s" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", background: COLORS.slateLight, borderRadius: 10, padding: "12px 16px" }}>
            <span style={{ fontSize: 18 }}>📅</span>
            <div>
              <div style={{ fontSize: 12, color: COLORS.textLight }}>Próxima sesión</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>{proj.next}</div>
            </div>
            <button style={{ marginLeft: "auto", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Confirmar
            </button>
          </div>
        </div>

        {/* Facturación */}
        {isPyme && (
          <div style={{ background: COLORS.white, borderRadius: 18, padding: 28, boxShadow: "0 2px 16px rgba(15,41,66,0.07)", marginBottom: 24 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: COLORS.gold, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Facturación del mes</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between" }}>
              <div style={{ flex: 1, minWidth: 140 }}>
                <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 4 }}>Honorario del experto</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: COLORS.navy }}>USD 560</div>
              </div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 4 }}>Fee de plataforma (20%)</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: COLORS.gold }}>USD 140</div>
              </div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 4 }}>Total facturado</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: COLORS.navy }}>USD 700</div>
              </div>
            </div>
          </div>
        )}
        <div style={{ background: COLORS.white, borderRadius: 18, padding: 28, boxShadow: "0 2px 16px rgba(15,41,66,0.07)" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: COLORS.gold, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Objetivos acordados</p>
          {[
            { t: "Diagnóstico financiero inicial", done: true },
            { t: "Rediseño de estructura de costos", done: true },
            { t: "Plan de mejora de rentabilidad", done: false },
            { t: "Presentación al equipo directivo", done: false },
          ].map(o => (
            <div key={o.t} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${COLORS.slateLight}` }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: o.done ? COLORS.success : COLORS.slateLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {o.done && <span style={{ color: COLORS.white, fontSize: 12 }}>✓</span>}
              </div>
              <span style={{ fontSize: 14, color: o.done ? COLORS.textLight : COLORS.navy, textDecoration: o.done ? "line-through" : "none" }}>{o.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── APP ────────────────────────────────────────────────────────────────────


function RevenueModel() {
  const layers = [
    {
      num: "01",
      title: "Comisión sobre transacción",
      desc: "LeadOn retiene un 20% de lo que la PyME paga al ejecutivo en cada proyecto. El modelo más alineado al valor entregado.",
      metric: "20%",
      metricLabel: "por proyecto cerrado",
      who: "Paga la PyME",
    },
    {
      num: "02",
      title: "Suscripción para ejecutivos",
      desc: "Los ejecutivos senior pagan una membresía mensual para mantenerse activos en la plataforma y recibir oportunidades de proyectos.",
      metric: "USD 30",
      metricLabel: "por mes",
      who: "Paga el ejecutivo",
    },
  ];

  return (
    <div style={{ background: COLORS.slateLight, padding: "clamp(32px,6vw,56px) clamp(16px,4vw,32px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Modelo de negocio</p>
        <h2 style={styles.sectionTitle}>Cómo captura valor LeadOn</h2>
        <p style={{ ...styles.sectionSub, marginBottom: 36 }}>Dos fuentes de ingreso complementarias, alineadas al momento exacto en que se genera valor para cada lado.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 20, marginBottom: 32 }}>
          {layers.map(l => (
            <div key={l.num} style={{ background: COLORS.white, borderRadius: 18, padding: 28, boxShadow: "0 2px 16px rgba(15,41,66,0.07)", borderTop: `4px solid ${COLORS.gold}`, display: "flex", flexDirection: "column" }}>
              <div style={{ marginBottom: 16 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: `${COLORS.gold}55` }}>{l.num}</span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.navy, marginBottom: 8 }}>{l.title}</h3>
              <p style={{ fontSize: 13, color: COLORS.textLight, lineHeight: 1.6, marginBottom: 20, flex: 1 }}>{l.desc}</p>
              <div style={{ background: COLORS.slateLight, borderRadius: 12, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: COLORS.navy }}>{l.metric}</div>
                  <div style={{ fontSize: 11, color: COLORS.textLight }}>{l.metricLabel}</div>
                </div>
                <div style={{ fontSize: 11, color: COLORS.gold, fontWeight: 700, textAlign: "right" }}>{l.who}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}


export default function LeadOnApp() {
  const [view, setView] = useState("home");
  const [userType, setUserType] = useState(null);
  const [registered, setRegistered] = useState(false);

  const handleRegister = (type) => {
    setUserType(type);
    setView("onboarding");
  };

  const handleDone = () => {
    setRegistered(true);
    setView("dashboard");
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={styles.app}>
        {/* NAV */}
        <nav style={styles.nav}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flexShrink: 0 }} onClick={() => setView("home")}>
            <LogoSymbol size={34} />
            <span style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: 20, fontWeight: 700, letterSpacing: 0.5 }}>
              Lead<span style={{ color: COLORS.gold }}>On</span>
            </span>
          </div>
          {/* Desktop nav */}
          <div style={{ ...styles.navLinks, display: "flex" }} className="nav-desktop">
            <button style={styles.navBtn(view === "home")} onClick={() => setView("home")}>Inicio</button>
            <button style={styles.navBtn(view === "matching")} onClick={() => setView("matching")}>Explorar</button>
            {registered
              ? <button style={styles.navBtn(view === "dashboard")} onClick={() => setView("dashboard")}>Mi panel</button>
              : <>
                  <button style={styles.navBtn(false)} onClick={() => handleRegister("pyme")}>Soy PyME</button>
                  <button style={{ ...styles.navBtn(false), background: COLORS.gold, color: COLORS.navy }} onClick={() => handleRegister("senior")}>Soy ejecutivo</button>
                </>
            }
          </div>
          {/* Mobile: solo botón CTA principal */}
          <div style={{ display: "none" }} className="nav-mobile">
            {registered
              ? <button style={{ ...styles.navBtn(false), background: COLORS.gold, color: COLORS.navy, fontSize: 12, padding: "8px 14px" }} onClick={() => setView("dashboard")}>Mi panel</button>
              : <button style={{ background: COLORS.gold, color: COLORS.navy, border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }} onClick={() => handleRegister("pyme")}>Empezar →</button>
            }
          </div>
        </nav>

        {/* VIEWS */}
        {view === "home" && (
          <>
            <Hero onRegister={handleRegister} />
            <StatsBar />
            <HowItWorks />
            <MatchSection onConnect={() => setView("dashboard")} />
            <Testimonials />
            <RevenueModel />
            <div style={{ background: COLORS.navy, padding: "64px 32px", textAlign: "center" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: COLORS.white, fontSize: "clamp(24px,4vw,40px)", marginBottom: 16 }}>
                Cada día sin resolver el problema <span style={{ color: COLORS.gold }}>tiene un costo.</span>
              </h2>
              <p style={{ color: COLORS.slate, fontSize: 16, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
                En 72 horas podés tener al experto indicado trabajando en tu problema. Sin contratos largos. Sin riesgos.
              </p>
              <div style={styles.heroCtas}>
                <button style={styles.btnPrimary} onClick={() => handleRegister("pyme")}>Describir mi problema — es gratis</button>
                <button style={styles.btnSecondary} onClick={() => handleRegister("senior")}>Unirme como experto senior</button>
              </div>
            </div>
            <div style={styles.footer}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
              <LogoSymbol size={28} />
              <span style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF", fontSize: 18, fontWeight: 700 }}>
                Lead<span style={{ color: COLORS.gold }}>On</span>
              </span>
            </div>
              <p>© 2026 LeadOn · Executive On Demand · Buenos Aires, Argentina</p>
            </div>
          </>
        )}

        {view === "onboarding" && <Onboarding type={userType} onDone={handleDone} />}
        {view === "matching" && (
          <div style={{ padding: "clamp(20px,4vw,40px) clamp(16px,4vw,32px)", maxWidth: 1100, margin: "0 auto" }}>
            <h2 style={styles.sectionTitle}>Expertos disponibles ahora</h2>
            <p style={styles.sectionSub}>Profesionales validados con track record en problemas concretos de PyMEs. Disponibilidad verificada.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
              {executives.map(e => (
                <div key={e.id} style={{ background: COLORS.white, borderRadius: 18, padding: 28, boxShadow: "0 2px 16px rgba(15,41,66,0.07)", borderTop: `4px solid ${COLORS.gold}` }}>
                  <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
                    <Avatar initials={e.img} size={52} gold />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 17, color: COLORS.navy }}>{e.name}</div>
                      <div style={{ fontSize: 13, color: COLORS.gold, fontWeight: 600 }}>{e.role}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: COLORS.textLight, lineHeight: 1.6, marginBottom: 16 }}>{e.bio}</p>
                  <div style={{ marginBottom: 16 }}>{e.tags.map(t => <span key={t} style={{ ...styles.tag(false), background: COLORS.slateLight, color: COLORS.navy, border: "none" }}>{t}</span>)}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: COLORS.textLight }}>⏱ {e.avail}</span>
                    <button style={{ ...styles.btnPrimary, padding: "10px 20px", fontSize: 13 }} onClick={() => handleRegister("pyme")}>Conectar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {view === "dashboard" && <Dashboard type={userType || "pyme"} />}
      </div>
    </>
  );
}
