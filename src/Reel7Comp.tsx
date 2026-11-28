import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";
import {
  Building2,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Repeat,
  Sparkles,
  XCircle,
} from "lucide-react";

const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: spaceMono } = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const COLORS = {
  obsidian: "#0A0E17",
  slate: "#131B2E",
  slateLight: "#1A2540",
  chalk: "#F5F5F3",
  grey: "#8C96A6",
  red: "#E63946",
  amber: "#FFB800",
  emerald: "#2EC4B6",
  grid: "#1D2842",
  traceDim: "#2A3958",
};

export const REEL7_DURATION = 2070;

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

const CAPTIONS: CaptionCue[] = [
  { start: 0, end: 119, text: "4 modern founders that didn't exist in your grandpa's textbook!" },
  { start: 119, end: 291, text: "Technopreneur, Social, Intrapreneur & Serial — 5 easy TU BIM marks." },
  { start: 291, end: 354, text: "01. Technopreneur (IT Entrepreneur)" },
  { start: 354, end: 525, text: "Software, AI, or cloud is the core product—NOT a shop on Facebook." },
  { start: 525, end: 666, text: "Near-zero marginal cost to scale globally: Fusemachines & Leapfrog." },
  { start: 666, end: 736, text: "02. Social Entrepreneur" },
  { start: 736, end: 870, text: "Self-sustaining revenue + measurable social or environmental impact." },
  { start: 870, end: 944, text: "Plot twist: NOT a charity begging for donations!" },
  { start: 944, end: 1051, text: "Nepali examples: Karkhana (STEM) & Agro-tech Concern." },
  { start: 1051, end: 1112, text: "03. Intrapreneur" },
  { start: 1112, end: 1234, text: "Innovates INSIDE an established firm using company capital & brand." },
  { start: 1234, end: 1311, text: "Zero personal bankruptcy risk!" },
  { start: 1311, end: 1416, text: "Example: Bank digital team launching an instant mobile QR loan." },
  { start: 1416, end: 1491, text: "04. Serial Entrepreneur" },
  { start: 1491, end: 1617, text: "Launches, scales, exits or hands over, and repeats!" },
  { start: 1617, end: 1760, text: "Outsourcing → SaaS → Fintech: each venture builds investor trust." },
  { start: 1760, end: 2010, text: "Exam tip: 4 Modern Types + Nepal examples = 5M; Core software = 2M!" },
];

type PersonaCardData = {
  id: string;
  num: string;
  shortName: string;
  title: string;
  subtitle: string;
  start: number;
  duration: number;
  formalBullet: string;
  mythBuster: string;
  analogy: string;
  examples: string[];
  accent: string;
  sfx: "key_tap.wav" | "ui_ping.wav" | "sub_thud.wav";
  sticker?: { file: string; delayFrames: number };
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
};

