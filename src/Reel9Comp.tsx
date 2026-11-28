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
  AlertTriangle,
  Banknote,
  Code2,
  Compass,
  Cpu,
  Flame,
  Gauge,
  Headphones,
  Megaphone,
  Network,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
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
  chalk: "#F5F5F3",
  grey: "#8C96A6",
  red: "#E63946",
  amber: "#FFB800",
  grid: "#1D2842",
  traceDim: "#2A3958",
  mint: "#22C55E",
};

export const REEL9_DURATION = 2385; // 79.50s @ 30fps

type TraitWaypoint = {
  index: number;
  start: number;
  duration: number;
  code: string;
  shortLabel: string;
  title: string;
  formal: string;
  analogy: string;
  caption: string;
  badges: { name: string; tag: string; color: string }[];
  sfx: "sfx_snap.wav" | "sfx_radar_ping.wav" | "sfx_sub_thud.wav";
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
};

const TRAITS: TraitWaypoint[] = [
  {
    index: 1,
    start: 406,
    duration: 300,
    code: "TRAIT 01",
    shortLabel: "VISION",
    title: "VISION & OPPORTUNITY",
    formal: "Spotting unmet market gaps early & framing scalable solutions.",
    analogy: "Everyone complained about office lunch; Foodmandu built an app for it.",
    caption: "01. Vision & Opportunity: Foodmandu spotting office-lunch demand",
    badges: [{ name: "Foodmandu", tag: "DESK LUNCH DELIVERY", color: COLORS.amber }],
    sfx: "sfx_snap.wav",
    icon: Compass,
  },
  {
    index: 2,
    start: 706,
    duration: 264,
    code: "TRAIT 02",
    shortLabel: "CALC. RISK",
    title: "CALCULATED RISK (MVP)",
    formal: "Breaking big uncertainty into small, affordable MVP experiments.",
    analogy: "Never gamble blindly—test 10 restaurants before onboarding 100s.",
    caption: "02. Calculated Risk: Test 10 restaurants via MVP before 100s",
    badges: [{ name: "MVP Protocol", tag: "10 → 100s ROLLOUT", color: "#38BDF8" }],
    sfx: "sfx_radar_ping.wav",
    icon: Gauge,
  },
  {
    index: 3,
    start: 970,
    duration: 342,
    code: "TRAIT 03",
    shortLabel: "GRIT",
    title: "RESILIENCE & LEARNING VELOCITY",
    formal: "Treating rejections, bugs & cash crunches as data (Duckworth's Grit).",
    analogy: "Blockades and funding winters are just spicy feedback—stay in the game.",
    caption: "03. Resilience & Grit: e-Sewa merchant education & Pathao survival",
    badges: [
      { name: "e-Sewa", tag: "YEARS OF QR EDUCATION", color: COLORS.mint },
      { name: "Pathao", tag: "BLOCKADE & WINTER GRIT", color: COLORS.red },
    ],
    sfx: "sfx_sub_thud.wav",
    icon: Flame,
  },
  {
    index: 4,
    start: 1312,
    duration: 258,
    code: "TRAIT 04",
    shortLabel: "ADAPT",
    title: "ADAPTABILITY & CUSTOMER FOCUS",
    formal: "Pivoting product & payment models to fit local customer reality.",
    analogy: "Low card penetration? Daraz said: 'Cool, pay cash at the door.'",
    caption: "04. Adaptability: Daraz adding Cash-on-Delivery for Nepal",
    badges: [{ name: "Daraz Nepal", tag: "CASH-ON-DELIVERY PIVOT", color: COLORS.amber }],
    sfx: "sfx_snap.wav",
    icon: RefreshCw,
  },
  {
    index: 5,
    start: 1570,
    duration: 241,
    code: "TRAIT 05",
    shortLabel: "LEADERSHIP",
    title: "LEADERSHIP & TEAM BUILDING",
    formal: "Aligning cross-functional engineers, designers & support toward one mission.",
    analogy: "One founder can't write all code, close deals, and answer 500 calls.",
    caption: "05. Leadership: Aligning devs, marketing & merchant support",
    badges: [{ name: "Cross-Functional", tag: "DEV • DESIGN • OPS", color: "#A78BFA" }],
    sfx: "sfx_radar_ping.wav",
    icon: Users,
  },
  {
    index: 6,
    start: 1811,
    duration: 323,
    code: "TRAIT 06 (+1)",
    shortLabel: "ORCHESTRATE",
    title: "RESOURCE ORCHESTRATION",
    formal: "Getting more with less via existing APIs, partnerships & bootstrapping.",
    analogy: "Why build a bank or map when Khalti & Tootle can plug into one?",
    caption: "06. Resource Orchestration: Khalti APIs & Tootle Maps/FB MVP",
    badges: [
      { name: "Khalti", tag: "BANK & TELECOM APIS", color: "#38BDF8" },
      { name: "Tootle", tag: "GOOGLE MAPS + FB GROUPS", color: COLORS.mint },
    ],
    sfx: "sfx_snap.wav",
    icon: Network,
  },
];

