import React, { useEffect, useRef, useState } from "react";
import {
  Trophy, BookOpen, Flame, Target, Sparkles, Award, Lock,
  Menu, X, ArrowRight, ArrowLeft, Star, GraduationCap, LayoutGrid,
  Swords, User, ChevronRight, Medal, Map, LogOut, Settings, CheckCircle2,
  Clock, BarChart3, Tag,
} from "lucide-react";

/* ---------------------------------------------------------------
   COLOR TOKENS — identical to landing page, single source of truth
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
   Scroll-reveal hook — same as landing page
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
      { threshold: 0.12 }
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
        transform: visible ? "translateY(0px)" : "translateY(24px)",
        transition: `opacity 0.65s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.65s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* Hand-drawn squiggle underline — same signature element as landing page */
function Squiggle({ color = COLORS.accent, width = 180, className = "" }) {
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

/* Floating sticker badge — same motif as hero illustration */
function FloatBadge({ children, top, left, right, bottom, rotate = 0, delay = 0, size = 64, ring }) {
  return (
    <div
      className="float-badge"
      style={{ position: "absolute", top, left, right, bottom, width: size, height: size, animationDelay: `${delay}s` }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: COLORS.card,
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

/* Circular Day-progress ring — real value (12/30), no fake stats */
function CircularProgress({ value = 12, total = 30, size = 44, stroke = 4.5 }) {
  const pct = value / total;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct);
  return (
    <div style={{ width: size, height: size, position: "relative" }} className="shrink-0">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`${COLORS.text}16`} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={COLORS.primary}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
      >
        <span className="text-[0.6rem] font-bold leading-none">{value}/{total}</span>
      </div>
    </div>
  );
}

/* Hand-drawn empty-state illustration — open box + dashed squiggles, same ink-line motif */
function EmptyStateIllustration({ size = 120 }) {
  return (
    <svg
      width={size}
      height={size * 0.78}
      viewBox="0 0 160 124"
      fill="none"
      style={{ display: "block" }}
    >
      {/* ground squiggle */}
      <path
        d="M10 104C30 98 45 110 65 103C85 96 100 108 120 101C135 96 145 104 150 100"
        stroke={`${COLORS.text}30`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* open box, hand-drawn wobble via slightly irregular points */}
      <path
        d="M40 56 L80 42 L120 56 L120 92 L80 106 L40 92 Z"
        stroke={COLORS.text}
        strokeOpacity="0.28"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M40 56 L80 70 L120 56" stroke={COLORS.text} strokeOpacity="0.28" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M80 70 L80 106" stroke={COLORS.text} strokeOpacity="0.22" strokeWidth="2" />
      {/* lid flaps, slightly open */}
      <path d="M55 49 L80 42 L80 58 Z" stroke={COLORS.accent} strokeWidth="2.5" strokeLinejoin="round" fill={`${COLORS.accent}14`} />
      <path d="M105 49 L80 42 L80 58 Z" stroke={COLORS.primary} strokeWidth="2.5" strokeLinejoin="round" fill={`${COLORS.primary}10`} />
      {/* little floating sparkle / star above box */}
      <path
        d="M80 18 L83 26 L91 28 L83 30 L80 38 L77 30 L69 28 L77 26 Z"
        fill={COLORS.accent}
        opacity="0.8"
      />
      {/* faint scribble lines to the side, suggesting "more coming soon" */}
      <path d="M18 30C24 26 30 34 36 30" stroke={`${COLORS.secondary}55`} strokeWidth="2" strokeLinecap="round" />
      <path d="M126 36C132 32 138 40 144 36" stroke={`${COLORS.secondary}55`} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}


function Navbar({ onMenuToggle, menuOpen, onAvatarClick, onLogoClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(248,244,233,0.86)" : "rgba(248,244,233,0.55)",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        borderBottom: scrolled ? "1px solid rgba(58,46,46,0.08)" : "1px solid transparent",
        transition: "all 0.35s ease",
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2.5 -ml-1 rounded-lg tap-target"
              onClick={onMenuToggle}
              style={{ color: COLORS.text }}
              aria-label="Toggle sidebar"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <a href="#" onClick={(e) => { e.preventDefault(); onLogoClick && onLogoClick(); }} className="flex items-center gap-2.5 select-none">
              <div
                style={{
                  width: 40, height: 40, borderRadius: 12, background: COLORS.primary,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transform: "rotate(-4deg)", boxShadow: "0 4px 12px rgba(201,108,74,0.35)",
                }}
              >
                <GraduationCap size={22} color="#FFF8EF" strokeWidth={2.4} />
              </div>
              <span
                style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
                className="text-[1.35rem] font-semibold tracking-tight hidden sm:inline"
              >
                Pathmark
              </span>
            </a>
            <span
              style={{
                color: COLORS.primary,
                background: "rgba(201,108,74,0.12)",
                border: `1px solid ${COLORS.primary}33`,
                fontFamily: "Fraunces, serif",
              }}
              className="hidden sm:inline-flex items-center gap-2 text-[0.78rem] font-semibold pl-1.5 pr-3 py-1 rounded-full ml-1"
            >
              <CircularProgress value={12} total={30} size={22} stroke={2.5} />
              Day 12 / 30
            </span>
          </div>

          {/* user identity / avatar */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 pr-1" style={{ color: COLORS.text }}>
              <Flame size={17} color={COLORS.secondary} />
              <span className="text-[0.88rem] font-semibold opacity-80">— day streak</span>
            </div>
            <button
              onClick={onAvatarClick}
              className="flex items-center gap-2.5 pl-2 pr-3 sm:pr-4 py-1.5 rounded-full avatar-pill tap-target"
              style={{ background: COLORS.card, border: `1px solid ${COLORS.text}14` }}
              aria-label="Open profile"
            >
              <div
                style={{ background: COLORS.accent }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[0.95rem] font-bold"
              >
                <span style={{ color: COLORS.card }}>HK</span>
              </div>
              <span style={{ color: COLORS.text }} className="hidden sm:inline text-[0.92rem] font-semibold">
                Harish Kumar
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* =================================================================
   SIDEBAR
==================================================================*/
const NAV_ITEMS = [
  { icon: LayoutGrid, label: "Dashboard", view: "dashboard" },
  { icon: Target, label: "Missions", view: "missions" },
  { icon: Swords, label: "Quiz Arena", view: "quiz" },
  { icon: Medal, label: "Achievements", view: null },
  { icon: User, label: "Profile", view: "profile" },
];

function Sidebar({ open, onClose, activeView, onNavigate }) {
  return (
    <>
      {/* mobile scrim */}
      <div
        onClick={onClose}
        className="lg:hidden fixed inset-0 z-40"
        style={{
          background: "rgba(58,46,46,0.28)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />
      <aside
        className="sidebar-panel fixed lg:sticky top-[72px] left-0 z-40 h-[calc(100vh-72px)] w-[260px] px-4 py-6 overflow-y-auto"
        style={{
          background: COLORS.bg,
          borderRight: `1px solid ${COLORS.text}10`,
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <nav className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = item.view === activeView;
            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.view) {
                    onNavigate(item.view);
                    onClose();
                  }
                }}
                className="sidebar-link group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left w-full tap-target"
                style={{
                  background: isActive ? COLORS.primary : "transparent",
                  color: isActive ? "#FFF8EF" : COLORS.text,
                  cursor: item.view ? "pointer" : "default",
                  opacity: item.view ? 1 : 0.45,
                }}
              >
                <item.icon size={20} strokeWidth={2.1} style={{ opacity: isActive ? 1 : 0.75 }} />
                <span className="text-[0.97rem] font-medium" style={{ opacity: isActive ? 1 : 0.85 }}>
                  {item.label}
                </span>
                {isActive && <ChevronRight size={16} className="ml-auto opacity-80" />}
              </button>
            );
          })}
        </nav>

        <div
          className="mt-8 p-5 rounded-2xl"
          style={{ background: COLORS.card, border: `1px solid ${COLORS.text}0d` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} color={COLORS.accent} />
            <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold">
              30 Day SIH Journey
            </span>
            <CircularProgress value={12} total={30} size={28} stroke={3} />
          </div>
          <p style={{ color: COLORS.text }} className="text-[0.83rem] opacity-65 leading-relaxed mb-3">
            Day 12 of 30. Keep building solutions.
          </p>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: `${COLORS.text}14` }}
          >
            <div
              style={{ width: "40%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
              className="h-full rounded-full"
            />
          </div>
        </div>
      </aside>
    </>
  );
}

/* =================================================================
   PROFILE DRAWER — slides in from the right on avatar click
==================================================================*/
function ProfileDrawer({ open, onClose, onNavigate }) {
  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[70]"
        style={{
          background: "rgba(58,46,46,0.28)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />
      <aside
        className="fixed top-0 right-0 z-[71] h-full w-[300px] sm:w-[340px] px-6 py-7 overflow-y-auto"
        style={{
          background: COLORS.bg,
          borderLeft: `1px solid ${COLORS.text}10`,
          boxShadow: "-8px 0 28px rgba(58,46,46,0.12)",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.32s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <div className="flex items-center justify-between mb-7">
          <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.15rem] font-semibold">
            Profile
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg tap-target"
            style={{ color: COLORS.text }}
            aria-label="Close profile"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center text-center mb-8">
          <div
            style={{ background: COLORS.accent, boxShadow: "0 8px 22px rgba(217,164,65,0.35)" }}
            className="w-20 h-20 rounded-full flex items-center justify-center text-[1.6rem] font-bold mb-4"
          >
            <span style={{ color: COLORS.card, fontFamily: "Fraunces, serif" }}>HK</span>
          </div>
          <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.15rem] font-semibold">
            Harish Kumar
          </span>
          <span style={{ color: COLORS.text }} className="text-[0.85rem] opacity-55 mt-1">
            Day 12 of the 30 Day SIH Series
          </span>
          <div className="mt-4">
            <CircularProgress value={12} total={30} size={56} stroke={5} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            className="profile-drawer-link flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left w-full tap-target"
            style={{ color: COLORS.text, background: COLORS.card, border: `1px solid ${COLORS.text}0d` }}
            onClick={() => { onNavigate && onNavigate("profile"); onClose(); }}
          >
            <User size={19} strokeWidth={2.1} style={{ opacity: 0.75 }} />
            <span className="text-[0.95rem] font-medium">View profile</span>
          </button>
          <button
            className="profile-drawer-link flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left w-full tap-target"
            style={{ color: COLORS.text, background: COLORS.card, border: `1px solid ${COLORS.text}0d` }}
          >
            <Settings size={19} strokeWidth={2.1} style={{ opacity: 0.75 }} />
            <span className="text-[0.95rem] font-medium">Settings</span>
          </button>
          <button
            className="profile-drawer-link flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left w-full tap-target"
            style={{ color: COLORS.primary, background: "rgba(201,108,74,0.08)", border: `1px solid ${COLORS.primary}22` }}
          >
            <LogOut size={19} strokeWidth={2.1} />
            <span className="text-[0.95rem] font-medium">Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}


function WelcomeHero({ onContinue }) {
  return (
    <Reveal>
      <div
        className="relative overflow-hidden rounded-[32px] px-7 sm:px-12 py-9 sm:py-14"
        style={{ background: COLORS.card, boxShadow: "0 12px 36px rgba(58,46,46,0.1)", border: `1px solid ${COLORS.text}0d` }}
      >
        {/* dot texture, same treatment as landing hero */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(${COLORS.text}10 1.4px, transparent 1.4px)`,
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(to right, black, transparent 75%)",
          }}
        />

        {/* decorative floating icons */}
        <FloatBadge top="6%" right="6%" rotate={-8} delay={0.1} size={58} ring={COLORS.primary}>
          <Trophy size={24} color={COLORS.primary} />
        </FloatBadge>
        <FloatBadge top="48%" right="-2%" rotate={10} delay={0.7} size={50} ring={COLORS.accent}>
          <Star size={20} color={COLORS.accent} />
        </FloatBadge>
        <FloatBadge bottom="8%" right="16%" rotate={6} delay={0.4} size={54} ring={COLORS.secondary}>
          <BookOpen size={22} color={COLORS.secondary} />
        </FloatBadge>
        <FloatBadge bottom="-6%" right="38%" rotate={-12} delay={1.0} size={44} ring={COLORS.primary}>
          <Award size={18} color={COLORS.primary} />
        </FloatBadge>

        {/* handwritten day sticker, taped onto the card like a notebook label */}
        <div
          className="day-sticker absolute top-5 left-5 sm:top-7 sm:left-8 z-10"
          style={{ transform: "rotate(-7deg)" }}
        >
          <div
            style={{
              background: COLORS.accent,
              color: "#3A2E2E",
              boxShadow: "0 6px 16px rgba(58,46,46,0.18)",
            }}
            className="px-4 py-1.5 rounded-lg relative"
          >
            <span style={{ fontFamily: "Caveat, cursive" }} className="text-[1.5rem] sm:text-[1.7rem] font-bold leading-none">
              DAY 12/30
            </span>
            {/* little tape strip */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-9 h-3.5 rounded-sm"
              style={{ background: "rgba(248,244,233,0.75)", transform: "translateX(-50%) rotate(-3deg)" }}
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[560px] mt-10 sm:mt-8">
          <span
            style={{ color: COLORS.secondary }}
            className="text-[0.82rem] font-bold tracking-[0.12em] uppercase"
          >
            Your dashboard
          </span>
          <h1
            style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
            className="text-[2.1rem] sm:text-[2.7rem] leading-[1.08] font-semibold tracking-tight mt-2"
          >
            Welcome Back,{" "}
            <span className="relative inline-block">
              <span style={{ color: COLORS.primary }}>Harish</span>
              <Squiggle width={140} className="absolute left-0 -bottom-1.5" color={COLORS.accent} />
            </span>
          </h1>
          <p style={{ color: COLORS.text }} className="mt-5 text-[1.02rem] leading-relaxed opacity-75 max-w-[440px]">
            Continue your learning journey and unlock your first achievement.
          </p>
          <p style={{ color: COLORS.text }} className="mt-2.5 text-[0.78rem] font-medium opacity-40 tracking-wide">
            Built publicly • Day 12/30
          </p>
          <button className="btn-primary mt-8 text-[1rem] group tap-target" onClick={onContinue}>
            Continue Learning
            <ArrowRight size={18} className="btn-arrow" />
          </button>
        </div>
      </div>
    </Reveal>
  );
}

/* =================================================================
   PROGRESS CARD — placeholders only, no fake values
==================================================================*/
function ProgressCard() {
  const stats = [
    { label: "Level", icon: Star, color: COLORS.accent },
    { label: "XP", icon: Sparkles, color: COLORS.primary },
    { label: "Streak", icon: Flame, color: COLORS.secondary },
  ];
  return (
    <Reveal delay={80}>
      <div
        className="rounded-[28px] p-7 sm:p-8 h-full"
        style={{ background: COLORS.card, boxShadow: "0 4px 18px rgba(58,46,46,0.07)", border: `1px solid ${COLORS.text}0d` }}
      >
        <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.2rem] font-semibold mb-1">
          Your progress
        </h3>
        <p style={{ color: COLORS.text }} className="text-[0.85rem] opacity-55 mb-6">
          Your progress will appear here.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="progress-stat flex flex-col items-center text-center py-5 px-2 rounded-2xl"
              style={{ background: COLORS.bg, border: `1.5px dashed ${COLORS.text}22` }}
            >
              <s.icon size={20} color={s.color} className="mb-2.5" strokeOpacity={0.85} />
              <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.3rem] font-semibold opacity-40">
                —
              </span>
              <span style={{ color: COLORS.text }} className="text-[0.74rem] font-medium opacity-55 mt-1 uppercase tracking-wide">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* =================================================================
   FIRST MISSION CARD
==================================================================*/
function MissionCard({ onStart }) {
  return (
    <Reveal delay={140}>
      <div
        className="rounded-[28px] p-7 sm:p-8 h-full flex flex-col"
        style={{ background: COLORS.primary, boxShadow: "0 14px 32px rgba(201,108,74,0.3)" }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: "rgba(255,248,239,0.18)" }}
        >
          <Target size={26} color="#FFF8EF" />
        </div>
        <h3 style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }} className="text-[1.3rem] font-semibold mb-2.5">
          Your First Mission
        </h3>
        <p className="text-[0.95rem] leading-relaxed mb-7 flex-1" style={{ color: "#FFF8EF", opacity: 0.88 }}>
          Begin Day 12 and continue your SIH learning journey.
        </p>
        <button className="btn-light w-full justify-center text-[0.97rem] group tap-target" onClick={onStart}>
          Start Mission
          <ArrowRight size={17} className="btn-arrow" />
        </button>
      </div>
    </Reveal>
  );
}

/* =================================================================
   ACHIEVEMENTS — locked, same hatch-pattern treatment as landing page
==================================================================*/
const ACHIEVEMENTS = [
  { icon: Target, title: "Quiz Master" },
  { icon: BookOpen, title: "Daily Learner" },
  { icon: Flame, title: "Streak Champion" },
];

function AchievementsSection({ achievementDone }) {
  const unlockedCount = achievementDone ? 1 : 0;
  return (
    <Reveal delay={60}>
      <div
        className="rounded-[28px] p-7 sm:p-9"
        style={{ background: COLORS.card, boxShadow: "0 4px 18px rgba(58,46,46,0.07)", border: `1px solid ${COLORS.text}0d` }}
      >
        <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.3rem] font-semibold">
            Achievements
          </h3>
          <span
            style={{ color: COLORS.secondary, background: `${COLORS.secondary}1A` }}
            className="text-[0.78rem] font-semibold px-3 py-1 rounded-full"
          >
            {unlockedCount} unlocked
          </span>
        </div>
        <p style={{ color: COLORS.text }} className="text-[0.92rem] opacity-60 mb-7">
          {achievementDone ? "You unlocked Daily Learner on Day 12!" : "Complete activities to unlock achievements."}
        </p>

        <div className="grid sm:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((a, idx) => {
            const isUnlocked = achievementDone && idx === 1; // "Daily Learner"
            return (
              <div
                key={a.title}
                className="achievement-tile relative p-6 rounded-[22px] text-center flex flex-col items-center"
                style={{
                  background: isUnlocked
                    ? `linear-gradient(135deg, ${COLORS.secondary}12, ${COLORS.accent}0A)`
                    : `repeating-linear-gradient(135deg, ${COLORS.bg}, ${COLORS.bg} 10px, #F0E9DA 10px, #F0E9DA 11px)`,
                  border: isUnlocked
                    ? `1.5px solid ${COLORS.secondary}38`
                    : `1.5px dashed ${COLORS.text}30`,
                }}
              >
                <div
                  className="absolute top-4 right-4 flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.68rem] font-semibold"
                  style={{
                    background: isUnlocked ? `${COLORS.secondary}18` : `${COLORS.text}0F`,
                    color: isUnlocked ? COLORS.secondary : COLORS.text,
                  }}
                >
                  {isUnlocked ? <CheckCircle2 size={10} /> : <Lock size={10} />}
                </div>
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mt-1"
                  style={{
                    background: isUnlocked ? COLORS.secondary : COLORS.card,
                    border: `2px solid ${isUnlocked ? COLORS.secondary : COLORS.text + "1c"}`,
                    boxShadow: isUnlocked ? `0 6px 18px ${COLORS.secondary}35` : "none",
                  }}
                >
                  {isUnlocked
                    ? <span className="text-[1.5rem]">🔓</span>
                    : <a.icon size={26} color={COLORS.text} strokeOpacity={0.4} />}
                </div>
                <span
                  style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
                  className={`text-[0.98rem] font-semibold ${isUnlocked ? "opacity-90" : "opacity-75"}`}
                >
                  {a.title}
                </span>
                {isUnlocked && (
                  <span style={{ color: COLORS.secondary }} className="text-[0.72rem] font-semibold mt-1 opacity-75">
                    ✓ Unlocked
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

/* =================================================================
   LEARNING JOURNEY — horizontal roadmap (vertical on mobile)
==================================================================*/
const JOURNEY = [
  { icon: Map, label: "Start" },
  { icon: Target, label: "Mission" },
  { icon: Swords, label: "Quiz" },
  { icon: Medal, label: "Achievement" },
  { icon: Trophy, label: "Leaderboard" },
];

function JourneySection() {
  return (
    <Reveal delay={100}>
      <div
        className="rounded-[28px] p-7 sm:p-10"
        style={{ background: "rgba(217,164,65,0.1)", border: `1px solid ${COLORS.text}0d` }}
      >
        <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.3rem] font-semibold mb-1.5">
          Your learning journey
        </h3>
        <p style={{ color: COLORS.text }} className="text-[0.92rem] opacity-60 mb-9">
          Here's the path ahead — one step unlocks the next.
        </p>

        {/* Desktop: horizontal roadmap */}
        <div className="hidden sm:flex items-start justify-between relative">
          <div
            className="absolute top-[28px] left-[6%] right-[6%] h-[2px]"
            style={{
              backgroundImage: `repeating-linear-gradient(to right, ${COLORS.text}38 0, ${COLORS.text}38 8px, transparent 8px, transparent 16px)`,
            }}
          />
          {JOURNEY.map((step, i) => (
            <div key={step.label} className="relative flex flex-col items-center flex-1 px-1">
              <div
                className="journey-node relative w-14 h-14 rounded-full flex items-center justify-center z-10 mb-3"
                style={{
                  background: i === 0 ? COLORS.primary : COLORS.card,
                  border: `2.5px solid ${i === 0 ? COLORS.primary : COLORS.text + "30"}`,
                  boxShadow: i === 0 ? "0 8px 20px rgba(201,108,74,0.35)" : "0 4px 10px rgba(58,46,46,0.06)",
                }}
              >
                <step.icon size={20} color={i === 0 ? "#FFF8EF" : COLORS.text} strokeOpacity={i === 0 ? 1 : 0.55} />
              </div>
              <span
                style={{ color: COLORS.text, opacity: i === 0 ? 0.9 : 0.6 }}
                className="text-[0.84rem] font-semibold text-center"
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile: vertical roadmap */}
        <div className="sm:hidden flex flex-col gap-0">
          {JOURNEY.map((step, i) => (
            <div key={step.label} className="flex items-center gap-4 relative">
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center z-10"
                  style={{
                    background: i === 0 ? COLORS.primary : COLORS.card,
                    border: `2.5px solid ${i === 0 ? COLORS.primary : COLORS.text + "30"}`,
                  }}
                >
                  <step.icon size={18} color={i === 0 ? "#FFF8EF" : COLORS.text} strokeOpacity={i === 0 ? 1 : 0.55} />
                </div>
                {i < JOURNEY.length - 1 && (
                  <div
                    className="w-[2px] h-9"
                    style={{
                      backgroundImage: `repeating-linear-gradient(to bottom, ${COLORS.text}38 0, ${COLORS.text}38 6px, transparent 6px, transparent 12px)`,
                    }}
                  />
                )}
              </div>
              <span
                style={{ color: COLORS.text, opacity: i === 0 ? 0.9 : 0.6 }}
                className="text-[0.92rem] font-semibold pb-9"
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* =================================================================
   LOADING SCREEN — brief transitional screen, landing → dashboard
==================================================================*/
function LoadingScreen({ visible }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // animate progress bar from 0% to 100% over ~1.7s
    const start = Date.now();
    const duration = 1700;
    let raf;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: COLORS.bg,
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(1.02)",
        transition: "opacity 0.45s cubic-bezier(.22,1,.36,1), transform 0.45s cubic-bezier(.22,1,.36,1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="flex flex-col items-center px-6 max-w-[360px] text-center">
        <span
          style={{ color: COLORS.primary, fontFamily: "Fraunces, serif" }}
          className="text-[1.7rem] font-semibold tracking-tight"
        >
          DAY 12 / 30
        </span>
        <span style={{ color: COLORS.text }} className="text-[0.92rem] font-medium opacity-65 mt-2">
          30 Day 30 SIH Solutions Series 🤞
        </span>
        <div
          className="w-full h-1.5 rounded-full overflow-hidden mt-7"
          style={{ background: `${COLORS.text}14` }}
        >
          <div
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
              transition: "width 0.1s linear",
            }}
            className="h-full rounded-full"
          />
        </div>
        <span style={{ color: COLORS.text }} className="text-[0.82rem] opacity-50 mt-4">
          Preparing your learning journey...
        </span>
      </div>
    </div>
  );
}

/* =================================================================
   PAGE TRANSITION WRAPPER — crossfade + slide on page switch
==================================================================*/
function PageTransition({ children, pageKey }) {
  const [displayKey, setDisplayKey] = useState(pageKey);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [phase, setPhase] = useState("idle"); // "idle" | "exit" | "enter"

  useEffect(() => {
    if (pageKey === displayKey) return;
    setPhase("exit");
    const t = setTimeout(() => {
      setDisplayKey(pageKey);
      setDisplayChildren(children);
      setPhase("enter");
      setTimeout(() => setPhase("idle"), 400);
    }, 180);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey]);

  // keep children in sync when same page re-renders
  useEffect(() => {
    if (phase === "idle") setDisplayChildren(children);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children]);

  const style = {
    opacity: phase === "exit" ? 0 : 1,
    transform: phase === "exit" ? "translateY(10px)" : phase === "enter" ? "translateY(6px)" : "translateY(0)",
    transition: phase === "exit"
      ? "opacity 0.18s ease, transform 0.18s ease"
      : "opacity 0.38s cubic-bezier(.22,1,.36,1), transform 0.38s cubic-bezier(.22,1,.36,1)",
  };

  return (
    <div style={style}>
      {displayChildren}
    </div>
  );
}

/* =================================================================
   DASHBOARD PAGE — main overview (default view)
==================================================================*/
function DashboardPage({ onContinue, quizDone, achievementDone }) {
  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <WelcomeHero onContinue={onContinue} />

      <Reveal delay={40}>
        <div
          className="flex items-center gap-4 px-6 py-4 rounded-2xl flex-wrap"
          style={{
            background: COLORS.card,
            border: `1.5px dashed ${COLORS.text}26`,
            boxShadow: "0 4px 16px rgba(58,46,46,0.06)",
          }}
        >
          <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold whitespace-nowrap">
            Day 12 of 30 completed
          </span>
          <div className="flex-1 min-w-[120px] h-2 rounded-full overflow-hidden" style={{ background: `${COLORS.text}14` }}>
            <div
              style={{ width: "40%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
              className="h-full rounded-full"
            />
          </div>
          <span style={{ color: COLORS.text }} className="text-[0.82rem] opacity-55 font-medium whitespace-nowrap">
            40% of the series
          </span>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-6 sm:gap-7">
        <ProgressCard />
        <MissionCard onStart={onContinue} />
      </div>

      <AchievementsSection achievementDone={achievementDone} />
      <JourneySection />

      <Reveal delay={160}>
        <p style={{ color: COLORS.text }} className="text-center text-[0.85rem] opacity-45 pb-2">
          Achievements will unlock as you learn.
        </p>
      </Reveal>

      <Reveal delay={200}>
        <footer
          className="mt-2 pt-7 pb-2 text-center"
          style={{ borderTop: `1px solid ${COLORS.text}14` }}
        >
          <p style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold opacity-80">
            Day 12 / 30 • 30 Day 30 SIH Solutions Series 🤞
          </p>
          <p style={{ color: COLORS.text }} className="text-[0.82rem] opacity-55 mt-1.5">
            Built and shared publicly by Harish Kumar.
          </p>
          <p style={{ color: COLORS.text }} className="text-[0.82rem] opacity-45 mt-0.5">
            Learning one SIH solution every day.
          </p>
          <div className="flex items-center justify-center gap-2.5 mt-4">
            <span
              style={{
                color: COLORS.primary,
                background: "rgba(201,108,74,0.1)",
                border: `1px solid ${COLORS.primary}33`,
                fontFamily: "Fraunces, serif",
              }}
              className="text-[0.74rem] font-semibold px-3 py-1 rounded-full"
            >
              Day 12
            </span>
            <span
              style={{
                color: COLORS.secondary,
                background: "rgba(107,122,70,0.12)",
                border: `1px solid ${COLORS.secondary}33`,
                fontFamily: "Fraunces, serif",
              }}
              className="text-[0.74rem] font-semibold px-3 py-1 rounded-full"
            >
              SIH Series
            </span>
          </div>
        </footer>
      </Reveal>
    </div>
  );
}

/* =================================================================
   MISSION CONTENT — Day 12 Learning Sections (Phase 8)
==================================================================*/
const MISSION_CONTENT = [
  {
    id: 1,
    title: "What is Gamification?",
    icon: Sparkles,
    color: COLORS.primary,
    summary: "Gamification means applying game mechanics — points, badges, challenges, and progress bars — to real-world learning activities. It turns ordinary tasks into engaging experiences.",
    points: [
      "Rewards trigger dopamine, making learning feel enjoyable rather than a chore.",
      "Progress indicators (like progress bars) give learners a clear sense of advancement.",
      "Immediate feedback helps students know what they understand and what needs work.",
    ],
  },
  {
    id: 2,
    title: "Why Rewards Improve Learning",
    icon: Trophy,
    color: COLORS.accent,
    summary: "Well-designed rewards reinforce positive behavior. In education, rewards shift the focus from fear of failure to excitement about achievement.",
    points: [
      "Intrinsic rewards (curiosity, mastery) build long-term learning habits.",
      "Extrinsic rewards (badges, completions) provide short-term motivation to get started.",
      "The combination of both creates a self-sustaining learning loop.",
    ],
  },
  {
    id: 3,
    title: "Importance of Learning Streaks",
    icon: Flame,
    color: COLORS.secondary,
    summary: "A streak is a count of consecutive days you complete a learning activity. Even a 2-day streak is psychologically significant — it creates a chain worth protecting.",
    points: [
      "Streaks leverage the 'loss aversion' principle — people hate breaking a chain more than they love gaining one.",
      "Daily habits compound. 30 days of consistent learning outperforms a single cramming session.",
      "Streak recovery mechanics (like grace days) reduce dropout when a day is missed.",
    ],
  },
  {
    id: 4,
    title: "Achievements and Motivation",
    icon: Award,
    color: COLORS.secondary,
    summary: "Achievements are visible proof of growth. Unlocking a badge tells your brain: 'You did something real.' That feeling is worth designing for.",
    points: [
      "Achievement systems create milestone moments that keep learners engaged over long programs.",
      "Visible badges act as social signals — sharing them builds accountability.",
      "Well-designed achievements are earned through effort, not just time spent.",
    ],
  },
];

/* =================================================================
   MISSIONS PAGE — same design language, real navigation target
==================================================================*/
const UPCOMING_MISSIONS = [
  { day: "Day 13", icon: BookOpen },
  { day: "Day 14", icon: Swords },
  { day: "Day 15", icon: Flame },
];

const MISSION_STEPS = [
  { icon: BookOpen, label: "Read" },
  { icon: Sparkles, label: "Learn" },
  { icon: Swords, label: "Complete Quiz" },
];

function MissionsPage({ onBack, onStartMission, missionDone, onMissionStart }) {
  const [expanded, setExpanded] = useState(null);

  function handleStart() {
    if (onMissionStart) onMissionStart();
    onStartMission();
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      <Reveal>
        <button
          onClick={onBack}
          className="missions-back inline-flex items-center gap-2 px-1 py-2 -ml-1 tap-target"
          style={{ color: COLORS.text }}
        >
          <ArrowLeft size={18} className="back-arrow" />
          <span className="text-[0.92rem] font-semibold opacity-70">Back to dashboard</span>
        </button>
      </Reveal>

      {/* PAGE HEADER */}
      <Reveal delay={20}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.9rem] sm:text-[2.3rem] leading-[1.1] font-semibold tracking-tight">
              My Missions
            </h1>
            <p style={{ color: COLORS.text }} className="mt-2 text-[0.98rem] leading-relaxed opacity-65 max-w-[460px]">
              Small steps every day create great learning journeys.
            </p>
          </div>
          <span style={{ color: COLORS.primary, background: "rgba(201,108,74,0.12)", border: `1px solid ${COLORS.primary}33`, fontFamily: "Fraunces, serif" }}
            className="inline-flex items-center text-[0.78rem] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">
            DAY 12 / 30
          </span>
        </div>
      </Reveal>

      {/* TODAY'S MISSION HERO */}
      <Reveal delay={60}>
        <div className="relative overflow-hidden rounded-[32px] px-7 sm:px-12 py-9 sm:py-14"
          style={{ background: COLORS.card, boxShadow: "0 12px 36px rgba(58,46,46,0.1)", border: `1px solid ${COLORS.text}0d` }}>
          <div aria-hidden className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: `radial-gradient(${COLORS.text}10 1.4px, transparent 1.4px)`, backgroundSize: "24px 24px", maskImage: "linear-gradient(to right, black, transparent 75%)" }} />
          <FloatBadge top="6%" right="6%" rotate={-8} delay={0.1} size={58} ring={COLORS.primary}><BookOpen size={24} color={COLORS.primary} /></FloatBadge>
          <FloatBadge top="48%" right="-2%" rotate={10} delay={0.7} size={50} ring={COLORS.accent}><Trophy size={20} color={COLORS.accent} /></FloatBadge>
          <FloatBadge bottom="8%" right="16%" rotate={6} delay={0.4} size={54} ring={COLORS.secondary}><Target size={22} color={COLORS.secondary} /></FloatBadge>

          <div className="relative z-10 max-w-[560px]">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[0.75rem] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5"
                style={{ background: missionDone ? `${COLORS.secondary}18` : `${COLORS.accent}18`, color: missionDone ? COLORS.secondary : COLORS.accent, border: `1px solid ${missionDone ? COLORS.secondary : COLORS.accent}35` }}>
                {missionDone ? <CheckCircle2 size={11} /> : <Flame size={11} />}
                {missionDone ? "Completed" : "In Progress"}
              </span>
              <span style={{ color: COLORS.secondary }} className="text-[0.82rem] font-bold tracking-[0.12em] uppercase opacity-70">Today's mission</span>
            </div>
            <h2 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.9rem] sm:text-[2.4rem] leading-[1.1] font-semibold tracking-tight mt-1">
              Introduction to Gamified Learning
            </h2>
            <p style={{ color: COLORS.text }} className="mt-4 text-[1.02rem] leading-relaxed opacity-75 max-w-[460px]">
              Discover how game mechanics — rewards, streaks, and achievements — transform the way people learn.
            </p>
            <div className="flex items-center gap-3 flex-wrap mt-6">
              {[{ icon: Tag, label: "Gamification", c: COLORS.secondary }, { icon: Clock, label: "20–30 min", c: COLORS.primary }, { icon: BarChart3, label: "Beginner", c: COLORS.accent }].map(({ icon: Icon, label, c }) => (
                <span key={label} className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium px-3 py-1.5 rounded-full" style={{ background: COLORS.bg, color: COLORS.text, opacity: 0.75 }}>
                  <Icon size={13} color={c} /> {label}
                </span>
              ))}
            </div>
            <button className="btn-primary mt-8 text-[1rem] group tap-target" onClick={handleStart}>
              {missionDone ? "Retake Quiz" : "Start Mission"}
              <ArrowRight size={18} className="btn-arrow" />
            </button>
          </div>
        </div>
      </Reveal>

      {/* ── LEARNING CONTENT SECTIONS ── */}
      <Reveal delay={80}>
        <div className="rounded-[28px] p-7 sm:p-9"
          style={{ background: COLORS.card, boxShadow: "0 4px 18px rgba(58,46,46,0.07)", border: `1px solid ${COLORS.text}0d` }}>
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.2rem] font-semibold mb-1.5">Today's Content</h3>
          <p style={{ color: COLORS.text }} className="text-[0.88rem] opacity-55 mb-6">Read each section before taking the quiz.</p>
          <div className="flex flex-col gap-4">
            {MISSION_CONTENT.map((section) => {
              const isOpen = expanded === section.id;
              const Icon = section.icon;
              return (
                <div key={section.id} className="rounded-[20px] overflow-hidden"
                  style={{ border: `1.5px solid ${isOpen ? section.color + "40" : COLORS.text + "12"}`, background: isOpen ? `${section.color}07` : COLORS.bg, transition: "border-color 0.25s ease, background 0.25s ease" }}>
                  <button className="w-full text-left px-5 py-4 sm:py-5 flex items-center gap-4 tap-target" onClick={() => setExpanded(isOpen ? null : section.id)}>
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${section.color}18` }}>
                      <Icon size={18} color={section.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span style={{ color: section.color, fontFamily: "Fraunces, serif" }} className="text-[1rem] font-semibold block">{section.title}</span>
                      {!isOpen && <p style={{ color: COLORS.text }} className="text-[0.8rem] opacity-50 mt-0.5">Tap to read</p>}
                    </div>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${section.color}14`, transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.28s cubic-bezier(.22,1,.36,1)" }}>
                      <ChevronRight size={15} color={section.color} />
                    </div>
                  </button>
                  <div style={{ maxHeight: isOpen ? "600px" : "0px", overflow: "hidden", transition: "max-height 0.4s cubic-bezier(.22,1,.36,1)" }}>
                    <div className="px-5 pb-6 pt-1">
                      <p style={{ color: COLORS.text }} className="text-[0.95rem] leading-[1.68] opacity-80 mb-5">{section.summary}</p>
                      <div className="flex flex-col gap-3">
                        {section.points.map((point, pi) => (
                          <div key={pi} className="flex items-start gap-3 px-4 py-3.5 rounded-[14px]"
                            style={{ background: `${section.color}0C`, border: `1px solid ${section.color}1E` }}>
                            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: section.color }}>
                              <span style={{ color: "#FFF8EF", fontSize: "0.6rem", fontWeight: 700 }}>{pi + 1}</span>
                            </div>
                            <p style={{ color: COLORS.text }} className="text-[0.9rem] leading-[1.6] opacity-80">{point}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* MISSION STEPS */}
      <Reveal delay={100}>
        <div className="rounded-[28px] p-7 sm:p-10" style={{ background: "rgba(217,164,65,0.1)", border: `1px solid ${COLORS.text}0d` }}>
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.3rem] font-semibold mb-1.5">Mission steps</h3>
          <p style={{ color: COLORS.text }} className="text-[0.92rem] opacity-60 mb-9">Complete each step to finish today's mission.</p>
          <div className="hidden sm:flex items-start justify-between relative">
            <div className="absolute top-[28px] left-[10%] right-[10%] h-[2px]"
              style={{ backgroundImage: `repeating-linear-gradient(to right, ${COLORS.text}38 0, ${COLORS.text}38 8px, transparent 8px, transparent 16px)` }} />
            {MISSION_STEPS.map((step, i) => {
              const done = missionDone && i < 2;
              const active = !missionDone && i === 0;
              return (
                <div key={step.label} className="relative flex flex-col items-center flex-1 px-1">
                  <div className="journey-node relative w-14 h-14 rounded-full flex items-center justify-center z-10 mb-3"
                    style={{ background: done ? COLORS.secondary : active ? COLORS.primary : COLORS.card, border: `2.5px solid ${done ? COLORS.secondary : active ? COLORS.primary : COLORS.text + "30"}`, boxShadow: done ? "0 8px 20px rgba(107,122,70,0.30)" : active ? "0 8px 20px rgba(201,108,74,0.35)" : "none" }}>
                    {done ? <CheckCircle2 size={20} color="#FFF8EF" /> : <step.icon size={20} color={active ? "#FFF8EF" : COLORS.text} strokeOpacity={active ? 1 : 0.55} />}
                  </div>
                  <span style={{ color: COLORS.text, opacity: done || active ? 0.9 : 0.55 }} className="text-[0.84rem] font-semibold text-center">
                    {done ? "✓ " : ""}{step.label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="sm:hidden flex flex-col gap-0">
            {MISSION_STEPS.map((step, i) => {
              const done = missionDone && i < 2;
              const active = !missionDone && i === 0;
              return (
                <div key={step.label} className="flex items-center gap-4 relative">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center z-10"
                      style={{ background: done ? COLORS.secondary : active ? COLORS.primary : COLORS.card, border: `2.5px solid ${done ? COLORS.secondary : active ? COLORS.primary : COLORS.text + "30"}` }}>
                      {done ? <CheckCircle2 size={18} color="#FFF8EF" /> : <step.icon size={18} color={active ? "#FFF8EF" : COLORS.text} strokeOpacity={active ? 1 : 0.55} />}
                    </div>
                    {i < MISSION_STEPS.length - 1 && (
                      <div className="w-[2px] h-9"
                        style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${COLORS.text}38 0, ${COLORS.text}38 6px, transparent 6px, transparent 12px)` }} />
                    )}
                  </div>
                  <span style={{ color: COLORS.text, opacity: done || active ? 0.9 : 0.6 }} className="text-[0.92rem] font-semibold pb-9">
                    {done ? "✓ " : ""}{step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* SERIES PROGRESS */}
      <Reveal delay={130}>
        <div className="flex items-center gap-4 px-6 py-4 rounded-2xl flex-wrap"
          style={{ background: COLORS.card, border: `1.5px dashed ${COLORS.text}26`, boxShadow: "0 4px 16px rgba(58,46,46,0.06)" }}>
          <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold whitespace-nowrap">Day 12 of 30</span>
          <div className="flex-1 min-w-[120px] h-2 rounded-full overflow-hidden" style={{ background: `${COLORS.text}14` }}>
            <div style={{ width: "40%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }} className="h-full rounded-full" />
          </div>
          <span style={{ color: COLORS.text }} className="text-[0.82rem] opacity-55 font-medium whitespace-nowrap">40% complete</span>
        </div>
      </Reveal>

      {/* UPCOMING */}
      <Reveal delay={150}>
        <div className="rounded-[28px] p-7" style={{ background: COLORS.card, border: `1px solid ${COLORS.text}0d`, boxShadow: "0 4px 14px rgba(58,46,46,0.06)" }}>
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.1rem] font-semibold mb-5">Coming up in the series</h3>
          <div className="flex flex-col gap-3">
            {UPCOMING_MISSIONS.map(({ day, icon: Icon }) => (
              <div key={day} className="flex items-center gap-4 p-4 rounded-[16px]"
                style={{ background: `repeating-linear-gradient(135deg, ${COLORS.bg}, ${COLORS.bg} 10px, #F0E9DA 10px, #F0E9DA 11px)`, border: `1.5px dashed ${COLORS.text}22` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: COLORS.card, border: `1.5px solid ${COLORS.text}18` }}>
                  <Icon size={17} color={COLORS.text} strokeOpacity={0.35} />
                </div>
                <span style={{ color: COLORS.text }} className="text-[0.92rem] font-semibold opacity-45">{day} Challenge</span>
                <div className="ml-auto"><Lock size={14} color={COLORS.text} strokeOpacity={0.3} /></div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* =================================================================
   CONFETTI CANVAS — subtle celebratory particles
==================================================================*/
function ConfettiCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const PALETTE = [COLORS.primary, COLORS.accent, COLORS.secondary, "#FFF8EF", "#D9A441"];
    const particles = Array.from({ length: 52 }, () => ({
      x: Math.random() * canvas.width,
      y: -12 - Math.random() * 120,
      w: 6 + Math.random() * 8,
      h: 3 + Math.random() * 5,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      rot: Math.random() * Math.PI * 2,
      rotV: (Math.random() - 0.5) * 0.12,
      vx: (Math.random() - 0.5) * 1.2,
      vy: 1.4 + Math.random() * 2.2,
      opacity: 0.72 + Math.random() * 0.28,
    }));
    let raf;
    let done = false;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let allGone = true;
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.rotV;
        if (p.y < canvas.height + 20) allGone = false;
        ctx.save();
        ctx.globalAlpha = p.opacity * Math.max(0, 1 - p.y / canvas.height);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.restore();
      });
      if (!allGone && !done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const timeout = setTimeout(() => { done = true; cancelAnimationFrame(raf); }, 5200);
    return () => { cancelAnimationFrame(raf); clearTimeout(timeout); };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", borderRadius: "inherit",
      }}
    />
  );
}

/* =================================================================
   BADGE UNLOCK ANIMATION
==================================================================*/
function BadgeUnlock({ children }) {
  const [popped, setPopped] = useState(false);
  useEffect(() => { const t = setTimeout(() => setPopped(true), 220); return () => clearTimeout(t); }, []);
  return (
    <div
      style={{
        transform: popped ? "scale(1) rotate(-2deg)" : "scale(0.52) rotate(-12deg)",
        opacity: popped ? 1 : 0,
        transition: "transform 0.68s cubic-bezier(.34,1.56,.64,1), opacity 0.42s ease",
        filter: popped ? `drop-shadow(0 0 22px ${COLORS.accent}50)` : "none",
      }}
    >
      {children}
    </div>
  );
}

/* animated progress fill */
function ProgressFill({ pct }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(pct), 80); return () => clearTimeout(t); }, [pct]);
  return (
    <div
      style={{
        width: `${width}%`,
        background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
        transition: "width 1.1s cubic-bezier(.22,1,.36,1)",
        height: "100%", borderRadius: "9999px",
      }}
    />
  );
}

/* =================================================================
   JOURNEY STEPS — Day 12 completed path
==================================================================*/
const JOURNEY_STEPS_D12 = [
  { icon: Target,   label: "Mission",     done: true  },
  { icon: Swords,   label: "Quiz",        done: true  },
  { icon: BookOpen, label: "Achievement", done: true  },
  { icon: Star,     label: "Day 13",      done: false },
];

/* =================================================================
   COMPLETION SCREEN — Phase 5 full implementation
==================================================================*/
function CompletionScreen({ onDashboard, onGoProfile, finalAnswers }) {
  const score = finalAnswers
    ? finalAnswers.reduce((acc, ans, i) => acc + (ans === QUIZ_QUESTIONS[i].correct ? 1 : 0), 0)
    : QUIZ_QUESTIONS.length;
  const total = QUIZ_QUESTIONS.length;
  const pct   = Math.round((score / total) * 100);
  const perfect = score === total;

  const [showReview, setShowReview] = useState(false);
  const [barWidth, setBarWidth]     = useState(0);
  const [achieveVisible, setAchieveVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBarWidth(pct), 250);
    const t2 = setTimeout(() => setAchieveVisible(true), 700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pct]);

  return (
    <div className="flex flex-col gap-6 sm:gap-7">

      {/* ── BACK BUTTON ── */}
      <Reveal>
        <button onClick={onDashboard} className="missions-back inline-flex items-center gap-2 px-1 py-2 -ml-1 tap-target" style={{ color: COLORS.text }}>
          <ArrowLeft size={18} className="back-arrow" />
          <span className="text-[0.92rem] font-semibold opacity-70">Back to missions</span>
        </button>
      </Reveal>

      {/* ── COMPLETION HERO ── */}
      <Reveal delay={0}>
        <div className="relative overflow-hidden rounded-[32px] px-7 sm:px-12 py-10 sm:py-14 text-center"
          style={{ background: `linear-gradient(135deg, ${COLORS.secondary} 0%, #4E6230 100%)`, boxShadow: "0 18px 52px rgba(107,122,70,0.38)" }}>
          <div aria-hidden className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: `radial-gradient(rgba(255,248,239,0.12) 1.4px, transparent 1.4px)`, backgroundSize: "22px 22px" }} />
          <ConfettiCanvas />
          <div className="relative z-10">
            <div className="flex justify-center mb-5">
              <div style={{ background: "rgba(255,248,239,0.2)", border: "3px solid rgba(255,248,239,0.4)" }} className="w-20 h-20 rounded-full flex items-center justify-center">
                <CheckCircle2 size={40} color="#FFF8EF" />
              </div>
            </div>
            <h2 style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }} className="text-[2rem] sm:text-[2.4rem] font-semibold leading-[1.1]">
              Day 12 Successfully Completed!
            </h2>
            <p style={{ color: "rgba(255,248,239,0.78)" }} className="mt-3 text-[1rem] max-w-[420px] mx-auto leading-relaxed">
              You completed today's SIH learning challenge.
            </p>
            <div className="mt-8 mb-6">
              <div style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }} className="text-[3.5rem] sm:text-[4rem] font-semibold leading-none">
                {score}/{total}
              </div>
              <p style={{ color: "rgba(255,248,239,0.65)" }} className="text-[0.9rem] mt-1 font-medium">
                {perfect ? "Perfect score! 🎉" : `${pct}% correct`}
              </p>
              <div className="mx-auto max-w-[260px] h-2.5 rounded-full overflow-hidden mt-4" style={{ background: "rgba(255,248,239,0.2)" }}>
                <div style={{ width: `${barWidth}%`, background: COLORS.accent, height: "100%", borderRadius: "9999px", transition: "width 1.2s cubic-bezier(.22,1,.36,1)" }} />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-2">
              {["✓ Mission Complete", "✓ Quiz Complete", "✓ Achievement Unlocked"].map((label) => (
                <div key={label} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl"
                  style={{ background: "rgba(255,248,239,0.15)", backdropFilter: "blur(6px)" }}>
                  <span style={{ color: "rgba(255,248,239,0.92)" }} className="text-[0.84rem] font-semibold whitespace-nowrap">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── ACHIEVEMENT UNLOCK ── */}
      <Reveal delay={30}>
        <div className="rounded-[28px] p-6 sm:p-8 flex items-center gap-5"
          style={{ background: achieveVisible ? `linear-gradient(135deg, ${COLORS.secondary}14, ${COLORS.accent}0A)` : COLORS.card, border: `1.5px solid ${achieveVisible ? COLORS.secondary + "40" : COLORS.text + "12"}`, boxShadow: achieveVisible ? "0 8px 24px rgba(107,122,70,0.15)" : "none", transition: "all 0.6s cubic-bezier(.22,1,.36,1)" }}>
          <div style={{ background: achieveVisible ? COLORS.secondary : COLORS.bg, boxShadow: achieveVisible ? `0 8px 20px ${COLORS.secondary}40` : "none", transition: "all 0.6s cubic-bezier(.22,1,.36,1)", border: `2px solid ${achieveVisible ? COLORS.secondary : COLORS.text + "18"}` }}
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-[1.8rem]">🔓</div>
          <div>
            <span style={{ color: COLORS.secondary, opacity: achieveVisible ? 1 : 0, transition: "opacity 0.5s ease 0.4s" }}
              className="text-[0.75rem] font-bold uppercase tracking-wider block">Achievement Unlocked</span>
            <h4 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.2rem] font-semibold mt-0.5">Daily Learner</h4>
            <p style={{ color: COLORS.text }} className="text-[0.87rem] opacity-60 mt-0.5">Completed the Day 12 challenge.</p>
          </div>
        </div>
      </Reveal>

      {/* ── SCORE BREAKDOWN / ANSWER REVIEW ── */}
      {finalAnswers && finalAnswers.length === QUIZ_QUESTIONS.length && (
        <Reveal delay={50}>
          <div className="rounded-[28px] p-7 sm:p-9"
            style={{ background: COLORS.card, border: `1px solid ${COLORS.text}0d`, boxShadow: "0 4px 18px rgba(58,46,46,0.07)" }}>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.15rem] font-semibold">Your Results</h3>
              <button onClick={() => setShowReview((v) => !v)} className="text-[0.82rem] font-semibold px-3 py-1.5 rounded-full tap-target"
                style={{ color: COLORS.primary, background: "rgba(201,108,74,0.1)", border: `1px solid ${COLORS.primary}28` }}>
                {showReview ? "Hide answers" : "Review answers"}
              </button>
            </div>
            <div className="flex gap-2 flex-wrap mb-4">
              {QUIZ_QUESTIONS.map((q, i) => {
                const correct = finalAnswers[i] === q.correct;
                return (
                  <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-[0.8rem] font-bold"
                    style={{ background: correct ? `${COLORS.secondary}18` : `${COLORS.primary}14`, color: correct ? COLORS.secondary : COLORS.primary, border: `1.5px solid ${correct ? COLORS.secondary : COLORS.primary}40` }}>
                    {correct ? "✓" : "✗"}
                  </div>
                );
              })}
              <div className="ml-2 flex items-center gap-1">
                <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.1rem] font-semibold">{score}/{total}</span>
                <span style={{ color: COLORS.text }} className="text-[0.82rem] opacity-55">correct</span>
              </div>
            </div>
            <div style={{ maxHeight: showReview ? "2000px" : "0px", overflow: "hidden", transition: "max-height 0.5s cubic-bezier(.22,1,.36,1)" }}>
              <div className="flex flex-col gap-4 pt-2">
                {QUIZ_QUESTIONS.map((q, i) => {
                  const userAns = finalAnswers[i];
                  const correct = userAns === q.correct;
                  return (
                    <div key={i} className="rounded-[18px] p-5"
                      style={{ background: correct ? `${COLORS.secondary}0A` : `${COLORS.primary}08`, border: `1.5px solid ${correct ? COLORS.secondary : COLORS.primary}28` }}>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: correct ? COLORS.secondary : COLORS.primary }}>
                          {correct ? <CheckCircle2 size={13} color="#FFF8EF" /> : <X size={13} color="#FFF8EF" />}
                        </div>
                        <p style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.97rem] font-semibold leading-snug">{q.question}</p>
                      </div>
                      <div className="pl-9 flex flex-col gap-1.5">
                        {userAns !== q.correct && (
                          <p style={{ color: COLORS.primary }} className="text-[0.84rem] font-medium">Your answer: {q.options[userAns]}</p>
                        )}
                        <p style={{ color: COLORS.secondary }} className="text-[0.84rem] font-semibold">✓ Correct: {q.options[q.correct]}</p>
                        <p style={{ color: COLORS.text }} className="text-[0.82rem] opacity-60 mt-1 leading-relaxed italic">{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* ── JOURNEY TIMELINE ── */}
      <Reveal delay={80}>
        <div className="rounded-[28px] p-7 sm:p-10" style={{ background: "rgba(217,164,65,0.09)", border: `1px solid ${COLORS.text}0d` }}>
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.15rem] font-semibold mb-1.5">Today's Journey</h3>
          <p style={{ color: COLORS.text }} className="text-[0.88rem] opacity-55 mb-8">Every step completed on Day 12.</p>
          <div className="hidden sm:flex items-start justify-between relative">
            <div className="absolute top-[28px] left-[6%] right-[6%] h-[2px]"
              style={{ backgroundImage: `repeating-linear-gradient(to right, ${COLORS.text}30 0, ${COLORS.text}30 8px, transparent 8px, transparent 16px)` }} />
            {JOURNEY_STEPS_D12.map((step) => (
              <div key={step.label} className="relative flex flex-col items-center flex-1 px-1">
                <div className="journey-node relative w-14 h-14 rounded-full flex items-center justify-center z-10 mb-3"
                  style={{ background: step.done ? COLORS.secondary : COLORS.card, border: `2.5px solid ${step.done ? COLORS.secondary : COLORS.text + "28"}`, boxShadow: step.done ? "0 8px 20px rgba(107,122,70,0.30)" : "0 4px 10px rgba(58,46,46,0.06)" }}>
                  {step.done ? <CheckCircle2 size={20} color="#FFF8EF" /> : <step.icon size={20} color={COLORS.text} strokeOpacity={0.35} />}
                </div>
                <span style={{ color: COLORS.text, opacity: step.done ? 0.88 : 0.4 }} className="text-[0.82rem] font-semibold text-center">
                  {step.done ? "✓ " : ""}{step.label}
                </span>
              </div>
            ))}
          </div>
          <div className="sm:hidden flex flex-col gap-0">
            {JOURNEY_STEPS_D12.map((step, i) => (
              <div key={step.label} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center z-10"
                    style={{ background: step.done ? COLORS.secondary : COLORS.card, border: `2.5px solid ${step.done ? COLORS.secondary : COLORS.text + "28"}` }}>
                    {step.done ? <CheckCircle2 size={18} color="#FFF8EF" /> : <step.icon size={18} color={COLORS.text} strokeOpacity={0.35} />}
                  </div>
                  {i < JOURNEY_STEPS_D12.length - 1 && (
                    <div className="w-[2px] h-9"
                      style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${COLORS.text}30 0, ${COLORS.text}30 6px, transparent 6px, transparent 12px)` }} />
                  )}
                </div>
                <span style={{ color: COLORS.text, opacity: step.done ? 0.88 : 0.4 }} className="text-[0.92rem] font-semibold pb-9">
                  {step.done ? "✓ " : ""}{step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── CTA BUTTONS ── */}
      <Reveal delay={100}>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button className="btn-primary tap-target group flex-1 justify-center text-[1rem]" onClick={onDashboard}>
            <ArrowLeft size={17} />
            Return to Dashboard
          </button>
          <button className="btn-light tap-target group flex-1 justify-center text-[1rem]" onClick={onGoProfile || onDashboard}>
            <User size={17} color={COLORS.primary} />
            View Profile
          </button>
        </div>
      </Reveal>

      {/* ── SIGN-OFF ── */}
      <Reveal delay={130}>
        <div className="flex flex-col items-center text-center py-2">
          <p style={{ color: COLORS.text, fontFamily: "Caveat, cursive" }} className="text-[1.4rem] font-semibold opacity-50">
            Day 12 complete. See you on Day 13! 🤞
          </p>
          <p style={{ color: COLORS.text }} className="text-[0.8rem] opacity-32 mt-1.5 font-medium">
            30 Day 30 SIH Solutions Series · Built by Harish Kumar
          </p>
        </div>
      </Reveal>

    </div>
  );
}


/* =================================================================
   QUIZ DATA — Day 12: Introduction to Gamified Learning (Phase 8)
==================================================================*/
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is gamification?",
    options: [
      "Using rewards to improve learning",
      "A programming language",
      "A database system",
      "Computer hardware",
    ],
    correct: 0,
    explanation: "Gamification applies game-design elements — rewards, progress bars, badges — to non-game contexts like education to boost engagement.",
  },
  {
    id: 2,
    question: "What helps maintain learning consistency?",
    options: [
      "Streaks",
      "Errors",
      "Hardware",
      "Storage",
    ],
    correct: 0,
    explanation: "Daily streaks create a habit loop. The fear of breaking a streak is a powerful motivator that keeps learners coming back every day.",
  },
  {
    id: 3,
    question: "Achievements help students by:",
    options: [
      "Increasing motivation",
      "Reducing learning",
      "Removing progress",
      "Deleting scores",
    ],
    correct: 0,
    explanation: "Achievements give learners visible proof of growth. Unlocking a badge triggers a dopamine response that reinforces the desire to keep learning.",
  },
  {
    id: 4,
    question: "Daily missions encourage:",
    options: [
      "Regular learning",
      "System updates",
      "Coding errors",
      "Storage management",
    ],
    correct: 0,
    explanation: "Breaking a large goal into daily missions makes it feel achievable. Each completed mission reinforces the learner's identity as a consistent student.",
  },
  {
    id: 5,
    question: "Leaderboards are used for:",
    options: [
      "Friendly competition",
      "File storage",
      "Programming",
      "Networking",
    ],
    correct: 0,
    explanation: "Leaderboards create social accountability. Seeing your name ranked among peers encourages effort — but they work best when the gap isn't too large.",
  },
];

/* =================================================================
   QUIZ PAGE — full Quiz Arena implementation
==================================================================*/
function QuizPage({ onBack, onGoProfile, onQuizDone, initialDone }) {
  // phase: "hero" | "active" | "complete"
  const [phase, setPhase] = useState(initialDone ? "complete" : "hero");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]); // array of chosen option indices
  const [transitioning, setTransitioning] = useState(false);

  const totalQ = QUIZ_QUESTIONS.length;
  const progress = ((currentQ + (phase === "complete" ? 1 : 0)) / totalQ) * 100;
  const question = QUIZ_QUESTIONS[currentQ];

  function handleSelect(idx) {
    if (selected !== null || transitioning) return;
    setSelected(idx);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    if (currentQ < totalQ - 1) {
      setTransitioning(true);
      setTimeout(() => {
        setCurrentQ((q) => q + 1);
        setSelected(null);
        setTransitioning(false);
      }, 320);
    } else {
      // submit
      setTransitioning(true);
      setTimeout(() => {
        setPhase("complete");
        setTransitioning(false);
        if (onQuizDone) onQuizDone();
      }, 320);
    }
  }

  function handlePrev() {
    if (currentQ === 0 || transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentQ((q) => q - 1);
      setSelected(answers[currentQ - 1] ?? null);
      setAnswers((a) => a.slice(0, currentQ - 1));
      setTransitioning(false);
    }, 260);
  }

  const isLast = currentQ === totalQ - 1;
  const isFirst = currentQ === 0;

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      {/* ---- BACK BUTTON ---- */}
      <Reveal>
        <button
          onClick={onBack}
          className="missions-back inline-flex items-center gap-2 px-1 py-2 -ml-1 tap-target"
          style={{ color: COLORS.text }}
        >
          <ArrowLeft size={18} className="back-arrow" />
          <span className="text-[0.92rem] font-semibold opacity-70">Back to missions</span>
        </button>
      </Reveal>

      {/* ---- PAGE HEADER ---- */}
      <Reveal delay={20}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[1.9rem] sm:text-[2.3rem] leading-[1.1] font-semibold tracking-tight"
            >
              Quiz Arena
            </h1>
            <p style={{ color: COLORS.text }} className="mt-2 text-[0.98rem] leading-relaxed opacity-65 max-w-[460px]">
              Complete today's challenge and unlock your first achievement.
            </p>
          </div>
          <span
            style={{
              color: COLORS.primary,
              background: "rgba(201,108,74,0.12)",
              border: `1px solid ${COLORS.primary}33`,
              fontFamily: "Fraunces, serif",
            }}
            className="inline-flex items-center text-[0.78rem] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            DAY 12 / 30
          </span>
        </div>
      </Reveal>

      {/* ========== HERO PHASE ========== */}
      {phase === "hero" && (
        <>
          {/* QUIZ HERO CARD */}
          <Reveal delay={40}>
            <div
              className="relative overflow-hidden rounded-[32px] px-7 sm:px-12 py-10 sm:py-14"
              style={{
                background: `linear-gradient(135deg, ${COLORS.primary} 0%, #A85538 100%)`,
                boxShadow: "0 16px 48px rgba(201,108,74,0.38)",
              }}
            >
              {/* dot-grid overlay */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(rgba(255,248,239,0.12) 1.4px, transparent 1.4px)`,
                  backgroundSize: "22px 22px",
                }}
              />
              <FloatBadge top={-18} right={32} size={60} ring="#FFF8EF" delay={0.2}>
                <Swords size={24} color={COLORS.primary} />
              </FloatBadge>
              <FloatBadge bottom={-14} left={40} size={44} ring={COLORS.accent} delay={0.9}>
                <Star size={18} color={COLORS.accent} />
              </FloatBadge>

              <div className="relative z-10">
                <span
                  style={{ color: "rgba(255,248,239,0.7)", fontFamily: "Fraunces, serif" }}
                  className="text-[0.78rem] font-bold tracking-[0.14em] uppercase"
                >
                  Day 12 Quiz
                </span>
                <h2
                  style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }}
                  className="text-[1.75rem] sm:text-[2.1rem] font-semibold leading-[1.15] mt-2 max-w-[420px]"
                >
                  Test your understanding of gamified learning concepts.
                </h2>

                {/* meta row */}
                <div className="flex flex-wrap gap-4 mt-7 mb-8">
                  {[
                    { icon: BookOpen, label: "5 Questions" },
                    { icon: BarChart3, label: "Beginner" },
                    { icon: Clock, label: "5 Minutes" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 px-4 py-2 rounded-2xl"
                      style={{ background: "rgba(255,248,239,0.15)", backdropFilter: "blur(6px)" }}
                    >
                      <Icon size={15} color="rgba(255,248,239,0.85)" />
                      <span className="text-[0.88rem] font-semibold" style={{ color: "rgba(255,248,239,0.9)" }}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className="btn-light group tap-target"
                  onClick={() => setPhase("active")}
                >
                  Begin Quiz
                  <ArrowRight size={17} className="btn-arrow" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* SERIES PROGRESS */}
          <Reveal delay={80}>
            <div
              className="flex items-center gap-4 px-6 py-4 rounded-2xl flex-wrap"
              style={{
                background: COLORS.card,
                border: `1.5px dashed ${COLORS.text}26`,
                boxShadow: "0 4px 16px rgba(58,46,46,0.06)",
              }}
            >
              <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold whitespace-nowrap">
                Day 12 of 30
              </span>
              <div className="flex-1 min-w-[120px] h-2 rounded-full overflow-hidden" style={{ background: `${COLORS.text}14` }}>
                <div
                  style={{ width: "40%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
                  className="h-full rounded-full"
                />
              </div>
              <span style={{ color: COLORS.text }} className="text-[0.82rem] opacity-55 font-medium whitespace-nowrap">
                40% complete
              </span>
            </div>
          </Reveal>
        </>
      )}

      {/* ========== ACTIVE QUIZ PHASE ========== */}
      {phase === "active" && (
        <>
          {/* PROGRESS BAR */}
          <Reveal delay={0}>
            <div
              className="rounded-[22px] p-5 sm:p-6"
              style={{ background: COLORS.card, border: `1px solid ${COLORS.text}0d`, boxShadow: "0 4px 16px rgba(58,46,46,0.06)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.95rem] font-semibold">
                  Question {currentQ + 1} of {totalQ}
                </span>
                <span
                  style={{ color: COLORS.primary, background: "rgba(201,108,74,0.12)", border: `1px solid ${COLORS.primary}33` }}
                  className="text-[0.78rem] font-bold px-3 py-1 rounded-full"
                >
                  {Math.round(progress)}%
                </span>
              </div>
              {/* segmented progress */}
              <div className="flex gap-1.5">
                {QUIZ_QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ background: `${COLORS.text}14` }}
                  >
                    <div
                      style={{
                        width: i < currentQ ? "100%" : i === currentQ ? "50%" : "0%",
                        background: i < currentQ
                          ? `linear-gradient(90deg, ${COLORS.secondary}, ${COLORS.accent})`
                          : `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
                        transition: "width 0.55s cubic-bezier(.22,1,.36,1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* QUESTION CARD */}
          <div
            style={{
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? "translateY(14px)" : "translateY(0)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            <div
              className="rounded-[28px] p-7 sm:p-10"
              style={{
                background: COLORS.card,
                boxShadow: "0 8px 32px rgba(58,46,46,0.09)",
                border: `1px solid ${COLORS.text}0d`,
              }}
            >
              {/* question number badge */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[0.82rem] font-bold"
                  style={{ background: COLORS.primary, color: "#FFF8EF" }}
                >
                  {currentQ + 1}
                </div>
                <span style={{ color: COLORS.text }} className="text-[0.82rem] font-semibold opacity-50 uppercase tracking-wide">
                  Question
                </span>
              </div>

              <h2
                style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
                className="text-[1.3rem] sm:text-[1.55rem] font-semibold leading-[1.3] mb-7"
              >
                {question.question}
              </h2>

              {/* OPTIONS */}
              <div className="flex flex-col gap-3">
                {question.options.map((opt, idx) => {
                  const isSelected = selected === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      data-selected={isSelected ? "true" : "false"}
                      className="quiz-option tap-target w-full text-left rounded-[18px] px-5 py-4 sm:py-5 flex items-center gap-4 group"
                      style={{
                        background: isSelected
                          ? `linear-gradient(135deg, ${COLORS.primary}18, ${COLORS.accent}10)`
                          : COLORS.bg,
                        border: isSelected
                          ? `2px solid ${COLORS.primary}`
                          : `2px solid ${COLORS.text}18`,
                        boxShadow: isSelected ? `0 4px 20px rgba(201,108,74,0.18)` : "none",
                        transition: "all 0.22s cubic-bezier(.22,1,.36,1)",
                        transform: isSelected ? "translateX(3px)" : "translateX(0)",
                        cursor: selected !== null ? "default" : "pointer",
                      }}
                    >
                      {/* radio ring */}
                      <div
                        className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{
                          border: `2px solid ${isSelected ? COLORS.primary : COLORS.text + "40"}`,
                          background: isSelected ? COLORS.primary : "transparent",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 rounded-full" style={{ background: "#FFF8EF" }} />
                        )}
                      </div>
                      <span
                        style={{
                          color: isSelected ? COLORS.primary : COLORS.text,
                          fontWeight: isSelected ? 600 : 500,
                          transition: "color 0.2s ease",
                        }}
                        className="text-[0.97rem] sm:text-[1.02rem] leading-snug"
                      >
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* NAVIGATION BUTTONS */}
            <div className="flex items-center justify-between mt-5 gap-3">
              <button
                onClick={handlePrev}
                disabled={isFirst || transitioning}
                className="btn-light tap-target flex items-center gap-2"
                style={{
                  opacity: isFirst ? 0.35 : 1,
                  cursor: isFirst ? "not-allowed" : "pointer",
                  pointerEvents: isFirst ? "none" : "auto",
                  fontSize: "0.95rem",
                }}
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={selected === null || transitioning}
                className="btn-primary tap-target group"
                style={{
                  opacity: selected === null ? 0.45 : 1,
                  cursor: selected === null ? "not-allowed" : "pointer",
                  pointerEvents: selected === null ? "none" : "auto",
                  fontSize: "0.95rem",
                }}
              >
                {isLast ? (
                  <>
                    <CheckCircle2 size={17} />
                    Submit Quiz
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight size={17} className="btn-arrow" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* SERIES PROGRESS STRIP */}
          <div
            className="flex items-center gap-4 px-5 py-3.5 rounded-2xl flex-wrap mt-1"
            style={{
              background: COLORS.card,
              border: `1.5px dashed ${COLORS.text}20`,
            }}
          >
            <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.88rem] font-semibold whitespace-nowrap opacity-75">
              Day 12 of 30
            </span>
            <div className="flex-1 min-w-[100px] h-1.5 rounded-full overflow-hidden" style={{ background: `${COLORS.text}14` }}>
              <div
                style={{ width: "40%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
                className="h-full rounded-full"
              />
            </div>
            <span style={{ color: COLORS.text }} className="text-[0.78rem] opacity-45 font-medium whitespace-nowrap">
              40%
            </span>
          </div>
        </>
      )}

      {/* ========== COMPLETION PHASE — PHASE 5 ========== */}
      {phase === "complete" && (
        <CompletionScreen onDashboard={onBack} onGoProfile={onGoProfile} finalAnswers={answers.length === totalQ ? answers : null} />
      )}
    </div>
  );
}

/* =================================================================
   PROFILE PAGE — Phase 6: Learning Journey Destination
==================================================================*/

const PROFILE_TIMELINE = [
  { icon: LayoutGrid, label: "Dashboard",   done: true  },
  { icon: Target,     label: "Mission",     done: true  },
  { icon: Swords,     label: "Quiz",        done: true  },
  { icon: Award,      label: "Achievement", done: true  },
  { icon: Star,       label: "Day 13",      done: false },
];

function AnimatedProgressBar({ pct, delay = 80 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(pct), delay); return () => clearTimeout(t); }, [pct, delay]);
  return (
    <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ background: `${COLORS.text}14` }}>
      <div
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
          transition: "width 1.15s cubic-bezier(.22,1,.36,1)",
          height: "100%", borderRadius: "9999px",
        }}
      />
    </div>
  );
}

function ProfilePage({ quizDone, missionDone, achievementDone }) {
  const completedMissions  = missionDone    ? 1 : 0;
  const completedQuizzes   = quizDone       ? 1 : 0;
  const unlockedAchievements = achievementDone ? 1 : 0;
  return (
    <div className="flex flex-col gap-6 sm:gap-7">

      {/* ── PAGE HEADER ── */}
      <Reveal delay={0}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span style={{ color: COLORS.secondary }} className="text-[0.82rem] font-bold tracking-[0.12em] uppercase">
              Your Profile
            </span>
            <h1
              style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }}
              className="text-[1.9rem] sm:text-[2.3rem] leading-[1.1] font-semibold tracking-tight mt-1"
            >
              Learning{" "}
              <span className="relative inline-block">
                <span style={{ color: COLORS.primary }}>Journey</span>
                <Squiggle width={130} className="absolute left-0 -bottom-1" color={COLORS.accent} />
              </span>
            </h1>
            <p style={{ color: COLORS.text }} className="mt-2.5 text-[0.98rem] leading-relaxed opacity-65 max-w-[460px]">
              Day 12 complete. Here's everything you've built so far.
            </p>
          </div>
          <span
            style={{
              color: COLORS.primary,
              background: "rgba(201,108,74,0.12)",
              border: `1px solid ${COLORS.primary}33`,
              fontFamily: "Fraunces, serif",
            }}
            className="inline-flex items-center text-[0.78rem] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            DAY 12 / 30
          </span>
        </div>
      </Reveal>

      {/* ── PROFILE HERO CARD ── */}
      <Reveal delay={20}>
        <div
          className="relative overflow-hidden rounded-[32px] px-7 sm:px-12 py-10 sm:py-14"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, #A85538 100%)`,
            boxShadow: "0 18px 52px rgba(201,108,74,0.38)",
          }}
        >
          {/* dot-grid overlay */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(rgba(255,248,239,0.12) 1.4px, transparent 1.4px)`,
              backgroundSize: "22px 22px",
            }}
          />

          {/* floating badge icons */}
          <FloatBadge top="6%" right="6%" rotate={-8} delay={0.1} size={58} ring="#FFF8EF">
            <Trophy size={24} color={COLORS.primary} />
          </FloatBadge>
          <FloatBadge top="46%" right="-2%" rotate={10} delay={0.7} size={50} ring={COLORS.accent}>
            <BookOpen size={20} color={COLORS.accent} />
          </FloatBadge>
          <FloatBadge bottom="6%" right="14%" rotate={6} delay={0.4} size={54} ring="#FFF8EF">
            <Medal size={22} color={COLORS.secondary} />
          </FloatBadge>

          {/* DAY sticker */}
          <div
            className="day-sticker absolute top-5 left-5 sm:top-7 sm:left-8 z-10"
            style={{ transform: "rotate(-7deg)" }}
          >
            <div
              style={{ background: COLORS.accent, color: COLORS.text, boxShadow: "0 6px 16px rgba(58,46,46,0.18)" }}
              className="px-4 py-1.5 rounded-lg relative"
            >
              <span style={{ fontFamily: "Caveat, cursive" }} className="text-[1.5rem] sm:text-[1.7rem] font-bold leading-none">
                DAY 12 / 30
              </span>
              <div
                className="absolute -top-2 left-1/2 w-9 h-3.5 rounded-sm"
                style={{ background: "rgba(248,244,233,0.75)", transform: "translateX(-50%) rotate(-3deg)" }}
              />
            </div>
          </div>

          {/* avatar + identity */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-10 sm:mt-6">
            {/* big avatar */}
            <div
              style={{
                background: COLORS.accent,
                boxShadow: "0 10px 28px rgba(217,164,65,0.45)",
                border: "4px solid rgba(255,248,239,0.35)",
              }}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <span style={{ color: COLORS.card, fontFamily: "Fraunces, serif" }} className="text-[2rem] sm:text-[2.3rem] font-bold">
                HK
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 style={{ color: "#FFF8EF", fontFamily: "Fraunces, serif" }} className="text-[1.9rem] sm:text-[2.2rem] font-semibold leading-[1.1] tracking-tight">
                Harish Kumar
              </h2>
              <p style={{ color: "rgba(255,248,239,0.78)" }} className="text-[1rem] font-medium">
                Learning Explorer
              </p>
              <p style={{ color: "rgba(255,248,239,0.58)" }} className="text-[0.85rem]">
                30 Day 30 SIH Solutions Series
              </p>
              {/* series badge chips */}
              <div className="flex items-center gap-2 flex-wrap mt-1.5">
                {[
                  { label: "Day 12 / 30", c: COLORS.accent },
                  { label: "SIH Series", c: "#FFF8EF" },
                  { label: "Active Learner", c: COLORS.secondary },
                ].map(({ label, c }) => (
                  <span
                    key={label}
                    className="text-[0.76rem] font-semibold px-3 py-1 rounded-full"
                    style={{ color: c, background: `${c}20`, border: `1px solid ${c}45` }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── PROFILE STATS ── */}
      <Reveal delay={50}>
        <div
          className="grid grid-cols-3 gap-4 sm:gap-5"
        >
          {[
            { icon: Target,    label: "Completed Missions",    value: String(completedMissions),    color: COLORS.primary },
            { icon: Swords,    label: "Completed Quiz",        value: String(completedQuizzes),     color: COLORS.secondary },
            { icon: Award,     label: "Unlocked Achievements", value: String(unlockedAchievements), color: COLORS.accent },
          ].map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="progress-stat flex flex-col items-center text-center py-6 px-3 rounded-[22px]"
              style={{ background: COLORS.card, border: `1.5px solid ${COLORS.text}0d`, boxShadow: "0 4px 14px rgba(58,46,46,0.06)" }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center mb-3"
                style={{ background: `${color}18` }}
              >
                <Icon size={20} color={color} />
              </div>
              <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[2rem] font-semibold leading-none">
                {value}
              </span>
              <span style={{ color: COLORS.text }} className="text-[0.72rem] font-medium opacity-55 mt-1.5 leading-tight text-center">
                {label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* ── UNLOCKED ACHIEVEMENT ── */}
      <Reveal delay={80}>
        <div
          className="rounded-[28px] p-7 sm:p-9"
          style={{ background: COLORS.card, boxShadow: "0 4px 18px rgba(58,46,46,0.07)", border: `1px solid ${COLORS.text}0d` }}
        >
          <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
            <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.25rem] font-semibold">
              Achievements
            </h3>
            <span
              style={{ color: COLORS.secondary, background: `${COLORS.secondary}1A`, border: `1px solid ${COLORS.secondary}28` }}
              className="text-[0.78rem] font-semibold px-3 py-1 rounded-full"
            >
              1 unlocked
            </span>
          </div>

          {/* unlocked achievement tile */}
          <div
            className="achievement-tile flex items-center gap-5 p-5 sm:p-6 rounded-[20px]"
            style={{
              background: `linear-gradient(135deg, ${COLORS.secondary}14, ${COLORS.accent}0C)`,
              border: `1.5px solid ${COLORS.secondary}38`,
            }}
          >
            <div
              style={{ background: COLORS.secondary, boxShadow: `0 8px 20px ${COLORS.secondary}40` }}
              className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-[1.8rem]"
            >
              🔓
            </div>
            <div>
              <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.1rem] font-semibold block">
                Daily Learner
              </span>
              <p style={{ color: COLORS.text }} className="text-[0.88rem] opacity-60 mt-0.5 leading-snug">
                Completed the Day 12 challenge.
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                <span
                  className="text-[0.72rem] font-bold px-2.5 py-0.5 rounded-full"
                  style={{ color: COLORS.secondary, background: `${COLORS.secondary}18`, border: `1px solid ${COLORS.secondary}30` }}
                >
                  ✓ Unlocked — Day 12
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── SERIES PROGRESS ── */}
      <Reveal delay={100}>
        <div
          className="rounded-[22px] p-6 sm:p-7"
          style={{ background: COLORS.card, border: `1.5px dashed ${COLORS.text}26`, boxShadow: "0 4px 16px rgba(58,46,46,0.06)" }}
        >
          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.2rem] font-semibold">
              Your SIH Journey
            </h3>
            <span
              className="text-[0.78rem] font-semibold px-3 py-1 rounded-full"
              style={{ color: COLORS.primary, background: "rgba(201,108,74,0.12)", border: `1px solid ${COLORS.primary}33` }}
            >
              40% Complete
            </span>
          </div>
          <p style={{ color: COLORS.text }} className="text-[0.88rem] opacity-55 mb-5">
            Day 12 of 30
          </p>
          <div className="flex items-center gap-3">
            <span style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.88rem] font-semibold opacity-75 whitespace-nowrap">
              Day 12 / 30
            </span>
            <AnimatedProgressBar pct={40} delay={350} />
            <span style={{ color: COLORS.text }} className="text-[0.78rem] opacity-50 font-medium whitespace-nowrap">
              40%
            </span>
          </div>
        </div>
      </Reveal>

      {/* ── JOURNEY TIMELINE ── */}
      <Reveal delay={120}>
        <div
          className="rounded-[28px] p-7 sm:p-10"
          style={{ background: "rgba(217,164,65,0.09)", border: `1px solid ${COLORS.text}0d` }}
        >
          <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.25rem] font-semibold mb-1">
            Today's Journey
          </h3>
          <p style={{ color: COLORS.text }} className="text-[0.88rem] opacity-55 mb-8">
            Every checkpoint you hit on Day 12.
          </p>

          {/* Desktop horizontal timeline */}
          <div className="hidden sm:flex items-start justify-between relative">
            <div
              className="absolute top-[28px] left-[6%] right-[6%] h-[2px]"
              style={{ backgroundImage: `repeating-linear-gradient(to right, ${COLORS.text}30 0, ${COLORS.text}30 8px, transparent 8px, transparent 16px)` }}
            />
            {PROFILE_TIMELINE.map((step) => (
              <div key={step.label} className="relative flex flex-col items-center flex-1 px-1">
                <div
                  className="journey-node relative w-14 h-14 rounded-full flex items-center justify-center z-10 mb-3"
                  style={{
                    background: step.done ? COLORS.secondary : COLORS.card,
                    border: `2.5px solid ${step.done ? COLORS.secondary : COLORS.text + "28"}`,
                    boxShadow: step.done ? "0 8px 20px rgba(107,122,70,0.28)" : "0 4px 10px rgba(58,46,46,0.06)",
                  }}
                >
                  {step.done
                    ? <CheckCircle2 size={20} color="#FFF8EF" />
                    : <step.icon size={20} color={COLORS.text} strokeOpacity={0.35} />}
                </div>
                <span
                  style={{ color: COLORS.text, opacity: step.done ? 0.88 : 0.4 }}
                  className="text-[0.82rem] font-semibold text-center"
                >
                  {step.done ? "✓ " : ""}{step.label}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile vertical timeline */}
          <div className="sm:hidden flex flex-col gap-0">
            {PROFILE_TIMELINE.map((step, i) => (
              <div key={step.label} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: step.done ? COLORS.secondary : COLORS.card,
                      border: `2.5px solid ${step.done ? COLORS.secondary : COLORS.text + "28"}`,
                    }}
                  >
                    {step.done
                      ? <CheckCircle2 size={18} color="#FFF8EF" />
                      : <step.icon size={18} color={COLORS.text} strokeOpacity={0.35} />}
                  </div>
                  {i < PROFILE_TIMELINE.length - 1 && (
                    <div
                      className="w-[2px] h-9"
                      style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${COLORS.text}30 0, ${COLORS.text}30 6px, transparent 6px, transparent 12px)` }}
                    />
                  )}
                </div>
                <span
                  style={{ color: COLORS.text, opacity: step.done ? 0.88 : 0.4 }}
                  className="text-[0.92rem] font-semibold pb-9"
                >
                  {step.done ? "✓ " : ""}{step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── MEMORY CARD — Today's Learning ── */}
      <Reveal delay={140}>
        <div
          className="rounded-[28px] p-7 sm:p-9"
          style={{ background: COLORS.card, boxShadow: "0 4px 18px rgba(58,46,46,0.07)", border: `1px solid ${COLORS.text}0d` }}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: `${COLORS.accent}1A` }}
            >
              <Sparkles size={18} color={COLORS.accent} />
            </div>
            <h3 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.1rem] font-semibold">
              Today's Learning
            </h3>
          </div>
          <p style={{ color: COLORS.text }} className="text-[0.97rem] leading-[1.68] opacity-70">
            You explored gamified learning concepts and completed the Day 12 challenge.
            Understanding how rewards, streaks, and progress mechanics improve outcomes is a
            core skill for building real EdTech solutions — exactly what SIH is about.
          </p>
          <div className="flex items-center gap-2 flex-wrap mt-5">
            {["Gamification", "EdTech", "SIH", "Day 12"].map((tag) => (
              <span
                key={tag}
                className="text-[0.75rem] font-semibold px-3 py-1 rounded-full"
                style={{ color: COLORS.text, background: `${COLORS.text}0C`, border: `1px solid ${COLORS.text}18` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── COMING NEXT — locked Day 13 ── */}
      <Reveal delay={160}>
        <div
          className="relative rounded-[28px] p-7 sm:p-9 flex items-center gap-5"
          style={{
            background: `repeating-linear-gradient(135deg, ${COLORS.bg}, ${COLORS.bg} 10px, #F0E9DA 10px, #F0E9DA 11px)`,
            border: `1.5px dashed ${COLORS.text}28`,
          }}
        >
          <div
            className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.72rem] font-semibold"
            style={{ background: `${COLORS.text}0F`, color: COLORS.text }}
          >
            <Lock size={11} />
            Available tomorrow
          </div>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: COLORS.card, border: `2px solid ${COLORS.text}18` }}
          >
            <Flame size={22} color={COLORS.text} strokeOpacity={0.3} />
          </div>
          <div>
            <span style={{ color: COLORS.text }} className="text-[0.75rem] font-bold opacity-38 uppercase tracking-wider">
              Coming Next
            </span>
            <h4 style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[1.15rem] font-semibold mt-0.5 opacity-55">
              Day 13 Challenge
            </h4>
            <p style={{ color: COLORS.text }} className="text-[0.85rem] opacity-38 mt-0.5">
              Available tomorrow.
            </p>
          </div>
        </div>
      </Reveal>

      {/* ── FOOTER ── */}
      <Reveal delay={190}>
        <footer
          className="mt-2 pt-7 pb-2 text-center"
          style={{ borderTop: `1px solid ${COLORS.text}14` }}
        >
          <p
            style={{ color: COLORS.text, fontFamily: "Caveat, cursive" }}
            className="text-[1.4rem] font-semibold opacity-55"
          >
            Day 12 complete. See you on Day 13! 🤞
          </p>
          <p style={{ color: COLORS.text, fontFamily: "Fraunces, serif" }} className="text-[0.92rem] font-semibold opacity-75 mt-2">
            Day 12 / 30
          </p>
          <p style={{ color: COLORS.text }} className="text-[0.82rem] opacity-50 mt-1">
            30 Day 30 SIH Solutions Series 🤞
          </p>
          <p style={{ color: COLORS.text }} className="text-[0.82rem] opacity-40 mt-0.5">
            Built publicly by Harish Kumar.
          </p>
          <div className="flex items-center justify-center gap-2.5 mt-4">
            <span
              style={{ color: COLORS.primary, background: "rgba(201,108,74,0.1)", border: `1px solid ${COLORS.primary}33`, fontFamily: "Fraunces, serif" }}
              className="text-[0.74rem] font-semibold px-3 py-1 rounded-full"
            >
              Day 12
            </span>
            <span
              style={{ color: COLORS.secondary, background: "rgba(107,122,70,0.12)", border: `1px solid ${COLORS.secondary}33`, fontFamily: "Fraunces, serif" }}
              className="text-[0.74rem] font-semibold px-3 py-1 rounded-full"
            >
              SIH Series
            </span>
          </div>
        </footer>
      </Reveal>

    </div>
  );
}

/* =================================================================
   PERSISTENCE HOOK — saves/restores progress to localStorage
==================================================================*/
const STORAGE_KEY = "pathmark_day12_progress";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}

function saveProgress(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

/* =================================================================
   APP ROOT
==================================================================*/
export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("dashboard");

  // ── persisted state ──
  const saved = loadProgress();
  const [quizDone, setQuizDone]               = useState(saved?.quizDone || false);
  const [missionDone, setMissionDone]         = useState(saved?.missionDone || false);
  const [achievementDone, setAchievementDone] = useState(saved?.achievementDone || false);

  // persist on every change
  useEffect(() => {
    saveProgress({ quizDone, missionDone, achievementDone });
  }, [quizDone, missionDone, achievementDone]);

  // loading screen
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  // scroll to top on every page change
  const mainRef = useRef(null);
  function navigate(target) {
    setView(target);
    setSidebarOpen(false);
    // defer so the new page renders before scrolling
    setTimeout(() => {
      if (mainRef.current) mainRef.current.scrollTo({ top: 0, behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  }

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text }} className="min-h-screen font-sans antialiased relative">
      <GlobalStyles />
      <LoadingScreen visible={loading} />
      {/* subtle paper grain texture, fixed so it doesn't move with scroll */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none paper-texture"
        style={{ zIndex: 0 }}
      />
      <div
        className="relative"
        style={{
          zIndex: 1,
          opacity: loading ? 0 : 1,
          transform: loading ? "scale(0.99)" : "scale(1)",
          transition: "opacity 0.5s cubic-bezier(.22,1,.36,1) 0.05s, transform 0.5s cubic-bezier(.22,1,.36,1) 0.05s",
        }}
      >
      <Navbar
        onMenuToggle={() => setSidebarOpen((v) => !v)}
        menuOpen={sidebarOpen}
        onAvatarClick={() => setProfileOpen(true)}
        onLogoClick={() => navigate("dashboard")}
      />
      <ProfileDrawer open={profileOpen} onClose={() => setProfileOpen(false)} onNavigate={navigate} />

      <div className="flex" style={{ minHeight: "calc(100vh - 72px)" }}>
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeView={view}
          onNavigate={navigate}
        />

        <main
          ref={mainRef}
          className="flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-7 sm:py-10 max-w-[1140px] mx-auto"
          style={{ overflowX: "hidden", overflowY: "auto", maxHeight: "calc(100vh - 72px)", scrollBehavior: "smooth" }}
        >
          <PageTransition pageKey={view}>
            {view === "quiz" ? (
              <QuizPage
                onBack={() => navigate("missions")}
                onGoProfile={() => navigate("profile")}
                onQuizDone={() => { setQuizDone(true); setAchievementDone(true); }}
                initialDone={quizDone}
              />
            ) : view === "missions" ? (
              <MissionsPage
                onBack={() => navigate("dashboard")}
                onStartMission={() => navigate("quiz")}
                missionDone={missionDone}
                onMissionStart={() => setMissionDone(true)}
              />
            ) : view === "profile" ? (
              <ProfilePage
                quizDone={quizDone}
                missionDone={missionDone}
                achievementDone={achievementDone}
              />
            ) : (
              <DashboardPage
                onContinue={() => navigate("missions")}
                quizDone={quizDone}
                achievementDone={achievementDone}
              />
            )}
          </PageTransition>
        </main>
      </div>
      </div>
    </div>
  );
}

/* =================================================================
   GLOBAL STYLES — same fonts, button system, motion as landing page
==================================================================*/
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600;700&family=Caveat:wght@600;700&display=swap');

      *, *::before, *::after { box-sizing: border-box; }
      * { font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }

      /* prevent layout shift from scrollbar appearing */
      html { overflow-y: scroll; scroll-behavior: smooth; }

      /* prevent tap highlight flicker on mobile */
      button, a { -webkit-tap-highlight-color: transparent; }

      /* text rendering — crisper on mobile screens */
      body { text-rendering: optimizeLegibility; }

      .btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: ${COLORS.primary};
        color: #FFF8EF;
        font-weight: 600;
        padding: 15px 28px;
        border-radius: 16px;
        box-shadow: 0 10px 26px rgba(201,108,74,0.38);
        transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
        border: none;
        cursor: pointer;
        white-space: nowrap;
        will-change: transform;
        user-select: none;
      }
      .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 32px rgba(201,108,74,0.46); background: #BC5F3D; }
      .btn-primary:active { transform: translateY(1px) scale(0.96); box-shadow: 0 4px 12px rgba(201,108,74,0.32); transition-duration: 0.08s; }

      .btn-arrow { transition: transform 0.22s cubic-bezier(.22,1,.36,1); }
      .btn-primary:hover .btn-arrow, .btn-light:hover .btn-arrow { transform: translateX(4px); }
      .btn-primary:active .btn-arrow, .btn-light:active .btn-arrow { transform: translateX(2px); }

      .missions-back { transition: transform 0.18s ease, opacity 0.18s ease; border-radius: 10px; }
      .missions-back:hover { opacity: 0.85; }
      .back-arrow { transition: transform 0.2s cubic-bezier(.22,1,.36,1); }
      .missions-back:hover .back-arrow { transform: translateX(-3px); }

      .profile-drawer-link { transition: transform 0.2s ease, box-shadow 0.2s ease; }
      .profile-drawer-link:hover { transform: translateX(3px); box-shadow: 0 4px 12px rgba(58,46,46,0.08); }
      .profile-drawer-link:active { transform: translateX(1px) scale(0.98); transition-duration: 0.08s; }

      /* premium touch targets on mobile */
      .tap-target { touch-action: manipulation; }
      @media (max-width: 640px) {
        .tap-target { min-height: 44px; min-width: 44px; }
      }

      .btn-light {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: #FFF8EF;
        color: ${COLORS.primary};
        font-weight: 600;
        padding: 14px 26px;
        border-radius: 16px;
        box-shadow: 0 8px 20px rgba(0,0,0,0.14);
        transition: transform 0.18s ease, box-shadow 0.18s ease;
        border: none;
        cursor: pointer;
        will-change: transform;
        user-select: none;
      }
      .btn-light:hover { transform: translateY(-2px) scale(1.01); box-shadow: 0 11px 24px rgba(0,0,0,0.18); }
      .btn-light:active { transform: translateY(1px) scale(0.96); transition-duration: 0.08s; }

      .paper-texture {
        background-image:
          radial-gradient(${COLORS.text}07 1px, transparent 1px),
          repeating-linear-gradient(45deg, ${COLORS.text}05 0px, transparent 1px, transparent 2px, ${COLORS.text}05 3px);
        background-size: 5px 5px, 6px 6px;
        opacity: 0.16;
        mix-blend-mode: multiply;
      }

      .day-sticker { animation: stickerIn 0.6s cubic-bezier(.22,1,.36,1) 0.3s both, stickerWiggle 6s ease-in-out 1s infinite; }
      @keyframes stickerIn {
        from { opacity: 0; transform: rotate(-18deg) scale(0.7); }
        to { opacity: 1; transform: rotate(-7deg) scale(1); }
      }
      @keyframes stickerWiggle {
        0%, 100% { transform: rotate(-7deg); }
        50% { transform: rotate(-4deg); }
      }

      .sidebar-link { transition: background 0.18s ease, transform 0.18s ease; }
      .sidebar-link:not(.sidebar-active):hover {
        background: rgba(201,108,74,0.1) !important;
        transform: translateX(3px);
      }
      .sidebar-link:active { transform: scale(0.97); transition-duration: 0.08s; }

      @media (min-width: 1024px) {
        .sidebar-panel { transform: translateX(0) !important; }
      }

      .avatar-pill { transition: transform 0.2s ease, box-shadow 0.2s ease; }
      .avatar-pill:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(58,46,46,0.12); }
      .avatar-pill:active { transform: scale(0.97); transition-duration: 0.08s; }

      .progress-stat { transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; }
      .progress-stat:hover { transform: translateY(-3px); border-color: ${COLORS.accent}55 !important; box-shadow: 0 8px 20px rgba(58,46,46,0.1) !important; }

      .achievement-tile { transition: transform 0.28s ease, box-shadow 0.28s ease; }
      .achievement-tile:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(58,46,46,0.1); }

      .journey-node { transition: transform 0.25s ease; }
      .journey-node:hover { transform: scale(1.1); }

      .float-badge { animation: floaty 5.5s ease-in-out infinite; will-change: transform; }
      @keyframes floaty {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-12px); }
      }

      /* quiz option hover — only on devices that support hover */
      @media (hover: hover) {
        .quiz-option:not([data-selected="true"]):hover {
          border-color: ${COLORS.primary}55 !important;
          background: ${COLORS.primary}07 !important;
          transform: translateX(2px);
        }
      }
      .quiz-option { transition: all 0.2s cubic-bezier(.22,1,.36,1); }
      .quiz-option:active { transform: scale(0.99); transition-duration: 0.08s; }

      @media (prefers-reduced-motion: reduce) {
        .float-badge, .day-sticker { animation: none !important; }
        * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
      }

      :focus-visible { outline: 2.5px solid ${COLORS.primary}; outline-offset: 3px; border-radius: 6px; }

      /* smooth overscroll on mobile */
      @supports (-webkit-overflow-scrolling: touch) {
        main { -webkit-overflow-scrolling: touch; }
      }

      /* prevent content jumping when sidebar opens */
      .sidebar-panel { contain: layout style; }

      /* stable card dimensions — prevent reflow */
      .rounded-\\[28px\\], .rounded-\\[32px\\], .rounded-\\[22px\\] { contain: layout; }
    `}</style>
  );
}
