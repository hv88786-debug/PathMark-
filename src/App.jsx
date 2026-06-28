import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Trophy, BookOpen, Flame, Target, Sparkles, Coins, Award,
  CheckCircle2, Lock, Menu, X, Share2, AtSign, Video,
  ArrowRight, Star, GraduationCap,
} from "lucide-react";
import StudentDashboard from "./StudentDashboard";
/* ---------------------------------------------------------------
   COLOR TOKENS — exactly per brief
   bg #F8F4E9 · primary #C96C4A · secondary #6B7A46
   accent #D9A441 · text #3A2E2E · card #FFF8EF
----------------------------------------------------------------*/
const COLORS = {
  bg: "#F8F4E9",
  primary: "#C96C4A",
  secondary: "#6B7A46",
  accent: "#D9A441",
  text: "#3A2E2E",
  card: "#FFF8EF",
};

/* ---------------------------------------------------------------
   Scroll-reveal hook
----------------------------------------------------------------*/
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(18px)",
        transition: `opacity 0.6s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.6s cubic-bezier(.22,1,.36,1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------
   Hand-drawn squiggle underline (signature decorative element)
----------------------------------------------------------------*/
function Squiggle({ color = COLORS.accent, width = 220, className = "" }) {
  return (
    <svg
      viewBox="0 0 220 16"
      width={width}
      height={(width / 220) * 16}
      className={className}
      style={{ display: "block" }}
    >
      <path
        d="M3 11C30 4 55 4 78 9C101 14 124 3 150 5C176 7 196 13 217 7"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Torn-paper edge mask via SVG clipPath, gives the "scrapbook" card edge */
function PaperEdge({ id }) {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d="M0,0.02 C0.05,0 0.1,0.015 0.15,0.005 C0.25,0 0.35,0.02 0.45,0.01 C0.55,0 0.65,0.018 0.75,0.008 C0.85,0 0.95,0.015 1,0.005 L1,0.98 C0.95,1 0.9,0.985 0.85,0.995 C0.75,1 0.65,0.982 0.55,0.992 C0.45,1 0.35,0.985 0.25,0.995 C0.15,1 0.08,0.985 0,0.995 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ---------------------------------------------------------------
   Floating badge sticker (used in hero illustration)
----------------------------------------------------------------*/
function FloatBadge({ children, top, left, right, bottom, rotate = 0, delay = 0, size = 64, bg, ring, className = "" }) {
  const hasSizeOverride = className.includes("!w-");
  return (
    <div
      className={`float-badge z-[15] ${className}`}
      style={{
        position: "absolute",
        top, left, right, bottom,
        ...(hasSizeOverride ? {} : { width: size, height: size }),
        animationDelay: `${delay}s`,
        "--rot": `${rotate}deg`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: bg || COLORS.card,
          border: `3px dashed ${ring || COLORS.accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(58,46,46,0.12)",
          transform: `rotate(${rotate}deg)`,
        }}
      >
        <div style={{ transform: `rotate(${-rotate}deg)` }}>{children}</div>
      </div>
    </div>
  );
}

/* =================================================================
   NAVBAR
==================================================================*/
function Navbar({ onContinue }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Features", "Missions", "Rewards", "About"];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(248,244,233,0.82)" : "rgba(248,244,233,0.4)",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        borderBottom: scrolled ? "1px solid rgba(58,46,46,0.08)" : "1px solid transparent",
        transition: "all 0.35s ease",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 select-none">
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: COLORS.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: "rotate(-4deg)",
                boxShadow: "0 4px 12px rgba(201,108,74,0.35)",
              }}
            >
              <GraduationCap size={22} color="#FFF8EF" strokeWidth={2.4} />
            </div>
            <span
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[1.35rem] font-semibold tracking-tight"
            >
              Pathmark
            </span>
          </a>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-9 flex-nowrap">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="relative text-[0.98rem] font-medium nav-link whitespace-nowrap"
                style={{ color: COLORS.text }}
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={onContinue} className="btn-primary hidden sm:inline-flex !py-2.5 !px-5 !text-[0.92rem]">
              Continue
            </button>
            <button
              className="md:hidden p-2 rounded-lg"
              onClick={() => setMenuOpen((v) => !v)}
              style={{ color: COLORS.text }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        style={{
          maxHeight: menuOpen ? 320 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s ease",
          background: "rgba(248,244,233,0.97)",
          borderBottom: menuOpen ? "1px solid rgba(58,46,46,0.08)" : "none",
        }}
        className="md:hidden"
      >
        <div className="px-6 py-5 flex flex-col gap-2">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: COLORS.text }}
              className="text-[1.05rem] font-medium py-2.5 block"
            >
              {l}
            </a>
          ))}
          <button onClick={onContinue} className="btn-primary w-full justify-center mt-2">
            Continue
          </button>
        </div>
      </div>
    </header>
  );
}