const IefeMonogram: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg viewBox="-15 -15 130 130" width={size} height={size} role="img" aria-label="IEFE Monogram">
    <rect x="-15" y="-15" width="130" height="130" rx="18" fill={COLORS.obsidian} stroke={COLORS.traceDim} strokeWidth="3" />
    <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={COLORS.amber} />
    <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={COLORS.chalk} />
    <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={COLORS.chalk} />
    <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={COLORS.chalk} />
    <polygon points="32,34.5 37,38.5 32,39.2" fill={COLORS.amber} />
    <polygon points="50,34.5 45,38.5 50,39.2" fill={COLORS.amber} />
    <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={COLORS.amber} />
  </svg>
);

const BlueprintRadarCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.5) % 60;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: `
            linear-gradient(to right, ${COLORS.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${COLORS.grid} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `${drift}px ${drift}px`,
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: `radial-gradient(${COLORS.amber}20 1.5px, transparent 1.5px)`,
          backgroundSize: "180px 180px",
          backgroundPosition: `${drift}px ${drift}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.amber}12 0%, transparent 70%)`,
          left: 200 + Math.sin(frame / 50) * 35,
          top: 300 + Math.cos(frame / 60) * 45,
          filter: "blur(36px)",
        }}
      />
    </AbsoluteFill>
  );
};

const CaptionBar: React.FC<{ text: string; alert?: boolean }> = ({ text, alert }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      right: 60,
      top: 1270,
      minHeight: 112,
      padding: "16px 26px",
      borderRadius: 18,
      backgroundColor: "rgba(19, 27, 46, 0.95)",
      border: `2px solid ${alert ? COLORS.red : COLORS.amber}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      boxShadow: "0 14px 35px rgba(0,0,0,0.5)",
    }}
  >
    <span style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 29, lineHeight: 1.28, color: COLORS.chalk }}>
      {text}
    </span>
  </div>
);