const PERSONAS: PersonaCardData[] = [
  {
    id: "technopreneur",
    num: "01",
    shortName: "TECH",
    title: "TECHNOPRENEUR",
    subtitle: "IT / DIGITAL-CORE FOUNDER",
    start: 291,
    duration: 375,
    formalBullet:
      "Software, AI, cloud, or digital platforms are the CORE product itself—enabling near-zero marginal replication cost and global scale.",
    mythBuster: "NOT a clothing shop running Facebook ads",
    analogy: "Your warehouse is a GitHub repo—1,000 new users cost almost zero extra.",
    examples: ["Fusemachines (AI)", "Leapfrog (Software)"],
    accent: COLORS.amber,
    sfx: "key_tap.wav",
    icon: Cpu,
  },
  {
    id: "social",
    num: "02",
    shortName: "SOCIAL",
    title: "SOCIAL ENTREPRENEUR",
    subtitle: "PROFIT + IMPACT ENGINE",
    start: 666,
    duration: 385,
    formalBullet:
      "Builds a self-sustaining revenue model to solve measurable social, educational, or environmental problems—reinvesting surplus into impact.",
    mythBuster: "NOT a charity begging for donations",
    analogy: "Earns real revenue like a business, measures wins in lives changed.",
    examples: ["Karkhana (STEM)", "Agro-tech Concern"],
    accent: COLORS.emerald,
    sfx: "ui_ping.wav",
    sticker: { file: "reel7/sticker_shock.png", delayFrames: 204 },
    icon: HeartHandshake,
  },
  {
    id: "intrapreneur",
    num: "03",
    shortName: "INTRA",
    title: "INTRAPRENEUR",
    subtitle: "INTERNAL CORPORATE INNOVATOR",
    start: 1051,
    duration: 365,
    formalBullet:
      "Employee innovating INSIDE an established organization using company capital, engineering teams, and brand—zero personal capital risk.",
    mythBuster: "NOT risking personal house or savings",
    analogy: "Startup speed on the boss's credit card—company absorbs the downside.",
    examples: ["Bank Digital Team", "Mobile QR Loan"],
    accent: COLORS.amber,
    sfx: "sub_thud.wav",
    sticker: { file: "reel7/sticker_boss.png", delayFrames: 183 },
    icon: Building2,
  },
  {
    id: "serial",
    num: "04",
    shortName: "SERIAL",
    title: "SERIAL ENTREPRENEUR",
    subtitle: "BUILD • SCALE • EXIT • REPEAT",
    start: 1416,
    duration: 344,
    formalBullet:
      "Repeatedly launches ventures, scales them to stability, exits or hands over operations, and starts new companies with compounding trust.",
    mythBuster: "NOT a one-company 30-year manager",
    analogy: "Treats startups like level-ups: Outsourcing → SaaS → Fintech.",
    examples: ["IT Outsourcing → SaaS", "Fintech Angel / Founder"],
    accent: COLORS.emerald,
    sfx: "key_tap.wav",
    icon: Repeat,
  },
];

const IefeMonogram: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg
    viewBox="-15 -15 130 130"
    width={size}
    height={size}
    role="img"
    aria-label="IEFE Monogram"
  >
    <rect
      x="-15"
      y="-15"
      width="130"
      height="130"
      rx="18"
      fill={COLORS.obsidian}
      stroke={COLORS.traceDim}
      strokeWidth="3"
    />
    <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={COLORS.amber} />
    <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={COLORS.chalk} />
    <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={COLORS.chalk} />
    <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={COLORS.chalk} />
    <polygon points="32,34.5 37,38.5 32,39.2" fill={COLORS.amber} />
    <polygon points="50,34.5 45,38.5 50,39.2" fill={COLORS.amber} />
    <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={COLORS.amber} />
  </svg>
);

const BentoCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.45) % 48;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -48,
          backgroundImage: `radial-gradient(${COLORS.traceDim} 1.6px, transparent 1.6px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: `${drift}px ${drift}px`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.amber}16 0%, transparent 70%)`,
          left: 180 + Math.sin(frame / 50) * 50,
          top: 290 + Math.cos(frame / 60) * 40,
          filter: "blur(42px)",
        }}
      />
    </AbsoluteFill>
  );
};

const LiveCaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1265,
        minHeight: 112,
        padding: "16px 26px",
        borderRadius: 18,
        backgroundColor: "rgba(19, 27, 46, 0.95)",
        border: `2px solid ${COLORS.amber}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
        zIndex: 40,
      }}
    >
      <span
        style={{
          fontFamily: jakarta,
          fontWeight: 800,
          fontSize: 30,
          lineHeight: 1.26,
          color: COLORS.chalk,
        }}
      >
        {active.text}
      </span>
    </div>
  );
};

const PersonaIllustration: React.FC<{ id: string; frame: number }> = ({ id, frame }) => {
  const pulse = 0.65 + Math.sin(frame / 7) * 0.35;
  if (id === "technopreneur") {
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <rect x="20" y="18" width="140" height="84" rx="12" fill={COLORS.obsidian} stroke={COLORS.amber} strokeWidth="3" />
        <line x1="20" y1="40" x2="160" y2="40" stroke={COLORS.traceDim} strokeWidth="2" />
        <circle cx="36" cy="29" r="4" fill={COLORS.red} />
        <circle cx="50" cy="29" r="4" fill={COLORS.amber} />
        <circle cx="64" cy="29" r="4" fill={COLORS.emerald} />
        <text x="90" y="72" fill={COLORS.amber} fontFamily={spaceMono} fontSize="22" fontWeight="700" textAnchor="middle">
          {"<AI / CLOUD/>"}
        </text>
        <rect x="44" y="84" width="92" height="6" rx="3" fill={COLORS.emerald} opacity={pulse} />
      </svg>
    );
  }
  if (id === "social") {
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <rect x="22" y="20" width="136" height="80" rx="14" fill={COLORS.obsidian} stroke={COLORS.emerald} strokeWidth="3" />
        <circle cx="66" cy="60" r="24" fill={COLORS.slateLight} stroke={COLORS.emerald} strokeWidth="2.5" />
        <text x="66" y="67" fill={COLORS.emerald} fontFamily={spaceMono} fontSize="22" fontWeight="700" textAnchor="middle">
          Rs
        </text>
        <path
          d="M114,44 C108,36 96,42 100,54 C104,64 118,74 118,74 C118,74 132,64 136,54 C140,42 128,36 122,44 L118,49 Z"
          fill={COLORS.amber}
          opacity={pulse}
        />
        <text x="118" y="90" fill={COLORS.chalk} fontFamily={spaceMono} fontSize="11" textAnchor="middle">
          IMPACT
        </text>
      </svg>
    );
  }
  if (id === "intrapreneur") {
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <rect x="34" y="14" width="112" height="92" rx="10" fill={COLORS.obsidian} stroke={COLORS.traceDim} strokeWidth="3" />
        <rect x="48" y="28" width="22" height="16" rx="3" fill={COLORS.slateLight} />
        <rect x="79" y="28" width="22" height="16" rx="3" fill={COLORS.slateLight} />
        <rect x="110" y="28" width="22" height="16" rx="3" fill={COLORS.slateLight} />
        <rect x="52" y="54" width="76" height="40" rx="8" fill={COLORS.amber} opacity={0.18 + pulse * 0.15} stroke={COLORS.amber} strokeWidth="2.5" />
        <text x="90" y="79" fill={COLORS.amber} fontFamily={spaceMono} fontSize="15" fontWeight="700" textAnchor="middle">
          QR LOAN
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" width="165" height="110">
      <circle cx="42" cy="60" r="20" fill={COLORS.obsidian} stroke={COLORS.amber} strokeWidth="3" />
      <text x="42" y="66" fill={COLORS.amber} fontFamily={spaceMono} fontSize="16" fontWeight="700" textAnchor="middle">
        V1
      </text>
      <line x1="62" y1="60" x2="72" y2="60" stroke={COLORS.chalk} strokeWidth="3" />
      <circle cx="92" cy="60" r="20" fill={COLORS.obsidian} stroke={COLORS.emerald} strokeWidth="3" />
      <text x="92" y="66" fill={COLORS.emerald} fontFamily={spaceMono} fontSize="16" fontWeight="700" textAnchor="middle">
        V2
      </text>
      <line x1="112" y1="60" x2="122" y2="60" stroke={COLORS.chalk} strokeWidth="3" />
      <circle cx="142" cy="60" r="20" fill={COLORS.amber} opacity={pulse} />
      <text x="142" y="66" fill={COLORS.obsidian} fontFamily={spaceMono} fontSize="16" fontWeight="700" textAnchor="middle">
        V3
      </text>
    </svg>
  );
};

const HookChecklistScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 195,
          transform: `translateY(${(1 - headerPop) * 18}px)`,
        }}
      >
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 20,
            color: COLORS.amber,
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          IT248 TOPIC 1.2 // RAPID-FIRE CHECKLIST
        </div>
        <div
          style={{
            fontFamily: jakarta,
            fontWeight: 800,
            fontSize: 46,
            lineHeight: 1.12,
            color: COLORS.chalk,
          }}
        >
          4 MODERN FOUNDERS{" "}
          <span style={{ color: COLORS.amber }}>NOT IN GRANDPA&apos;S TEXTBOOK</span>
        </div>
      </div>

      {/* 2x2 Bento Matrix */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 395,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
        }}
      >
        {PERSONAS.map((p, idx) => {
          const delay = 18 + idx * 36;
          const cardPop = spring({
            fps,
            frame: Math.max(0, frame - delay),
            config: { damping: 13, stiffness: 170 },
          });
          const Icon = p.icon;
          const checked = frame >= delay + 14;
          return (
            <div
              key={p.id}
              style={{
                height: 375,
                borderRadius: 24,
                backgroundColor: COLORS.slate,
                border: `2.5px solid ${checked ? p.accent : COLORS.traceDim}`,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transform: `scale(${0.86 + cardPop * 0.14})`,
                opacity: frame >= delay ? 1 : 0.25,
                boxShadow: checked ? `0 0 32px ${p.accent}22` : "none",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div
                  style={{
                    padding: "6px 12px",
                    borderRadius: 8,
                    backgroundColor: COLORS.obsidian,
                    fontFamily: spaceMono,
                    fontWeight: 700,
                    fontSize: 18,
                    color: p.accent,
                  }}
                >
                  CARD {p.num}
                </div>
                <CheckCircle2 size={30} color={checked ? p.accent : COLORS.traceDim} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Icon size={40} color={p.accent} />
                <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 28, color: COLORS.chalk, lineHeight: 1.15 }}>
                  {p.title}
                </div>
              </div>

              <div style={{ fontFamily: spaceMono, fontSize: 17, color: COLORS.grey, lineHeight: 1.35 }}>
                {p.subtitle}
              </div>

              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: 12,
                  backgroundColor: COLORS.obsidian,
                  border: `1.5px solid ${p.accent}66`,
                  fontFamily: spaceMono,
                  fontSize: 16,
                  color: COLORS.chalk,
                }}
              >
                {p.examples[0]}
              </div>
            </div>
          );
        })}
      </div>

      {/* 5-Mark Tag Pill */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1185,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: COLORS.amber,
            color: COLORS.obsidian,
            fontFamily: spaceMono,
            fontWeight: 700,
            fontSize: 20,
          }}
        >
          TU BIM EXAM // 5-MARK + 2-MARK GUARANTEED
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PersonaCardScene: React.FC<{ p: PersonaCardData }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });
  const Icon = p.icon;

  const showSticker = p.sticker && frame >= p.sticker.delayFrames;
  const stickerPop = p.sticker
    ? spring({
        fps,
        frame: Math.max(0, frame - p.sticker.delayFrames),
        config: { damping: 11, stiffness: 200 },
      })
    : 0;

  return (
    <AbsoluteFill>
      {/* Top 4-Pill Bento Progress Matrix */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 185,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 12,
        }}
      >
        {PERSONAS.map((item) => {
          const isCurrent = item.id === p.id;
          return (
            <div
              key={item.id}
              style={{
                padding: "12px 10px",
                borderRadius: 14,
                backgroundColor: isCurrent ? p.accent : COLORS.slate,
                border: `2px solid ${isCurrent ? p.accent : COLORS.traceDim}`,
                textAlign: "center",
                fontFamily: spaceMono,
                fontWeight: 700,
                fontSize: 18,
                color: isCurrent ? COLORS.obsidian : COLORS.grey,
              }}
            >
              {item.num} {item.shortName}
            </div>
          );
        })}
      </div>

      {/* Main Focused Persona Card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 265,
          bottom: 690,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `3px solid ${p.accent}`,
          padding: 30,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `scale(${0.92 + pop * 0.08})`,
          boxShadow: `0 0 50px ${p.accent}22`,
        }}
      >
        {/* Card Header + Custom SVG */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <Icon size={32} color={p.accent} />
              <span style={{ fontFamily: spaceMono, fontSize: 19, fontWeight: 700, color: p.accent }}>
                PERSONA {p.num} // {p.subtitle}
              </span>
            </div>
            <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 44, color: COLORS.chalk, lineHeight: 1.08 }}>
              {p.title}
            </div>
          </div>
          <PersonaIllustration id={p.id} frame={frame} />
        </div>

        {/* Layer 1: Formal TU Exam Bullet */}
        <div
          style={{
            padding: 22,
            borderRadius: 18,
            backgroundColor: COLORS.obsidian,
            border: `2px solid ${COLORS.traceDim}`,
          }}
        >
          <div style={{ fontFamily: spaceMono, fontSize: 16, fontWeight: 700, color: p.accent, marginBottom: 8 }}>
            EXAM-READY DEFINITION (TU BIM)
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 27, lineHeight: 1.32, color: COLORS.chalk }}>
            {p.formalBullet}
          </div>
        </div>

        {/* Myth-Buster Strip */}
        <div
          style={{
            padding: "14px 20px",
            borderRadius: 14,
            backgroundColor: `${COLORS.red}1E`,
            border: `2px solid ${COLORS.red}`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <XCircle size={30} color={COLORS.red} style={{ flexShrink: 0 }} />
          <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 24, color: COLORS.chalk }}>
            {p.mythBuster}
          </div>
        </div>

        {/* Layer 2: Witty Analogy + Optional Punchline Sticker */}
        <div
          style={{
            padding: 20,
            borderRadius: 18,
            backgroundColor: COLORS.slateLight,
            border: `2px solid ${p.accent}88`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: spaceMono, fontSize: 15, fontWeight: 700, color: COLORS.amber, marginBottom: 6 }}>
              REALITY CHECK // ANALOGY
            </div>
            <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 25, lineHeight: 1.28, color: COLORS.chalk }}>
              {p.analogy}
            </div>
          </div>
          {showSticker && p.sticker && (
            <Img
              src={staticFile(p.sticker.file)}
              style={{
                width: 112,
                height: 112,
                objectFit: "contain",
                flexShrink: 0,
                transform: `scale(${stickerPop}) rotate(${interpolate(stickerPop, [0, 1], [-12, 4])}deg)`,
              }}
            />
          )}
        </div>

        {/* Nepal Examples Row */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span style={{ fontFamily: spaceMono, fontSize: 17, color: COLORS.grey, fontWeight: 700 }}>
            NEPAL EXAMPLES:
          </span>
          {p.examples.map((ex) => (
            <div
              key={ex}
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: COLORS.obsidian,
                border: `2px solid ${p.accent}`,
                fontFamily: jakarta,
                fontWeight: 800,
                fontSize: 22,
                color: COLORS.chalk,
              }}
            >
              {ex}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ExamTipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 215,
          padding: 34,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          transform: `scale(${0.92 + pop * 0.08})`,
          boxShadow: `0 0 48px ${COLORS.amber}26`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <Sparkles size={36} color={COLORS.amber} />
          <div style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.amber, fontWeight: 700 }}>
            TU BIM 5M + 2M EXAM CHEAT CODE
          </div>
        </div>

        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 38, lineHeight: 1.22, color: COLORS.chalk }}>
          List all 4 Modern Types + Nepal examples for{" "}
          <span style={{ color: COLORS.amber }}>5 Marks</span>. Define Technopreneur&apos;s{" "}
          <span style={{ color: COLORS.emerald }}>core software product</span> for{" "}
          <span style={{ color: COLORS.amber }}>2 Marks</span>!
        </div>

        {/* Mini 2x2 Bento Recap */}
        <div
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {PERSONAS.map((p) => (
            <div
              key={p.id}
              style={{
                padding: 18,
                borderRadius: 16,
                backgroundColor: COLORS.obsidian,
                border: `2px solid ${p.accent}88`,
              }}
            >
              <div style={{ fontFamily: spaceMono, fontSize: 16, fontWeight: 700, color: p.accent }}>
                {p.num}. {p.title}
              </div>
              <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 20, color: COLORS.chalk, marginTop: 6 }}>
                {p.examples[0]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BrandOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 12, stiffness: 180 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 380,
          padding: "56px 36px",
          borderRadius: 32,
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 28,
          transform: `scale(${0.86 + pop * 0.14})`,
          boxShadow: `0 0 70px ${COLORS.amber}33`,
        }}
      >
        <IefeMonogram size={170} />
        <div
          style={{
            fontFamily: jakarta,
            fontWeight: 800,
            fontSize: 52,
            lineHeight: 1.15,
            color: COLORS.chalk,
            letterSpacing: 1.5,
          }}
        >
          I EXPLAINED FOR{" "}
          <span style={{ color: COLORS.amber }}>YOUR EASE</span>
        </div>
        <div style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.grey }}>
          IT248 // TOPIC 1.2 • MODERN TYPES OF ENTREPRENEURS
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel7Comp: React.FC = () => {
  return (
    <AbsoluteFill>
      <BentoCanvas />

      {/* Audio: VO + BGM (-22dB / 0.08) */}
      <Audio src={staticFile("reel7/vo_reel7.mp3")} volume={1.0} />
      <Audio src={staticFile("reel7/bgm_reel7.mp3")} volume={0.08} loop />

      {/* Persistent Top-Left IEFE Monogram Bug (60, 60) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          display: "flex",
          alignItems: "center",
          gap: 14,
          zIndex: 50,
        }}
      >
        <IefeMonogram size={68} />
        <div
          style={{
            fontFamily: jakarta,
            fontWeight: 800,
            fontSize: 26,
            color: COLORS.chalk,
            letterSpacing: 1,
          }}
        >
          IEFE
        </div>
      </div>

      {/* Top-Right Subject Tag inside Safe Header */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 72,
          padding: "8px 16px",
          borderRadius: 10,
          backgroundColor: COLORS.slate,
          border: `1.5px solid ${COLORS.amber}`,
          fontFamily: spaceMono,
          fontSize: 18,
          color: COLORS.amber,
          zIndex: 50,
        }}
      >
        IT248 // REEL 07
      </div>

      {/* Scene 1: Rapid-Fire 4-Card Checklist Hook */}
      <Sequence from={0} durationInFrames={291}>
        <Audio src={staticFile("reel7/sub_thud.wav")} volume={0.18} endAt={24} />
        <HookChecklistScene />
      </Sequence>

      {/* Scenes 2-5: 4 Modern Entrepreneur Persona Cards */}
      {PERSONAS.map((p) => (
        <Sequence key={p.id} from={p.start} durationInFrames={p.duration}>
          <Audio src={staticFile(`reel7/${p.sfx}`)} volume={0.18} endAt={22} />
          <PersonaCardScene p={p} />
        </Sequence>
      ))}

      {/* Scene 6: Exam-Marks Tip & 2x2 Bento Recap */}
      <Sequence from={1760} durationInFrames={250}>
        <Audio src={staticFile("reel7/ui_ping.wav")} volume={0.16} endAt={20} />
        <ExamTipScene />
      </Sequence>

      {/* Scene 7: 2s IEFE Brand Outro */}
      <Sequence from={2010} durationInFrames={60}>
        <Audio src={staticFile("reel7/sub_thud.wav")} volume={0.18} endAt={24} />
        <BrandOutroScene />
      </Sequence>

      {/* VTT-Synced Captions inside Shorts Safe Zone (y=1265..1380) */}
      <LiveCaptionBar />
    </AbsoluteFill>
  );
};