/* =================================================================
   HERO — illustration built from scratch (no stock art)
==================================================================*/
function Hero({ onContinue }) {
  return (
    <section id="top" className="relative overflow-hidden section-spacing">
      {/* soft background dot texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${COLORS.text}14 1.4px, transparent 1.4px)`,
          backgroundSize: "26px 26px",
          opacity: 0.5,
          maskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div>
          <Reveal>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
              style={{ background: "rgba(217,164,65,0.18)", border: `1px solid ${COLORS.accent}55` }}
            >
              <Sparkles size={15} color={COLORS.primary} />
              <span style={{ color: COLORS.text }} className="text-[0.82rem] font-semibold tracking-wide">
                A new way to learn, one mission at a time
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[2.6rem] sm:text-[3.4rem] lg:text-[3.8rem] leading-[1.15] font-semibold tracking-tight"
            >
              Level Up Your{" "}
              <span className="relative inline-block">
                <span style={{ color: COLORS.primary }}>Learning</span>
                <Squiggle
                  width={188}
                  className="absolute left-0 -bottom-2 sm:-bottom-3"
                  color={COLORS.accent}
                />
              </span>{" "}
              Journey
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p
              style={{ color: COLORS.text }}
              className="mt-8 text-[1.08rem] sm:text-[1.15rem] leading-relaxed opacity-80 max-w-[480px]"
            >
              Complete challenges, build streaks, unlock achievements, and make
              learning enjoyable.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <button onClick={onContinue} className="btn-primary text-[1.02rem]">
                Continue as Harish Kumar
                <ArrowRight size={19} className="btn-arrow" />
              </button>
              <div className="flex items-center gap-2 pl-1">
                <div className="flex -space-x-2">
                  {[COLORS.primary, COLORS.secondary, COLORS.accent].map((c, i) => (
                    <div
                      key={i}
                      style={{ background: c, borderColor: COLORS.bg }}
                      className="w-8 h-8 rounded-full border-2"
                    />
                  ))}
                </div>
                <span style={{ color: COLORS.text }} className="text-[0.85rem] opacity-70 font-medium">
                  Your classmates are already in
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — custom illustration */}
        <Reveal delay={120}>
          <div className="relative h-[420px] sm:h-[480px] lg:h-[520px] select-none overflow-hidden sm:overflow-visible px-2 sm:px-0">
            {/* central "open book" hero card */}
            <div
              className="absolute left-1/2 top-1/2 illo-center z-20"
              style={{
                transform: "translate(-50%,-50%) rotate(-3deg)",
                width: "78%",
                maxWidth: 360,
              }}
            >
              <div
                style={{
                  background: COLORS.card,
                  borderRadius: 28,
                  boxShadow: "0 24px 60px rgba(58,46,46,0.18)",
                  border: `1px solid ${COLORS.text}12`,
                }}
                className="p-8 sm:p-9"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    style={{ background: COLORS.primary }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  >
                    <Trophy size={28} color="#FFF8EF" />
                  </div>
                  <div style={{ color: COLORS.secondary }} className="flex items-center gap-1.5 font-semibold">
                    <Flame size={20} />
                    <span className="text-lg">7</span>
                  </div>
                </div>
                <div style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-xl font-semibold mb-1.5">
                  Mission complete
                </div>
                <p style={{ color: COLORS.text }} className="text-sm opacity-70 leading-relaxed mb-5">
                  You finished today's algebra challenge.
                </p>
                <div className="flex items-center gap-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      size={16}
                      color={COLORS.accent}
                      fill={i < 4 ? COLORS.accent : "transparent"}
                      strokeWidth={1.6}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating sticker badges around the card — pulled inward on mobile so nothing clips the viewport */}
            <FloatBadge top="2%" left="2%" rotate={-8} delay={0.1} size={68} ring={COLORS.primary} className="!w-[68px] !h-[68px] sm:!w-[86px] sm:!h-[86px]">
              <BookOpen size={28} color={COLORS.primary} className="sm:hidden" />
              <BookOpen size={34} color={COLORS.primary} className="hidden sm:block" />
            </FloatBadge>
            <FloatBadge top="6%" right="2%" rotate={10} delay={0.6} size={60} ring={COLORS.secondary} className="!w-[60px] !h-[60px] sm:!w-[74px] sm:!h-[74px]">
              <Award size={24} color={COLORS.secondary} className="sm:hidden" />
              <Award size={30} color={COLORS.secondary} className="hidden sm:block" />
            </FloatBadge>
            <FloatBadge bottom="10%" left="2%" rotate={6} delay={1.1} size={64} ring={COLORS.accent} className="!w-[64px] !h-[64px] sm:!w-[78px] sm:!h-[78px]">
              <Coins size={26} color={COLORS.accent} className="sm:hidden" />
              <Coins size={32} color={COLORS.accent} className="hidden sm:block" />
            </FloatBadge>
            <FloatBadge bottom="2%" right="6%" rotate={-10} delay={0.3} size={56} ring={COLORS.primary} bg="#FFF8EF" className="!w-[56px] !h-[56px] sm:!w-[68px] sm:!h-[68px]">
              <Target size={22} color={COLORS.primary} className="sm:hidden" />
              <Target size={28} color={COLORS.primary} className="hidden sm:block" />
            </FloatBadge>
            <FloatBadge top="42%" right="0%" rotate={14} delay={0.9} size={48} ring={COLORS.accent} className="hidden sm:flex !w-[58px] !h-[58px]">
              <Sparkles size={24} color={COLORS.accent} />
            </FloatBadge>

            {/* hand-drawn dashed connector */}
            <svg
              className="absolute inset-0 w-full h-full z-10"
              style={{ pointerEvents: "none" }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M15,15 Q35,30 48,42"
                stroke={COLORS.text}
                strokeOpacity="0.18"
                strokeWidth="0.6"
                strokeDasharray="2,3"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M85,18 Q65,32 55,42"
                stroke={COLORS.text}
                strokeOpacity="0.18"
                strokeWidth="0.6"
                strokeDasharray="2,3"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   FEATURES
==================================================================*/
const FEATURES = [
  {
    icon: Target,
    title: "Daily Missions",
    desc: "Fresh challenges every day, sized just right so you always know what to tackle next.",
    color: "primary",
  },
  {
    icon: Award,
    title: "Achievement System",
    desc: "Earn badges as you grow. Each one marks a skill you've actually built, not a number you bought.",
    color: "accent",
  },
  {
    icon: Flame,
    title: "Learning Streaks",
    desc: "Show up consistently and watch your streak grow. Small steps, repeated, become real progress.",
    color: "secondary",
  },
];

function FeatureCard({ icon: Icon, title, desc, color, delay }) {
  const colorMap = { primary: COLORS.primary, accent: COLORS.accent, secondary: COLORS.secondary };
  const c = colorMap[color];
  return (
    <Reveal delay={delay}>
      <div
        className="feature-card group relative p-9 sm:p-10 rounded-[28px] h-full"
        style={{
          background: COLORS.card,
          boxShadow: "0 4px 18px rgba(58,46,46,0.07)",
          border: `1px solid ${COLORS.text}0d`,
        }}
      >
        <div
          className="feature-icon-wrap w-16 h-16 rounded-2xl flex items-center justify-center mb-7"
          style={{ background: `${c}1A` }}
        >
          <Icon size={30} color={c} strokeWidth={2.1} />
        </div>
        <h3
          style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
          className="text-[1.4rem] font-semibold mb-3"
        >
          {title}
        </h3>
        <p style={{ color: COLORS.text }} className="opacity-70 leading-relaxed text-[0.98rem]">
          {desc}
        </p>
        <div
          className="absolute bottom-7 right-8 feature-arrow opacity-0 group-hover:opacity-100"
          style={{ color: c, transition: "opacity 0.3s ease, transform 0.3s ease" }}
        >
          <ArrowRight size={20} />
        </div>
      </div>
    </Reveal>
  );
}

function Features() {
  return (
    <section id="features" className="section-spacing relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span
              style={{ color: COLORS.secondary }}
              className="text-[0.85rem] font-bold tracking-[0.14em] uppercase"
            >
              Why it works
            </span>
            <h2
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[2.1rem] sm:text-[2.6rem] font-semibold mt-3 leading-tight"
            >
              Built like a game, because learning should feel like one
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6 sm:gap-7">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 110} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   HOW IT WORKS — horizontal timeline
==================================================================*/
const STEPS = [
  { icon: Target, title: "Choose a mission", desc: "Pick a topic that fits what you're studying right now." },
  { icon: BookOpen, title: "Complete challenges", desc: "Work through bite-sized exercises built around that topic." },
  { icon: Trophy, title: "Earn rewards", desc: "Collect badges and grow your streak as proof of what you've learned." },
];

function HowItWorks() {
  return (
    <section id="missions" className="section-spacing" style={{ background: "rgba(217,164,65,0.08)" }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-20">
            <span
              style={{ color: COLORS.primary }}
              className="text-[0.85rem] font-bold tracking-[0.14em] uppercase"
            >
              How it works
            </span>
            <h2
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[2.1rem] sm:text-[2.6rem] font-semibold mt-3"
            >
              Three steps. Every mission.
            </h2>
          </div>
        </Reveal>

        <div className="relative grid sm:grid-cols-3 gap-12 sm:gap-6">
          {/* connecting line - desktop only */}
          <div
            className="hidden sm:block absolute top-[34px] left-[10%] right-[10%] h-[2px]"
            style={{
              backgroundImage: `repeating-linear-gradient(to right, ${COLORS.text}33 0, ${COLORS.text}33 8px, transparent 8px, transparent 16px)`,
            }}
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 140}>
              <div className="relative flex flex-col items-center text-center sm:items-center">
                <div
                  className="relative w-[68px] h-[68px] rounded-full flex items-center justify-center mb-7 z-10"
                  style={{
                    background: COLORS.card,
                    border: `3px solid ${[COLORS.primary, COLORS.secondary, COLORS.accent][i]}`,
                    boxShadow: "0 6px 18px rgba(58,46,46,0.1)",
                  }}
                >
                  <s.icon size={28} color={[COLORS.primary, COLORS.secondary, COLORS.accent][i]} />
                  <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-[0.78rem] font-bold"
                    style={{ background: COLORS.text, color: COLORS.bg }}
                  >
                    {i + 1}
                  </div>
                </div>
                <h3
                  style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
                  className="text-[1.25rem] font-semibold mb-2.5"
                >
                  {s.title}
                </h3>
                <p style={{ color: COLORS.text }} className="opacity-70 text-[0.95rem] leading-relaxed max-w-[240px]">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   ACHIEVEMENTS — locked, upcoming, no fake numbers
==================================================================*/
const ACHIEVEMENTS = [
  { icon: Target, title: "Quiz Master", desc: "Awarded when you finish ten quizzes with a clear mind and steady focus." },
  { icon: BookOpen, title: "Daily Learner", desc: "Unlocked after showing up to learn for seven days in a row." },
  { icon: Flame, title: "Streak Champion", desc: "For the learners who keep their streak alive through a full month." },
];

function Achievements() {
  return (
    <section id="rewards" className="section-spacing">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-16">
            <span
              style={{ color: COLORS.secondary }}
              className="text-[0.85rem] font-bold tracking-[0.14em] uppercase"
            >
              Coming up for you
            </span>
            <h2
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[2.1rem] sm:text-[2.6rem] font-semibold mt-3"
            >
              Achievements waiting to be unlocked
            </h2>
            <p style={{ color: COLORS.text }} className="opacity-70 mt-4 text-[1.02rem]">
              You haven't earned these yet — start a mission to begin working toward them.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6 sm:gap-7">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={i * 120}>
              <div
                className="achievement-card relative p-8 pt-9 rounded-[26px] text-center flex flex-col items-center"
                style={{
                  background: `repeating-linear-gradient(135deg, ${COLORS.card}, ${COLORS.card} 10px, #F3ECDD 10px, #F3ECDD 11px)`,
                  border: `1.5px dashed ${COLORS.text}33`,
                }}
              >
                <div
                  className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.72rem] font-semibold z-10"
                  style={{ background: `${COLORS.text}0F`, color: COLORS.text }}
                >
                  <Lock size={11} />
                  Locked
                </div>
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6 mt-4"
                  style={{ background: COLORS.bg, border: `2px solid ${COLORS.text}22` }}
                >
                  <a.icon size={32} color={COLORS.text} strokeOpacity={0.45} />
                </div>
                <h3
                  style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
                  className="text-[1.2rem] font-semibold mb-2.5 opacity-80"
                >
                  {a.title}
                </h3>
                <p style={{ color: COLORS.text }} className="opacity-55 text-[0.92rem] leading-relaxed">
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   ABOUT (lightweight, anchors the nav link)
==================================================================*/
function About() {
  return (
    <section id="about" className="section-spacing">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 grid sm:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <Reveal>
          <div>
            <span
              style={{ color: COLORS.primary }}
              className="text-[0.85rem] font-bold tracking-[0.14em] uppercase"
            >
              About Pathmark
            </span>
            <h2
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[2rem] sm:text-[2.3rem] font-semibold mt-3 mb-5 leading-tight"
            >
              Learning that respects your time, and rewards your effort
            </h2>
            <p style={{ color: COLORS.text }} className="opacity-70 leading-relaxed text-[1.02rem] mb-4">
              Pathmark turns coursework into short, focused missions. Instead of
              long sessions that are easy to put off, you get small wins you can
              fit between classes — and a streak that keeps you coming back.
            </p>
            <p style={{ color: COLORS.text }} className="opacity-70 leading-relaxed text-[1.02rem]">
              Every badge on this platform is tied to something you actually
              did. No shortcuts, no purchased progress — just a clear record
              of the work you've put in.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: BookOpen, label: "Focused missions", c: COLORS.primary },
              { icon: Flame, label: "Daily streaks", c: COLORS.secondary },
              { icon: Award, label: "Earned badges", c: COLORS.accent },
              { icon: CheckCircle2, label: "Real progress", c: COLORS.primary },
            ].map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-2xl flex flex-col items-start gap-3 about-tile"
                style={{ background: COLORS.card, border: `1px solid ${COLORS.text}0d` }}
              >
                <item.icon size={24} color={item.c} />
                <span style={{ color: COLORS.text }} className="text-[0.92rem] font-medium opacity-80">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   FINAL CTA
==================================================================*/
function FinalCTA({ onContinue }) {
  return (
    <section className="section-spacing">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[36px] px-8 sm:px-16 py-16 sm:py-20 text-center"
            style={{
              background: COLORS.primary,
              boxShadow: "0 30px 70px rgba(201,108,74,0.32)",
            }}
          >
            {/* decorative floating icons within CTA */}
            <div className="absolute inset-0 pointer-events-none">
              <Star className="absolute opacity-15" style={{ top: "12%", left: "8%" }} size={36} color="#FFF8EF" />
              <Trophy className="absolute opacity-15" style={{ bottom: "14%", right: "10%" }} size={42} color="#FFF8EF" />
              <Sparkles className="absolute opacity-15" style={{ top: "20%", right: "16%" }} size={28} color="#FFF8EF" />
            </div>

            <h2
              style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }}
              className="text-[2.1rem] sm:text-[2.8rem] font-semibold leading-tight max-w-2xl mx-auto relative z-10"
            >
              Ready to Begin Your Learning Journey?
            </h2>
            <p className="text-[#FFF8EF] opacity-85 mt-5 text-[1.05rem] max-w-md mx-auto relative z-10">
              Your first mission is waiting. It takes less than a minute to start.
            </p>
            <div className="mt-10 relative z-10 flex justify-center">
              <button onClick={onContinue} className="btn-light text-[1.02rem]">
                Continue as Harish Kumar
                <ArrowRight size={19} className="btn-arrow" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   FOOTER
==================================================================*/
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${COLORS.text}14` }} className="py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div
            style={{ background: COLORS.primary }}
            className="w-9 h-9 rounded-[10px] flex items-center justify-center"
          >
            <GraduationCap size={18} color="#FFF8EF" />
          </div>
          <div>
            <div style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="font-semibold text-[1.05rem] leading-none">
              Pathmark
            </div>
            <div style={{ color: COLORS.text }} className="text-[0.78rem] opacity-60 mt-0.5">
              Small missions. Real progress.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          {[AtSign, Share2, Video].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="social link"
              className="social-icon w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: COLORS.card, border: `1px solid ${COLORS.text}14` }}
            >
              <Icon size={17} color={COLORS.text} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* =================================================================
   LOADING SCREEN
==================================================================*/
function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;
    let raf;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onDone, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: COLORS.bg }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${COLORS.text}14 1.4px, transparent 1.4px)`,
          backgroundSize: "26px 26px",
          opacity: 0.5,
        }}
      />
      <div className="relative flex flex-col items-center px-6">
        <div className="relative w-[110px] h-[110px] mb-9">
          <div
            className="absolute inset-0 rounded-full loading-spin-ring"
            style={{ border: `4px solid ${COLORS.text}14`, borderTopColor: COLORS.primary }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ animation: "loadingPulse 1.4s ease-in-out infinite" }}
          >
            <Trophy size={42} color={COLORS.primary} />
          </div>
        </div>

        <h2
          style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
          className="text-[1.5rem] sm:text-[1.7rem] font-semibold text-center mb-3"
        >
          Preparing Your Learning Dashboard...
        </h2>
        <p style={{ color: COLORS.text }} className="opacity-60 text-[0.95rem] mb-8 text-center">
          Setting up missions, streaks, and rewards
        </p>

        <div
          className="w-[260px] sm:w-[300px] h-[8px] rounded-full overflow-hidden"
          style={{ background: `${COLORS.text}14` }}
        >
          <div
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
              height: "100%",
              transition: "width 0.1s linear",
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* =================================================================
   PLACEHOLDER DASHBOARD (destination after loading)
==================================================================*/
function DashboardStub({ onBack }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: COLORS.bg }}
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-7"
        style={{ background: COLORS.primary }}
      >
        <Trophy size={36} color="#FFF8EF" />
      </div>
      <h1
        style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
        className="text-[1.9rem] sm:text-[2.3rem] font-semibold mb-3"
      >
        Welcome back, Harish
      </h1>
      <p style={{ color: COLORS.text }} className="opacity-70 max-w-md mb-9 text-[1.02rem]">
        Your dashboard would load here. Today's mission is ready whenever you are.
      </p>
      <button onClick={onBack} className="btn-primary">
        Back to home
      </button>
    </div>
  );
}

/* =================================================================
   APP ROOT
==================================================================*/
export default function App() {
  const [view, setView] = useState("landing"); // landing | loading | dashboard

  const handleContinue = useCallback(() => {
    setView("loading");
  }, []);

  const handleLoaded = useCallback(() => {
    setView("dashboard");
    window.scrollTo(0, 0);
  }, []);

  const handleBack = useCallback(() => {
    setView("landing");
  }, []);

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text }} className="min-h-screen font-sans antialiased">
      <GlobalStyles />

      {view === "landing" && (
        <>
          <Navbar onContinue={handleContinue} />
          <Hero onContinue={handleContinue} />
          <Features />
          <HowItWorks />
          <Achievements />
          <About />
          <FinalCTA onContinue={handleContinue} />
          <Footer />
        </>
      )}

      {view === "loading" && <LoadingScreen onDone={handleLoaded} />}
      {view === "dashboard" && <StudentDashboard />}
    </div>
  );
}