/** 6-Axis Hexagonal Radar Meter */
const FounderRadarMeter: React.FC<{
  activeIndex: number; // 1..6, or 0 for overview scan
  size?: number;
  sweepFrame?: number;
}> = ({ activeIndex, size = 250, sweepFrame = 0 }) => {
  const cx = 150;
  const cy = 150;
  const maxR = 104;
  const angles = TRAITS.map((_, i) => (-Math.PI / 2) + (i * Math.PI * 2) / 6);

  const ringPoints = (r: number) =>
    angles.map((a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`).join(" ");

  const dataPoints = angles
    .map((a, i) => {
      const idx = i + 1;
      let val = 0.25;
      if (activeIndex === 0) {
        val = 0.85;
      } else if (idx < activeIndex) {
        val = 0.88;
      } else if (idx === activeIndex) {
        val = 0.96;
      } else {
        val = 0.28;
      }
      const r = maxR * val;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(" ");

  const sweepAngle = ((sweepFrame * 4) % 360) * (Math.PI / 180);

  return (
    <svg viewBox="0 0 300 300" width={size} height={size}>
      {[0.33, 0.66, 1].map((scale) => (
        <polygon
          key={scale}
          points={ringPoints(maxR * scale)}
          fill="none"
          stroke={COLORS.traceDim}
          strokeWidth="1.5"
        />
      ))}
      {angles.map((a, i) => {
        const x2 = cx + maxR * Math.cos(a);
        const y2 = cy + maxR * Math.sin(a);
        const lx = cx + (maxR + 24) * Math.cos(a);
        const ly = cy + (maxR + 24) * Math.sin(a);
        const isCurrent = activeIndex === i + 1;
        const isLit = activeIndex === 0 || i + 1 <= activeIndex;
        return (
          <g key={TRAITS[i].code}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={isLit ? COLORS.amber : COLORS.traceDim} strokeWidth="1.5" opacity={0.75} />
            <circle
              cx={x2}
              cy={y2}
              r={isCurrent ? 6 : 4}
              fill={isCurrent ? COLORS.amber : isLit ? COLORS.chalk : COLORS.traceDim}
            />
            <text
              x={lx}
              y={ly + 4}
              fill={isCurrent ? COLORS.amber : isLit ? COLORS.chalk : COLORS.grey}
              fontSize="11"
              fontWeight="700"
              fontFamily={spaceMono}
              textAnchor="middle"
            >
              0{i + 1}
            </text>
          </g>
        );
      })}
      <polygon points={dataPoints} fill={`${COLORS.amber}33`} stroke={COLORS.amber} strokeWidth="2.5" />
      {activeIndex === 0 && (
        <line
          x1={cx}
          y1={cy}
          x2={cx + maxR * Math.cos(sweepAngle)}
          y2={cy + maxR * Math.sin(sweepAngle)}
          stroke={COLORS.amber}
          strokeWidth="2.5"
          opacity={0.85}
        />
      )}
      <circle cx={cx} cy={cy} r="5" fill={COLORS.amber} />
    </svg>
  );
};

/** Custom Visual Prop per Trait */
const TraitVisualProp: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  if (index === 1) {
    // Foodmandu: Office desk + Lunch pin
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <rect x="20" y="76" width="140" height="12" rx="4" fill={COLORS.traceDim} />
        <rect x="34" y="42" width="44" height="34" rx="4" fill={COLORS.obsidian} stroke={COLORS.chalk} strokeWidth="2" />
        <rect x="100" y="50" width="42" height="26" rx="6" fill={COLORS.amber} />
        <text x="121" y="67" fill={COLORS.obsidian} fontSize="11" fontWeight="700" fontFamily={spaceMono} textAnchor="middle">
          LUNCH
        </text>
        <path d="M121,18 C111,18 105,26 105,34 C105,43 121,50 121,50 C121,50 137,43 137,34 C137,26 131,18 121,18 Z" fill={COLORS.red} />
        <circle cx="121" cy="33" r="5" fill={COLORS.chalk} />
      </svg>
    );
  }
  if (index === 2) {
    // Calculated Risk MVP: 10 -> 100s Gauge
    const fillPct = interpolate(frame, [5, 55], [0.1, 0.35], { extrapolateRight: "clamp" });
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <rect x="18" y="24" width="60" height="44" rx="10" fill={COLORS.obsidian} stroke={COLORS.mint} strokeWidth="2.5" />
        <text x="48" y="51" fill={COLORS.mint} fontSize="18" fontWeight="700" fontFamily={spaceMono} textAnchor="middle">
          10
        </text>
        <text x="48" y="84" fill={COLORS.grey} fontSize="10" fontFamily={spaceMono} textAnchor="middle">
          MVP TEST
        </text>
        <path d="M84,46 L104,46" stroke={COLORS.amber} strokeWidth="3" strokeDasharray="4 4" />
        <rect x="110" y="24" width="56" height="44" rx="10" fill={COLORS.obsidian} stroke={COLORS.amber} strokeWidth="2" opacity={0.6 + fillPct} />
        <text x="138" y="51" fill={COLORS.amber} fontSize="16" fontWeight="700" fontFamily={spaceMono} textAnchor="middle">
          100s
        </text>
        <text x="138" y="84" fill={COLORS.grey} fontSize="10" fontFamily={spaceMono} textAnchor="middle">
          SCALE
        </text>
      </svg>
    );
  }
  if (index === 3) {
    // Resilience & Grit: Pulse & Shield
    const pulse = 0.7 + Math.sin(frame / 5) * 0.3;
    return (
      <svg viewBox="0 0 180 120" width="165" height="110">
        <polyline
          points="15,72 42,72 56,94 74,30 92,86 108,52 126,64 165,64"
          fill="none"
          stroke={COLORS.amber}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={pulse}
        />
        <text x="90" y="108" fill={COLORS.grey} fontSize="11" fontFamily={spaceMono} textAnchor="middle">
          FAILURE → DATA → GRIT
        </text>
      </svg>
    );
  }
  if (index === 4) {
    // Adaptability: Daraz COD Parcel
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            padding: "12px 16px",
            borderRadius: 14,
            backgroundColor: COLORS.obsidian,
            border: `2px solid ${COLORS.red}`,
            fontFamily: spaceMono,
            fontSize: 16,
            color: COLORS.red,
            textDecoration: "line-through",
          }}
        >
          CARD ONLY
        </div>
        <span style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.amber }}>→</span>
        <div
          style={{
            padding: "12px 16px",
            borderRadius: 14,
            backgroundColor: COLORS.obsidian,
            border: `2px solid ${COLORS.mint}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: spaceMono,
            fontSize: 17,
            fontWeight: 700,
            color: COLORS.mint,
          }}
        >
          <Banknote size={22} color={COLORS.mint} />
          COD
        </div>
      </div>
    );
  }
  if (index === 5) {
    // Leadership: lucide-react circular badges (no freehand anatomy)
    const team = [
      { icon: Code2, label: "DEV", color: "#38BDF8" },
      { icon: Megaphone, label: "MKT", color: COLORS.amber },
      { icon: Headphones, label: "OPS", color: COLORS.mint },
    ];
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {team.map((t) => {
          const IconComp = t.icon;
          return (
            <div key={t.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: "50%",
                  backgroundColor: COLORS.obsidian,
                  border: `2px solid ${t.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconComp size={26} color={t.color} />
              </div>
              <span style={{ fontFamily: spaceMono, fontSize: 12, color: COLORS.grey }}>{t.label}</span>
            </div>
          );
        })}
      </div>
    );
  }
  // Trait 6: Resource Orchestration APIs
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          backgroundColor: COLORS.obsidian,
          border: `1.5px solid #38BDF8`,
          fontFamily: spaceMono,
          fontSize: 15,
          color: "#38BDF8",
        }}
      >
        BANK API
      </div>
      <Cpu size={24} color={COLORS.amber} />
      <div
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          backgroundColor: COLORS.obsidian,
          border: `1.5px solid ${COLORS.mint}`,
          fontFamily: spaceMono,
          fontSize: 15,
          color: COLORS.mint,
        }}
      >
        MAPS + FB
      </div>
    </div>
  );
};

