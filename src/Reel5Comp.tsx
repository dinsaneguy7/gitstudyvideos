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
import { loadFont as loadMono } from "@remotion/google-fonts/SpaceMono";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Coins,
  Compass,
  FileSpreadsheet,
  Rocket,
  Store,
  Target,
} from "lucide-react";

const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: mono } = loadMono("normal", {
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
  cyan: "#38BDF8",
  emerald: "#10B981",
  border: "#23304C",
};

type RoleKey = "entrepreneur" | "owner" | "manager";

type RoleCardData = {
  role: RoleKey;
  label: string;
  formal: string;
  witty: string;
};

type DiffScene = {
  id: string;
  start: number;
  duration: number;
  code: string;
  dimension: string;
  cards: [RoleCardData, RoleCardData, RoleCardData];
  highlightFrames: [number, number, number];
  punchlineSticker?: {
    src: string;
    atFrame: number;
    label: string;
  };
};

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

// Exact frame timings derived from public/reel5/vo_reel5.vtt at 30fps
const CAPTIONS: CaptionCue[] = [
  { start: 3, end: 116, text: "POV: Three BIM friends graduate Monday." },
  {
    start: 114,
    end: 302,
    text: "One builds eSewa, one opens a grocery, one becomes a bank manager.",
  },
  { start: 302, end: 380, text: "Same degree. Different games." },
  { start: 380, end: 445, text: "One: Primary Goal." },
  { start: 445, end: 529, text: "Entrepreneurs chase disruptive growth." },
  { start: 529, end: 602, text: "Shop owners want steady income." },
  { start: 602, end: 686, text: "Managers optimize existing resources." },
  { start: 686, end: 756, text: "Two: Risk Profile." },
  { start: 756, end: 859, text: "Entrepreneurs take high, calculated risk." },
  { start: 859, end: 956, text: "Shop owners face moderate, predictable risk." },
  { start: 956, end: 998, text: "Managers?" },
  { start: 998, end: 1092, text: "Low personal risk — salary hits monthly." },
  { start: 1092, end: 1152, text: "Three: Approach." },
  { start: 1152, end: 1230, text: "Entrepreneurs create new markets." },
  { start: 1230, end: 1311, text: "Shop owners replicate a proven model." },
  { start: 1311, end: 1396, text: "Managers execute established targets." },
  { start: 1396, end: 1447, text: "Four: Scale." },
  { start: 1447, end: 1539, text: "Entrepreneurs build scalable tech disruption." },
  { start: 1539, end: 1601, text: "Shop owners stay local." },
  { start: 1601, end: 1682, text: "Managers drive incremental efficiency." },
  { start: 1682, end: 1746, text: "Five: Examples." },
  {
    start: 1746,
    end: 1883,
    text: "eSewa or Pathao, a neighborhood grocery, and a bank branch manager.",
  },
  {
    start: 1883,
    end: 2092,
    text: "3 Similarities: Resource management, planning, & customer value.",
  },
  {
    start: 2092,
    end: 2250,
    text: "5-Mark Hack: Draw the 3-column table + list 3 similarities below.",
  },
  { start: 2250, end: 2325, text: "I Explained For Your Ease." },
];

const DIFF_SCENES: DiffScene[] = [
  {
    id: "diff-1",
    start: 380,
    duration: 306,
    code: "DIFF 01 // PRIMARY GOAL",
    dimension: "What Drives Them?",
    highlightFrames: [65, 149, 222],
    cards: [
      {
        role: "entrepreneur",
        label: "ENTREPRENEUR",
        formal: "Innovation, disruption & high-growth value",
        witty: "Trying to rewrite the whole rulebook",
      },
      {
        role: "owner",
        label: "SMALL BIZ OWNER",
        formal: "Stable personal income & steady operation",
        witty: "Paying bills without losing sleep",
      },
      {
        role: "manager",
        label: "CORP MANAGER",
        formal: "Optimize existing organization resources",
        witty: "Making the big machine purr",
      },
    ],
  },
  {
    id: "diff-2",
    start: 686,
    duration: 406,
    code: "DIFF 02 // RISK PROFILE",
    dimension: "Who Takes the Hit?",
    highlightFrames: [70, 173, 270],
    cards: [
      {
        role: "entrepreneur",
        label: "ENTREPRENEUR",
        formal: "High calculated risk (capital & market)",
        witty: "Betting savings & sleep on a maybe",
      },
      {
        role: "owner",
        label: "SMALL BIZ OWNER",
        formal: "Moderate, predictable business risk",
        witty: "Known local demand, steady stakes",
      },
      {
        role: "manager",
        label: "CORP MANAGER",
        formal: "Low personal financial risk (salaried)",
        witty: "Salary hits every month regardless",
      },
    ],
    punchlineSticker: {
      src: "reel5/sticker_happy.png",
      atFrame: 312,
      label: "SALARY DAY",
    },
  },
  {
    id: "diff-3",
    start: 1092,
    duration: 304,
    code: "DIFF 03 // APPROACH",
    dimension: "How Do They Play?",
    highlightFrames: [60, 139, 219],
    cards: [
      {
        role: "entrepreneur",
        label: "ENTREPRENEUR",
        formal: "Creates new markets or transforms industry",
        witty: "Builds a brand-new playbook from zero",
      },
      {
        role: "owner",
        label: "SMALL BIZ OWNER",
        formal: "Replicates a proven local business model",
        witty: "Copy-pastes what already works nearby",
      },
      {
        role: "manager",
        label: "CORP MANAGER",
        formal: "Executes established processes & targets",
        witty: "Hits quarterly KPIs inside the system",
      },
    ],
  },
  {
    id: "diff-4",
    start: 1396,
    duration: 286,
    code: "DIFF 04 // SCALE & INNOVATION",
    dimension: "How Big Can It Get?",
    highlightFrames: [51, 143, 205],
    cards: [
      {
        role: "entrepreneur",
        label: "ENTREPRENEUR",
        formal: "Scalable, disruptive tech/model growth",
        witty: "One app, one million users",
      },
      {
        role: "owner",
        label: "SMALL BIZ OWNER",
        formal: "Local steady footprint, low disruption",
        witty: "Owns the loyal neighborhood block",
      },
      {
        role: "manager",
        label: "CORP MANAGER",
        formal: "Incremental efficiency at org scale",
        witty: "Tunes an already massive engine",
      },
    ],
  },
];

const ROLE_META: Record<
  RoleKey,
  {
    accent: string;
    Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
    tag: string;
  }
> = {
  entrepreneur: { accent: COLORS.amber, Icon: Rocket, tag: "FOUNDER" },
  owner: { accent: COLORS.cyan, Icon: Store, tag: "OWNER" },
  manager: { accent: COLORS.emerald, Icon: BriefcaseBusiness, tag: "MANAGER" },
};

const IefeMonogramBug: React.FC = () => (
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
    <svg viewBox="-15 -15 130 130" width={62} height={62} role="img" aria-label="IEFE Monogram">
      <rect x="-15" y="-15" width="130" height="130" rx="18" fill={COLORS.obsidian} stroke={COLORS.border} strokeWidth="3" />
      <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={COLORS.amber} />
      <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={COLORS.chalk} />
      <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={COLORS.chalk} />
      <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={COLORS.chalk} />
      <polygon points="32,34.5 37,38.5 32,39.2" fill={COLORS.amber} />
      <polygon points="50,34.5 45,38.5 50,39.2" fill={COLORS.amber} />
      <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={COLORS.amber} />
    </svg>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span
        style={{
          fontFamily: mono,
          fontSize: 16,
          fontWeight: 700,
          color: COLORS.amber,
          letterSpacing: "0.14em",
        }}
      >
        IEFE // IT248
      </span>
      <span
        style={{
          fontFamily: mono,
          fontSize: 12,
          color: COLORS.grey,
          letterSpacing: "0.08em",
        }}
      >
        FORENSIC DOSSIER #05
      </span>
    </div>
  </div>
);

const ForensicGridBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.4) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage:
            "linear-gradient(to right, rgba(140,150,166,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(140,150,166,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          backgroundPosition: `${drift}px ${drift}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,184,0,0.09) 0%, transparent 68%)",
          left: 180,
          top: 320 + Math.sin(frame / 45) * 30,
        }}
      />
      {/* Subtle safe-zone hairline at y=1440 */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1440,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(140,150,166,0.22), transparent)",
        }}
      />
    </AbsoluteFill>
  );
};