/* =================================================================
   GLOBAL STYLES (fonts, buttons, animations)
==================================================================*/
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600;700&display=swap');

      * { font-family: 'Inter', system-ui, sans-serif; }

      .btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: ${COLORS.primary};
        color: #FFF8EF;
        font-weight: 600;
        padding: 16px 30px;
        border-radius: 16px;
        box-shadow: 0 10px 26px rgba(201,108,74,0.38);
        transition: transform 0.22s cubic-bezier(.22,1,.36,1), box-shadow 0.28s ease, background 0.22s ease;
        border: none;
        cursor: pointer;
        white-space: nowrap;
      }
      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 16px 34px rgba(201,108,74,0.44);
        background: #BC5F3D;
      }
      .btn-primary:active {
        transform: translateY(0px) scale(0.97);
        box-shadow: 0 6px 16px rgba(201,108,74,0.38);
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .btn-primary:focus-visible, .btn-light:focus-visible {
        outline: 2.5px solid ${COLORS.text};
        outline-offset: 3px;
      }

      .btn-light {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: #FFF8EF;
        color: ${COLORS.primary};
        font-weight: 600;
        padding: 16px 32px;
        border-radius: 16px;
        box-shadow: 0 10px 28px rgba(0,0,0,0.18);
        transition: transform 0.22s cubic-bezier(.22,1,.36,1), box-shadow 0.28s ease;
        border: none;
        cursor: pointer;
      }
      .btn-light:hover { transform: translateY(-2px) scale(1.01); box-shadow: 0 13px 30px rgba(0,0,0,0.22); }
      .btn-light:active { transform: translateY(0) scale(0.97); transition: transform 0.1s ease; }

      .btn-arrow { transition: transform 0.22s cubic-bezier(.22,1,.36,1); }
      .btn-primary:hover .btn-arrow, .btn-light:hover .btn-arrow { transform: translateX(4px); }


      .section-spacing {
        padding-top: 56px;
        padding-bottom: 56px;
      }
      @media (min-width: 640px) {
        .section-spacing { padding-top: 72px; padding-bottom: 72px; }
      }
      @media (min-width: 1024px) {
        .section-spacing { padding-top: 96px; padding-bottom: 96px; }
      }

      .nav-link::after {
        content: '';
        position: absolute;
        left: 0; bottom: -6px;
        width: 0%;
        height: 2px;
        background: ${COLORS.primary};
        transition: width 0.25s ease;
      }
      .nav-link:hover::after { width: 100%; }

      .feature-card { transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease; }
      .feature-card:hover {
        transform: translateY(-8px) rotate(-0.4deg);
        box-shadow: 0 20px 40px rgba(58,46,46,0.14);
      }
      .feature-card:hover .feature-icon-wrap {
        transform: scale(1.08) rotate(-4deg);
      }
      .feature-icon-wrap { transition: transform 0.3s cubic-bezier(.22,1,.36,1); }

      .achievement-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
      .achievement-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 16px 30px rgba(58,46,46,0.1);
      }

      .about-tile { transition: transform 0.25s ease, box-shadow 0.25s ease; }
      .about-tile:hover { transform: translateY(-4px); box-shadow: 0 10px 22px rgba(58,46,46,0.1); }

      .social-icon { transition: transform 0.25s ease, background 0.25s ease; }
      .social-icon:hover { transform: translateY(-3px) rotate(-6deg); background: ${COLORS.accent}33; }

      .float-badge { animation: floaty 5.5s ease-in-out infinite; }
      @keyframes floaty {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
      @media (min-width: 640px) {
        @keyframes floaty {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
      }

      .illo-center { animation: illoBreathe 7s ease-in-out infinite; }
      @keyframes illoBreathe {
        0%, 100% { transform: translate(-50%,-50%) rotate(-3deg); }
        50% { transform: translate(-50%,-50%) rotate(-1.2deg) translateY(-6px); }
      }

      .loading-spin-ring { animation: spin 1.1s linear infinite; }
      @keyframes spin { to { transform: rotate(360deg); } }
      @keyframes loadingPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.12); }
      }

      @media (prefers-reduced-motion: reduce) {
        .float-badge, .illo-center, .loading-spin-ring { animation: none !important; }
        * { transition-duration: 0.01ms !important; }
      }

      :focus-visible {
        outline: 2.5px solid ${COLORS.primary};
        outline-offset: 3px;
        border-radius: 6px;
      }

      html { scroll-behavior: smooth; overflow-x: hidden; }
      body { overflow-x: hidden; }
    `}</style>
  );
}