/** Scene 1: Exam-Trap Warning Hook (0..234) */
const ExamTrapHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 170 } });
  const flip = frame >= 157; // ~5.24s

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 205 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 10,
            backgroundColor: `${COLORS.red}22`,
            border: `1.5px solid ${COLORS.red}`,
            fontFamily: spaceMono,
            fontSize: 19,
            color: COLORS.red,
            marginBottom: 14,
          }}
        >
          <AlertTriangle size={20} color={COLORS.red} />
          EXAM TRAP WARNING // TU MODEL 2026 Q11
        </div>
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 48, lineHeight: 1.14, color: COLORS.chalk }}>
          WRITE <span style={{ color: COLORS.red }}>"PASSION"</span> ALONE &amp;{" "}
          <span style={{ color: COLORS.amber }}>LOSE EASY MARKS!</span>
        </div>
      </div>

      {/* Trap Card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 430,
          padding: 32,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `2.5px solid ${flip ? COLORS.amber : COLORS.red}`,
          transform: `scale(${0.92 + pop * 0.08})`,
          boxShadow: `0 0 40px ${flip ? COLORS.amber : COLORS.red}24`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 18,
            backgroundColor: COLORS.obsidian,
            border: `2px dashed ${COLORS.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: spaceMono, fontSize: 16, color: COLORS.red }}>WHAT STUDENTS WRITE</div>
            <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 30, color: COLORS.grey, textDecoration: "line-through" }}>
              "Entrepreneurs need passion &amp; hard work."
            </div>
          </div>
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: COLORS.red,
              fontFamily: spaceMono,
              fontWeight: 700,
              fontSize: 20,
              color: COLORS.chalk,
            }}
          >
            TRAP!
          </div>
        </div>

        <div
          style={{
            padding: "22px 24px",
            borderRadius: 18,
            backgroundColor: COLORS.obsidian,
            border: `2px solid ${flip ? COLORS.amber : COLORS.traceDim}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: spaceMono, fontSize: 17, color: COLORS.amber, marginBottom: 6 }}>
              WHAT EXAMINERS ACTUALLY GRADE
            </div>
            <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 30, color: COLORS.chalk, lineHeight: 1.3 }}>
              5+1 Research-Backed Traits + Concrete Nepal IT Examples
            </div>
          </div>
          {flip && (
            <Img
              src={staticFile("reel9/sticker_trap.png")}
              style={{ width: 118, height: 118, objectFit: "contain", flexShrink: 0 }}
            />
          )}
        </div>
      </div>

      <CaptionBar
        alert={!flip}
        text={
          flip
            ? "Here is what TU examiners actually grade for 5 marks!"
            : 'Write "passion" in TU Model 2026 Q11 and lose easy marks!'
        }
      />
    </AbsoluteFill>
  );
};

/** Scene 2: Radar Overview (234..406) */
const RadarOverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 205 }}>
        <div style={{ fontFamily: spaceMono, fontSize: 20, color: COLORS.amber, letterSpacing: 2 }}>
          BLUEPRINT // FOUNDER RADAR METER
        </div>
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 46, color: COLORS.chalk, marginTop: 8 }}>
          6 RESEARCH-BACKED <span style={{ color: COLORS.amber }}>IT TRAITS</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 355,
          padding: "28px 30px",
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `2px solid ${COLORS.amber}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `scale(${0.92 + pop * 0.08})`,
        }}
      >
        <FounderRadarMeter activeIndex={0} size={370} sweepFrame={frame} />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          {TRAITS.map((t) => (
            <div
              key={t.code}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: COLORS.obsidian,
                border: `1.5px solid ${COLORS.amber}88`,
                fontFamily: spaceMono,
                fontSize: 17,
                color: COLORS.chalk,
              }}
            >
              0{t.index}. {t.shortLabel}
            </div>
          ))}
        </div>
      </div>

      <CaptionBar text="6 research-backed IT founder traits + concrete Nepal examples" />
    </AbsoluteFill>
  );
};

/** Scenes 3-8: Blueprint Waypoints + Live Radar Meter */
const TraitWaypointScene: React.FC<{ trait: TraitWaypoint }> = ({ trait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 170 } });
  const Icon = trait.icon;

  return (
    <AbsoluteFill>
      {/* Blueprint Waypoint Rail (top: 200) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {TRAITS.map((item, idx) => {
          const active = item.index === trait.index;
          const done = item.index < trait.index;
          return (
            <React.Fragment key={item.code}>
              <div
                style={{
                  width: active ? 56 : 42,
                  height: active ? 56 : 42,
                  borderRadius: "50%",
                  backgroundColor: active ? COLORS.amber : done ? COLORS.traceDim : COLORS.slate,
                  border: `2px solid ${active || done ? COLORS.amber : COLORS.traceDim}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: spaceMono,
                  fontWeight: 700,
                  fontSize: active ? 22 : 17,
                  color: active ? COLORS.obsidian : COLORS.chalk,
                  boxShadow: active ? `0 0 22px ${COLORS.amber}66` : "none",
                }}
              >
                0{item.index}
              </div>
              {idx < TRAITS.length - 1 && (
                <div style={{ flex: 1, height: 3, backgroundColor: done ? COLORS.amber : COLORS.traceDim }} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Header + Mini Radar Row (top: 280) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 280,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundColor: COLORS.slate,
                border: `2px solid ${COLORS.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={32} color={COLORS.amber} strokeWidth={2.2} />
            </div>
            <div style={{ fontFamily: spaceMono, fontSize: 20, color: COLORS.amber, fontWeight: 700 }}>
              {trait.code} // WAYPOINT
            </div>
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 38, lineHeight: 1.14, color: COLORS.chalk }}>
            {trait.title}
          </div>
        </div>

        <div
          style={{
            padding: 8,
            borderRadius: 20,
            backgroundColor: COLORS.slate,
            border: `1.5px solid ${COLORS.traceDim}`,
          }}
        >
          <FounderRadarMeter activeIndex={trait.index} size={175} />
        </div>
      </div>

      {/* Dual-Layer Card + Nepal Example Prop (top: 490) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 490,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          transform: `translateY(${(1 - pop) * 22}px)`,
          opacity: pop,
        }}
      >
        {/* Serious Exam Keyword Layer */}
        <div
          style={{
            padding: "24px 28px",
            borderRadius: 24,
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${COLORS.amber}`,
            boxShadow: `0 0 32px ${COLORS.amber}1C`,
          }}
        >
          <div style={{ fontFamily: spaceMono, fontSize: 17, color: COLORS.amber, marginBottom: 8 }}>
            EXAM-READY DEFINITION
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 32, lineHeight: 1.3, color: COLORS.chalk }}>
            {trait.formal}
          </div>
        </div>

        {/* Witty Analogy Layer */}
        <div
          style={{
            padding: "20px 26px",
            borderRadius: 20,
            backgroundColor: COLORS.obsidian,
            border: `1.5px solid ${COLORS.traceDim}`,
          }}
        >
          <div style={{ fontFamily: spaceMono, fontSize: 16, color: COLORS.grey, marginBottom: 6 }}>
            REALITY CHECK // ANALOGY
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 27, lineHeight: 1.32, color: COLORS.amber }}>
            "{trait.analogy}"
          </div>
        </div>

        {/* Nepal Example + Custom Prop */}
        <div
          style={{
            padding: "20px 26px",
            borderRadius: 22,
            backgroundColor: COLORS.slate,
            border: `2px solid ${COLORS.traceDim}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontFamily: spaceMono, fontSize: 16, color: COLORS.grey }}>NEPAL BENCHMARK</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {trait.badges.map((b) => (
                <div
                  key={b.name}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 12,
                    backgroundColor: COLORS.obsidian,
                    border: `2px solid ${b.color}`,
                  }}
                >
                  <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 23, color: COLORS.chalk }}>{b.name}</div>
                  <div style={{ fontFamily: spaceMono, fontSize: 13, color: b.color }}>{b.tag}</div>
                </div>
              ))}
            </div>
          </div>

          <TraitVisualProp index={trait.index} frame={frame} />
        </div>
      </div>

      <CaptionBar text={trait.caption} />
    </AbsoluteFill>
  );
};

/** Scene 9: Exam Cheat Code (2134..2332) */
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
          top: 260,
          padding: 34,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          transform: `scale(${0.92 + pop * 0.08})`,
          boxShadow: `0 0 48px ${COLORS.amber}26`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Sparkles size={34} color={COLORS.amber} />
            <div style={{ fontFamily: spaceMono, fontSize: 21, color: COLORS.amber, fontWeight: 700 }}>
              TU MODEL 2026 Q11 // 5 MARKS
            </div>
          </div>
          <Img
            src={staticFile("reel9/sticker_win.png")}
            style={{ width: 96, height: 96, objectFit: "contain" }}
          />
        </div>

        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 40, lineHeight: 1.24, color: COLORS.chalk }}>
          Skip vague <span style={{ color: COLORS.red, textDecoration: "line-through" }}>"passion"</span>—list these{" "}
          <span style={{ color: COLORS.amber }}>6 traits + Nepal examples!</span>
        </div>

        <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {[
            "Vision (Foodmandu)",
            "Calc. Risk / MVP",
            "Grit (e-Sewa, Pathao)",
            "Adaptability (Daraz COD)",
            "Leadership",
            "Orchestration (Khalti, Tootle)",
          ].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 16px",
                borderRadius: 12,
                backgroundColor: COLORS.obsidian,
                border: `1.5px solid ${COLORS.mint}99`,
                fontFamily: spaceMono,
                fontSize: 19,
                color: COLORS.chalk,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <ShieldCheck size={18} color={COLORS.mint} />
              {tag}
            </div>
          ))}
        </div>
      </div>

      <CaptionBar text='Skip vague "passion"—list these 6 traits + Nepal examples for 5/5!' />
    </AbsoluteFill>
  );
};

/** Scene 10: 1.77s IEFE Brand Outro (2332..2385) */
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
          I EXPLAINED FOR <span style={{ color: COLORS.amber }}>YOUR EASE</span>
        </div>
        <div style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.grey }}>
          IT248 // TOPIC 1.2 • CHARACTERISTICS
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel9Comp: React.FC = () => {
  return (
    <AbsoluteFill>
      <BlueprintRadarCanvas />

      {/* Audio: VO + Ducked BGM (-22dB / 0.08) */}
      <Audio src={staticFile("reel9/vo_reel9.mp3")} volume={1.0} />
      <Audio src={staticFile("reel9/bgm_reel9.mp3")} volume={0.08} loop />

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
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 26, color: COLORS.chalk, letterSpacing: 1 }}>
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
        IT248 // REEL 09
      </div>

      {/* Scene 1: 0s Exam-Trap Warning Hook */}
      <Sequence from={0} durationInFrames={234}>
        <Audio src={staticFile("reel9/sfx_trap_deny.wav")} volume={0.22} endAt={24} />
        <ExamTrapHookScene />
      </Sequence>

      {/* Scene 2: Radar Overview */}
      <Sequence from={234} durationInFrames={172}>
        <Audio src={staticFile("reel9/sfx_radar_ping.wav")} volume={0.18} endAt={22} />
        <RadarOverviewScene />
      </Sequence>

      {/* Scenes 3-8: 6 Trait Waypoints + Radar Meter */}
      {TRAITS.map((trait) => (
        <Sequence key={trait.code} from={trait.start} durationInFrames={trait.duration}>
          <Audio src={staticFile(`reel9/${trait.sfx}`)} volume={0.18} endAt={22} />
          <TraitWaypointScene trait={trait} />
        </Sequence>
      ))}

      {/* Scene 9: Exam Tip */}
      <Sequence from={2134} durationInFrames={198}>
        <Audio src={staticFile("reel9/sfx_snap.wav")} volume={0.18} endAt={20} />
        <ExamTipScene />
      </Sequence>

      {/* Scene 10: Brand Outro */}
      <Sequence from={2332} durationInFrames={53}>
        <Audio src={staticFile("reel9/sfx_sub_thud.wav")} volume={0.18} endAt={24} />
        <BrandOutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