// Custom SVG Props for Nepal / TU BIM Examples
const DigitalWalletSvg: React.FC = () => (
  <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
    <rect x="8" y="14" width="64" height="52" rx="12" fill="#0F172A" stroke={COLORS.amber} strokeWidth="3" />
    <path d="M18 32H62" stroke={COLORS.amber} strokeWidth="2.5" strokeDasharray="4 4" />
    <circle cx="54" cy="48" r="8" fill={COLORS.amber} opacity="0.22" stroke={COLORS.amber} strokeWidth="2.5" />
    <path d="M22 46H40M22 54H34" stroke={COLORS.chalk} strokeWidth="3" strokeLinecap="round" />
    <circle cx="62" cy="18" r="8" fill={COLORS.emerald} />
    <path d="M59 18L61 20L65 16" stroke={COLORS.obsidian} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GroceryAwningSvg: React.FC = () => (
  <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
    <rect x="12" y="34" width="56" height="34" rx="6" fill="#0F172A" stroke={COLORS.cyan} strokeWidth="3" />
    <path d="M8 22H72L66 36H14L8 22Z" fill={COLORS.cyan} opacity="0.25" stroke={COLORS.cyan} strokeWidth="3" strokeLinejoin="round" />
    <path d="M24 22V36M40 22V36M56 22V36" stroke={COLORS.cyan} strokeWidth="2.5" />
    <rect x="22" y="44" width="16" height="16" rx="3" fill={COLORS.chalk} opacity="0.18" stroke={COLORS.chalk} strokeWidth="2" />
    <rect x="44" y="44" width="14" height="24" rx="2" fill={COLORS.cyan} opacity="0.35" />
  </svg>
);

const BankPillarSvg: React.FC = () => (
  <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
    <path d="M12 28L40 12L68 28H12Z" fill={COLORS.emerald} opacity="0.25" stroke={COLORS.emerald} strokeWidth="3" strokeLinejoin="round" />
    <rect x="16" y="34" width="8" height="24" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="36" y="34" width="8" height="24" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="56" y="34" width="8" height="24" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="10" y="60" width="60" height="8" rx="3" fill={COLORS.emerald} />
  </svg>
);

const RoleAvatarBadge: React.FC<{ role: RoleKey; size?: number }> = ({ role, size = 56 }) => {
  const { accent, Icon } = ROLE_META[role];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `${accent}1F`,
        border: `2px solid ${accent}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Icon size={Math.round(size * 0.5)} color={accent} strokeWidth={2.2} />
    </div>
  );
};

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cards: { role: RoleKey; title: string; sub: string; delay: number; badge: string }[] = [
    { role: "entrepreneur", title: "eSewa / Tech Founder", sub: "Builds a new market", delay: 114, badge: "HIGH RISK" },
    { role: "owner", title: "Neighborhood Grocery", sub: "Runs a proven shop", delay: 174, badge: "STEADY" },
    { role: "manager", title: "Bank Branch Manager", sub: "Leads an existing org", delay: 234, badge: "SALARIED" },
  ];

  const stickerScale = spring({
    frame: Math.max(0, frame - 302),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px", justifyContent: "flex-start" }}>
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 24}px)`,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(230, 57, 70, 0.16)",
            border: `1.5px solid ${COLORS.red}`,
            marginBottom: 16,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: COLORS.red }} />
          <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: COLORS.red, letterSpacing: "0.1em" }}>
            COLD OPEN // TU BIM GRADUATION
          </span>
        </div>

        <h1
          style={{
            fontFamily: jakarta,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.12,
            color: COLORS.chalk,
            margin: 0,
          }}
        >
          3 BIM Friends. <span style={{ color: COLORS.amber }}>3 Different Games.</span>
        </h1>
        <p
          style={{
            fontFamily: mono,
            fontSize: 22,
            color: COLORS.grey,
            marginTop: 12,
            marginBottom: 0,
          }}
        >
          Entrepreneur vs. Small Business Owner vs. Corporate Manager
        </p>
      </div>

      {/* 3-Column Dossier Intro Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {cards.map((c) => {
          const s = spring({
            frame: Math.max(0, frame - c.delay),
            fps,
            config: { damping: 14, stiffness: 130 },
          });
          const { accent } = ROLE_META[c.role];
          const active = frame >= c.delay;
          return (
            <div
              key={c.role}
              style={{
                backgroundColor: COLORS.slate,
                border: `2px solid ${active ? accent : COLORS.border}`,
                borderRadius: 20,
                padding: "22px 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: active ? s : 0.28,
                transform: `translateX(${active ? (1 - s) * 32 : 0}px)`,
                boxShadow: active ? `0 10px 30px ${accent}18` : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <RoleAvatarBadge role={c.role} size={64} />
                <div>
                  <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk }}>
                    {c.title}
                  </div>
                  <div style={{ fontFamily: jakarta, fontSize: 22, color: COLORS.grey, marginTop: 4 }}>{c.sub}</div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: accent,
                  padding: "8px 14px",
                  borderRadius: 10,
                  backgroundColor: `${accent}18`,
                  border: `1px solid ${accent}55`,
                }}
              >
                {c.badge}
              </div>
            </div>
          );
        })}
      </div>

      {/* Punchline sticker at f=302 */}
      {frame >= 302 && (
        <div
          style={{
            marginTop: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            transform: `scale(${stickerScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.chalk,
              borderRadius: 18,
              padding: 8,
              border: `3px solid ${COLORS.amber}`,
            }}
          >
            <Img src={staticFile("reel5/sticker_think.png")} style={{ width: 92, height: 92, objectFit: "contain" }} />
          </div>
          <div
            style={{
              backgroundColor: COLORS.slate,
              border: `2px solid ${COLORS.amber}`,
              borderRadius: 16,
              padding: "16px 24px",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 16, color: COLORS.amber, fontWeight: 700 }}>
              EXAM TRAP ALERT
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: COLORS.chalk }}>
              Same BIM degree — never mix them up!
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const DiffDossierScene: React.FC<{ scene: DiffScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const activeIdx =
    frame >= scene.highlightFrames[2]
      ? 2
      : frame >= scene.highlightFrames[1]
        ? 1
        : frame >= scene.highlightFrames[0]
          ? 0
          : -1;

  return (
    <AbsoluteFill style={{ padding: "190px 52px 500px 52px", justifyContent: "flex-start" }}>
      {/* Forensic Dossier Header */}
      <div
        style={{
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 18}px)`,
          marginBottom: 24,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.12em" }}>
          {scene.code}
        </div>
        <h2 style={{ fontFamily: jakarta, fontSize: 48, fontWeight: 800, color: COLORS.chalk, margin: "6px 0 0 0" }}>
          {scene.dimension}
        </h2>
      </div>

      {/* 3-Column / Stacked Forensic Comparison Dossier */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {scene.cards.map((card, idx) => {
          const { accent, tag } = ROLE_META[card.role];
          const isFocused = activeIdx === idx;
          const isRevealed = frame >= scene.highlightFrames[idx];
          const cardPop = spring({
            frame: Math.max(0, frame - scene.highlightFrames[idx]),
            fps,
            config: { damping: 13, stiffness: 135 },
          });

          return (
            <div
              key={card.role}
              style={{
                backgroundColor: COLORS.slate,
                borderRadius: 20,
                padding: "22px 26px",
                border: `2.5px solid ${isFocused ? accent : isRevealed ? `${accent}70` : COLORS.border}`,
                opacity: isRevealed ? 1 : 0.32,
                transform: `scale(${isFocused ? 1 + 0.02 * cardPop : 1})`,
                boxShadow: isFocused ? `0 12px 32px ${accent}24` : "none",
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <RoleAvatarBadge role={card.role} size={62} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: accent, letterSpacing: "0.08em" }}>
                    {card.label}
                  </span>
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 13,
                      color: COLORS.grey,
                      padding: "3px 10px",
                      borderRadius: 6,
                      backgroundColor: COLORS.obsidian,
                    }}
                  >
                    {tag}
                  </span>
                </div>
                {/* Dual-Layer Humorous Note: Formal TU keyword on top, witty 1-line analogy below */}
                <div style={{ fontFamily: jakarta, fontSize: 27, fontWeight: 700, color: COLORS.chalk, lineHeight: 1.25 }}>
                  {card.formal}
                </div>
                <div
                  style={{
                    fontFamily: jakarta,
                    fontSize: 21,
                    fontWeight: 500,
                    color: COLORS.amber,
                    marginTop: 6,
                    fontStyle: "italic",
                  }}
                >
                  “{card.witty}”
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional punchline reaction sticker */}
      {scene.punchlineSticker && frame >= scene.punchlineSticker.atFrame && (
        <div
          style={{
            marginTop: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 14,
            transform: `scale(${spring({
              frame: frame - scene.punchlineSticker.atFrame,
              fps,
              config: { damping: 11, stiffness: 160 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: mono,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.emerald,
              backgroundColor: COLORS.slate,
              border: `2px solid ${COLORS.emerald}`,
              borderRadius: 12,
              padding: "10px 16px",
            }}
          >
            {scene.punchlineSticker.label}
          </div>
          <div
            style={{
              backgroundColor: COLORS.chalk,
              borderRadius: 16,
              padding: 6,
              border: `2.5px solid ${COLORS.emerald}`,
            }}
          >
            <Img
              src={staticFile(scene.punchlineSticker.src)}
              style={{ width: 84, height: 84, objectFit: "contain" }}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const ExamplesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    {
      role: "entrepreneur" as RoleKey,
      name: "eSewa / Pathao",
      formal: "Digital disruption creating new markets in Nepal",
      witty: "Turned cash queues & street hailing into apps",
      SvgProp: DigitalWalletSvg,
      delay: 48,
    },
    {
      role: "owner" as RoleKey,
      name: "Neighborhood Grocery",
      formal: "Proven local retail model for steady income",
      witty: "Every tol needs daal, chaamal & emergency Wai Wai",
      SvgProp: GroceryAwningSvg,
      delay: 98,
    },
    {
      role: "manager" as RoleKey,
      name: "Bank Branch Manager",
      formal: "Administers existing corporate systems & targets",
      witty: "Didn't build the bank — keeps it running smooth",
      SvgProp: BankPillarSvg,
      delay: 148,
    },
  ];

  return (
    <AbsoluteFill style={{ padding: "190px 52px 500px 52px", justifyContent: "flex-start" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.12em" }}>
          DIFF 05 // NEPAL & TU BIM EXAMPLES
        </div>
        <h2 style={{ fontFamily: jakarta, fontSize: 46, fontWeight: 800, color: COLORS.chalk, margin: "6px 0 0 0" }}>
          Write These in Your Exam
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {items.map((item) => {
          const { accent } = ROLE_META[item.role];
          const s = spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: { damping: 13, stiffness: 130 },
          });
          const active = frame >= item.delay;
          return (
            <div
              key={item.name}
              style={{
                backgroundColor: COLORS.slate,
                border: `2.5px solid ${active ? accent : COLORS.border}`,
                borderRadius: 20,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: active ? 1 : 0.3,
                transform: `translateY(${active ? (1 - s) * 18 : 0}px)`,
              }}
            >
              <item.SvgProp />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: accent }}>
                  {item.role.toUpperCase()} EXAMPLE
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk, marginTop: 2 }}>
                  {item.name}
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 21, color: COLORS.chalk, opacity: 0.9, marginTop: 4 }}>
                  {item.formal}
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.amber, fontStyle: "italic", marginTop: 4 }}>
                  “{item.witty}”
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SimilaritiesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = [
    {
      num: "01",
      title: "Resource Management",
      formal: "All 3 allocate people, capital, and time",
      witty: "Everyone juggles budgets & deadlines",
      Icon: Coins,
      delay: 30,
    },
    {
      num: "02",
      title: "Decision-Making & Planning",
      formal: "All 3 set goals, solve problems, and plan execution",
      witty: "No winging it — plans keep the lights on",
      Icon: Compass,
      delay: 85,
    },
    {
      num: "03",
      title: "Customer & Value Focus",
      formal: "All 3 survive only by delivering customer value",
      witty: "No happy customers = game over for all three",
      Icon: Target,
      delay: 140,
    },
  ];

  return (
    <AbsoluteFill style={{ padding: "190px 52px 500px 52px", justifyContent: "flex-start" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: COLORS.emerald, letterSpacing: "0.12em" }}>
          SHARED DNA // 3 SIMILARITIES
        </div>
        <h2 style={{ fontFamily: jakarta, fontSize: 46, fontWeight: 800, color: COLORS.chalk, margin: "6px 0 0 0" }}>
          Where All 3 Overlap
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {rows.map((r) => {
          const active = frame >= r.delay;
          const s = spring({
            frame: Math.max(0, frame - r.delay),
            fps,
            config: { damping: 14, stiffness: 135 },
          });
          return (
            <div
              key={r.num}
              style={{
                backgroundColor: COLORS.slate,
                border: `2px solid ${active ? COLORS.emerald : COLORS.border}`,
                borderRadius: 20,
                padding: "22px 26px",
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: active ? 1 : 0.3,
                transform: `translateX(${active ? (1 - s) * 24 : 0}px)`,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  backgroundColor: `${COLORS.emerald}22`,
                  border: `2px solid ${COLORS.emerald}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <r.Icon size={28} color={COLORS.emerald} strokeWidth={2.2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <CheckCircle2 size={22} color={COLORS.emerald} />
                  <span style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: COLORS.chalk }}>
                    {r.title}
                  </span>
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 22, color: COLORS.chalk, opacity: 0.9, marginTop: 6 }}>
                  {r.formal}
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.amber, fontStyle: "italic", marginTop: 4 }}>
                  “{r.witty}”
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ExamHackAndOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..158: 5-mark exam hack; 158..233 (~2.5s): "I EXPLAINED FOR YOUR EASE" outro
  const isOutro = frame >= 158;
  const hackSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const outroSpring = spring({
    frame: Math.max(0, frame - 158),
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  if (isOutro) {
    return (
      <AbsoluteFill
        style={{
          padding: "240px 60px 520px 60px",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${0.92 + 0.08 * outroSpring})`,
            opacity: outroSpring,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <svg viewBox="-15 -15 130 130" width={150} height={150} role="img" aria-label="IEFE Monogram Outro">
            <rect x="-15" y="-15" width="130" height="130" rx="20" fill={COLORS.slate} stroke={COLORS.amber} strokeWidth="3" />
            <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={COLORS.amber} />
            <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={COLORS.chalk} />
            <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={COLORS.chalk} />
            <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={COLORS.chalk} />
            <polygon points="32,34.5 37,38.5 32,39.2" fill={COLORS.amber} />
            <polygon points="50,34.5 45,38.5 50,39.2" fill={COLORS.amber} />
            <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={COLORS.amber} />
          </svg>
          <div
            style={{
              fontFamily: jakarta,
              fontSize: 54,
              fontWeight: 800,
              color: COLORS.amber,
              letterSpacing: "0.06em",
              lineHeight: 1.15,
            }}
          >
            I EXPLAINED
            <br />
            FOR YOUR EASE
          </div>
          <div style={{ fontFamily: mono, fontSize: 20, color: COLORS.grey, letterSpacing: "0.12em" }}>
            IT248 // TU BIM 8TH SEM
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ padding: "220px 56px 500px 56px", justifyContent: "flex-start" }}>
      <div
        style={{
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          borderRadius: 24,
          padding: "36px 32px",
          transform: `scale(${0.94 + 0.06 * hackSpring})`,
          opacity: hackSpring,
          boxShadow: "0 16px 40px rgba(255, 184, 0, 0.16)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              backgroundColor: `${COLORS.amber}22`,
              border: `2px solid ${COLORS.amber}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FileSpreadsheet size={28} color={COLORS.amber} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: COLORS.amber }}>
              GROUP B // 5-MARK EXAM HACK
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: COLORS.chalk }}>
              How to Score 5 / 5
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 14 }}>
          {[
            "1. Draw the 3-column comparison table (Goal, Risk, Approach, Scale, Examples).",
            "2. Include Nepal examples: eSewa / Pathao vs. Grocery vs. Bank Manager.",
            "3. Add the 3 Similarities checklist right below the table.",
          ].map((tip, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                backgroundColor: COLORS.obsidian,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 14,
                padding: "16px 18px",
              }}
            >
              <BadgeCheck size={24} color={COLORS.emerald} style={{ flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 600, color: COLORS.chalk, lineHeight: 1.3 }}>
                {tip}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SafeZoneCaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCue = CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  if (!activeCue) return null;

  const localFrame = frame - activeCue.start;
  const opacity = interpolate(localFrame, [0, 5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1230,
        maxHeight: 180,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(19, 27, 46, 0.92)",
          border: `2px solid ${COLORS.amber}`,
          borderRadius: 16,
          padding: "16px 26px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        <span
          style={{
            fontFamily: jakarta,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.chalk,
            lineHeight: 1.25,
          }}
        >
          {activeCue.text}
        </span>
      </div>
    </div>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, (frame / durationInFrames) * 100);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1412,
        height: 5,
        borderRadius: 99,
        backgroundColor: "rgba(140, 150, 166, 0.22)",
        overflow: "hidden",
      }}
    >
      <div style={{ width: `${pct}%`, height: "100%", backgroundColor: COLORS.amber }} />
    </div>
  );
};

export const Reel5Comp: React.FC = () => {
  const thudFrames = [0, 1883, 2092];
  const paperFrames = [380, 686, 1092, 1396, 1682];
  const clickFrames = [114, 445, 756, 1152, 1447, 1746];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <ForensicGridBackground />
      <IefeMonogramBug />

      {/* Audio Bed */}
      <Audio src={staticFile("reel5/vo_reel5.mp3")} volume={1.0} />
      <Audio src={staticFile("reel5/bgm_reel5.mp3")} volume={0.08} loop />

      {thudFrames.map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={45}>
          <Audio src={staticFile("reel5/sfx_thud.wav")} volume={0.22} />
        </Sequence>
      ))}
      {paperFrames.map((f) => (
        <Sequence key={`paper-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("reel5/sfx_paper.wav")} volume={0.18} />
        </Sequence>
      ))}
      {clickFrames.map((f) => (
        <Sequence key={`click-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("reel5/sfx_click.wav")} volume={0.16} />
        </Sequence>
      ))}

      {/* Visual Sequences strictly synced to vo_reel5.vtt */}
      <Sequence from={0} durationInFrames={380}>
        <HookScene />
      </Sequence>

      {DIFF_SCENES.map((scene) => (
        <Sequence key={scene.id} from={scene.start} durationInFrames={scene.duration}>
          <DiffDossierScene scene={scene} />
        </Sequence>
      ))}

      <Sequence from={1682} durationInFrames={201}>
        <ExamplesScene />
      </Sequence>

      <Sequence from={1883} durationInFrames={209}>
        <SimilaritiesScene />
      </Sequence>

      <Sequence from={2092} durationInFrames={233}>
        <ExamHackAndOutroScene />
      </Sequence>

      <SafeZoneCaptionBar />
      <ProgressBar />
    </AbsoluteFill>
  );
};
