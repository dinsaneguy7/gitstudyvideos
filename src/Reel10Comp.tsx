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
  AlertTriangle,
  BadgeCheck,
  ChefHat,
  Compass,
  FileSpreadsheet,
  GitBranch,
  Handshake,
  ShieldAlert,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  UserCheck,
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

type LogicSide = {
  label: string;
  formal: string;
  witty: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
};

type FlowchartBasis = {
  id: string;
  start: number;
  duration: number;
  code: string;
  question: string;
  causationStart: number; // local frame
  effectuationStart: number; // local frame
  causation: LogicSide;
  effectuation: LogicSide;
  sticker?: {
    src: string;
    atLocalFrame: number;
    label: string;
  };
};

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

// Exact frame timings derived from public/reel10/vo_reel10.vtt at 30fps
const CAPTIONS: CaptionCue[] = [
  { start: 3, end: 111, text: "Cooking from a strict recipe vs. whatever's in your fridge." },
  { start: 111, end: 212, text: "That's Sarasvathy's Causation vs. Effectuation." },
  { start: 212, end: 369, text: "Exam trap: decision logics under uncertainty, NOT founder types." },
  { start: 369, end: 497, text: "One founder uses Effectuation early, Causation when scaling." },
  { start: 497, end: 561, text: "One: Starting Point." },
  { start: 561, end: 678, text: "Causation picks a fixed goal, then gathers resources." },
  { start: 678, end: 838, text: "Effectuation uses available means: Who I am, What I know, Whom I know." },
  { start: 838, end: 907, text: "Two: View of Future." },
  { start: 907, end: 996, text: "Causation forecasts a predictable future." },
  { start: 996, end: 1106, text: "Effectuation sees it as unpredictable and co-created." },
  { start: 1106, end: 1173, text: "Three: Risk Attitude." },
  { start: 1173, end: 1256, text: "Causation chases expected return." },
  { start: 1256, end: 1355, text: "Effectuation caps risk at affordable loss." },
  { start: 1355, end: 1417, text: "Four: Outsiders." },
  { start: 1417, end: 1509, text: "Causation treats rivals as competitors." },
  { start: 1509, end: 1621, text: "Effectuation builds self-selected partner alliances." },
  { start: 1621, end: 1712, text: "Five: Nepal IT Examples." },
  { start: 1712, end: 1821, text: "A bank budgeting NPR 5 crore for a portal is Causation." },
  { start: 1821, end: 1976, text: "Kathmandu CS grads bootstrapping a clinic SaaS MVP is Effectuation." },
  { start: 1976, end: 2177, text: "5-Mark Hack: clarify decision logic, draw 5-basis table, add Nepal examples." },
  { start: 2177, end: 2247, text: "I Explained For Your Ease." },
];

const FLOWCHART_BASES: FlowchartBasis[] = [
  {
    id: "basis-1",
    start: 497,
    duration: 341,
    code: "BASIS 01 // STARTING POINT",
    question: "Where Do You Start?",
    causationStart: 64,
    effectuationStart: 181,
    causation: {
      label: "CAUSATION // GOAL-FIRST",
      formal: "Fixed target first -> acquire exact resources to execute",
      witty: "Buys exact ingredients for a 5-star recipe",
      Icon: Target,
    },
    effectuation: {
      label: "EFFECTUATION // MEANS-FIRST",
      formal: "Available means: Who I am, What I know, Whom I know",
      witty: "Opens the fridge & cooks with what's inside",
      Icon: Compass,
    },
    sticker: {
      src: "reel10/sticker_chef.png",
      atLocalFrame: 220,
      label: "FRIDGE CHEF",
    },
  },
  {
    id: "basis-2",
    start: 838,
    duration: 268,
    code: "BASIS 02 // VIEW OF FUTURE",
    question: "Is the Future Predictable?",
    causationStart: 69,
    effectuationStart: 158,
    causation: {
      label: "CAUSATION // PREDICTIVE",
      formal: "Predictable via market surveys, data & forecasting",
      witty: "Trusts the 5-year Excel forecast chart",
      Icon: TrendingUp,
    },
    effectuation: {
      label: "EFFECTUATION // CO-CREATED",
      formal: "Unpredictable; shaped & co-created through action",
      witty: "Builds the plane while already flying it",
      Icon: Sparkles,
    },
  },
  {
    id: "basis-3",
    start: 1106,
    duration: 249,
    code: "BASIS 03 // RISK ATTITUDE",
    question: "How Much Do You Risk?",
    causationStart: 67,
    effectuationStart: 150,
    causation: {
      label: "CAUSATION // EXPECTED RETURN",
      formal: "Focuses on maximizing expected financial upside",
      witty: "Bets big chasing the highest projected ROI",
      Icon: TrendingUp,
    },
    effectuation: {
      label: "EFFECTUATION // AFFORDABLE LOSS",
      formal: "Limits downside to what you can afford to lose",
      witty: "Risks only spare time & existing laptops",
      Icon: ShieldAlert,
    },
  },
  {
    id: "basis-4",
    start: 1355,
    duration: 266,
    code: "BASIS 04 // OUTSIDERS",
    question: "Friends or Rivals?",
    causationStart: 62,
    effectuationStart: 154,
    causation: {
      label: "CAUSATION // COMPETITIVE",
      formal: "Treats outsiders as rivals to beat via barriers",
      witty: "Guards the secret sauce behind NDAs",
      Icon: Swords,
    },
    effectuation: {
      label: "EFFECTUATION // ALLIANCES",
      formal: "Builds partnerships with self-selected stakeholders",
      witty: "Turns early users into co-builders",
      Icon: Handshake,
    },
  },
];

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
        FORENSIC DOSSIER #10
      </span>
    </div>
  </div>
);

const ForensicGridBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.35) % 48;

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
          background: "radial-gradient(circle, rgba(255,184,0,0.08) 0%, transparent 68%)",
          left: 180,
          top: 300 + Math.sin(frame / 45) * 28,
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

// Custom SVG Object Metaphor Props: Strict Recipe Book vs Open Fridge
const RecipeBookSvg: React.FC = () => (
  <svg width="86" height="86" viewBox="0 0 88 88" fill="none">
    <rect x="14" y="10" width="60" height="68" rx="10" fill="#0F172A" stroke={COLORS.cyan} strokeWidth="3" />
    <path d="M26 10V78" stroke={COLORS.cyan} strokeWidth="2.5" strokeDasharray="4 4" />
    <rect x="34" y="22" width="30" height="8" rx="3" fill={COLORS.cyan} opacity="0.35" />
    <path d="M34 40H64M34 52H58M34 64H52" stroke={COLORS.chalk} strokeWidth="3" strokeLinecap="round" />
    <circle cx="64" cy="64" r="10" fill={COLORS.cyan} />
    <path d="M60 64L63 67L68 61" stroke={COLORS.obsidian} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OpenFridgeSvg: React.FC = () => (
  <svg width="86" height="86" viewBox="0 0 88 88" fill="none">
    <rect x="16" y="10" width="44" height="68" rx="8" fill="#0F172A" stroke={COLORS.amber} strokeWidth="3" />
    <path d="M60 12L76 18V70L60 76" fill="#1E293B" stroke={COLORS.amber} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M20 34H56M20 54H56" stroke={COLORS.grey} strokeWidth="2" />
    <circle cx="30" cy="24" r="5" fill={COLORS.red} />
    <rect x="40" y="19" width="10" height="10" rx="2" fill={COLORS.emerald} />
    <circle cx="34" cy="45" r="5.5" fill={COLORS.amber} />
    <rect x="44" y="40" width="8" height="10" rx="2" fill={COLORS.cyan} />
    <rect x="26" y="60" width="22" height="10" rx="3" fill={COLORS.amber} opacity="0.3" stroke={COLORS.amber} strokeWidth="1.5" />
  </svg>
);

const BankPortalSvg: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <path d="M12 26L40 10L68 26H12Z" fill={COLORS.cyan} opacity="0.25" stroke={COLORS.cyan} strokeWidth="3" strokeLinejoin="round" />
    <rect x="18" y="32" width="8" height="22" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="36" y="32" width="8" height="22" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="54" y="32" width="8" height="22" rx="2" fill={COLORS.chalk} opacity="0.85" />
    <rect x="10" y="58" width="60" height="10" rx="3" fill={COLORS.cyan} />
  </svg>
);

const CampusSaasSvg: React.FC = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="10" y="16" width="60" height="40" rx="8" fill="#0F172A" stroke={COLORS.amber} strokeWidth="3" />
    <path d="M24 34L32 40L24 46" stroke={COLORS.amber} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M38 46H54" stroke={COLORS.emerald} strokeWidth="3" strokeLinecap="round" />
    <path d="M6 62H74L68 68H12L6 62Z" fill={COLORS.amber} opacity="0.85" />
    <circle cx="62" cy="24" r="6" fill={COLORS.emerald} />
  </svg>
);

const HookMetaphorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const leftSpring = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14, stiffness: 120 } });
  const rightSpring = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14, stiffness: 120 } });
  const branchSpring = spring({ frame: Math.max(0, frame - 108), fps, config: { damping: 13, stiffness: 135 } });

  return (
    <AbsoluteFill style={{ padding: "190px 54px 500px 54px", justifyContent: "flex-start" }}>
      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * 20}px)`,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 184, 0, 0.14)",
            border: `1.5px solid ${COLORS.amber}`,
            marginBottom: 14,
          }}
        >
          <ChefHat size={18} color={COLORS.amber} />
          <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.1em" }}>
            VISUAL METAPHOR // SARASVATHY (2001)
          </span>
        </div>

        <h1
          style={{
            fontFamily: jakarta,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.12,
            color: COLORS.chalk,
            margin: 0,
          }}
        >
          Recipe Book vs. <span style={{ color: COLORS.amber }}>Open Fridge</span>
        </h1>
      </div>

      {/* Two Object Metaphor Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${COLORS.cyan}`,
            borderRadius: 22,
            padding: "22px 24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: leftSpring,
            transform: `translateX(${(1 - leftSpring) * -28}px)`,
          }}
        >
          <RecipeBookSvg />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.cyan }}>
              CAUSATION LOGIC
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk, marginTop: 2 }}>
              Cook From a Strict Recipe
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: COLORS.grey, marginTop: 4 }}>
              Pick the dish first, then shop for exact ingredients.
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${COLORS.amber}`,
            borderRadius: 22,
            padding: "22px 24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: rightSpring,
            transform: `translateX(${(1 - rightSpring) * 28}px)`,
          }}
        >
          <OpenFridgeSvg />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.amber }}>
              EFFECTUATION LOGIC
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk, marginTop: 2 }}>
              Cook With What's in the Fridge
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: COLORS.grey, marginTop: 4 }}>
              Check your means first, then invent the best meal.
            </div>
          </div>
        </div>
      </div>

      {/* Sarasvathy badge */}
      <div
        style={{
          marginTop: 24,
          backgroundColor: "rgba(16, 185, 129, 0.12)",
          border: `2px solid ${COLORS.emerald}`,
          borderRadius: 18,
          padding: "16px 22px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: branchSpring,
          transform: `scale(${0.92 + 0.08 * branchSpring})`,
        }}
      >
        <GitBranch size={28} color={COLORS.emerald} />
        <span style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 700, color: COLORS.chalk }}>
          Two decision paths — <span style={{ color: COLORS.emerald }}>Saras Sarasvathy (2001)</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};

const ClarificationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trapSpring = spring({ frame, fps, config: { damping: 14, stiffness: 135 } });
  const stageSpring = spring({ frame: Math.max(0, frame - 157), fps, config: { damping: 13, stiffness: 130 } });
  const stickerSpring = spring({ frame: Math.max(0, frame - 165), fps, config: { damping: 11, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "190px 54px 500px 54px", justifyContent: "flex-start" }}>
      {/* Exam Trap Alert */}
      <div
        style={{
          backgroundColor: "rgba(230, 57, 70, 0.14)",
          border: `2.5px solid ${COLORS.red}`,
          borderRadius: 22,
          padding: "24px 26px",
          opacity: trapSpring,
          transform: `translateY(${(1 - trapSpring) * 20}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <AlertTriangle size={28} color={COLORS.red} />
          <span style={{ fontFamily: mono, fontSize: 19, fontWeight: 700, color: COLORS.red, letterSpacing: "0.08em" }}>
            EXAM TRAP // CLARIFICATION
          </span>
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: COLORS.chalk, lineHeight: 1.2 }}>
          Decision Logics Under Uncertainty —{" "}
          <span style={{ color: COLORS.red, textDecoration: "underline" }}>NOT</span> Founder Types!
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 22, color: COLORS.grey, marginTop: 10 }}>
          Never write "Effectual vs. Causal entrepreneur" as separate people.
        </div>
      </div>

      {/* Same Founder Flowchart */}
      <div
        style={{
          marginTop: 24,
          backgroundColor: COLORS.slate,
          border: `2px solid ${COLORS.border}`,
          borderRadius: 22,
          padding: "24px",
          opacity: stageSpring,
          transform: `translateY(${(1 - stageSpring) * 24}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 16 }}>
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
            }}
          >
            <UserCheck size={28} color={COLORS.emerald} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: COLORS.emerald }}>
              SAME FOUNDER LIFECYCLE
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: COLORS.chalk }}>
              Switches Logic by Stage
            </div>
          </div>
        </div>

        {/* Fork SVG */}
        <svg width="100%" height="52" viewBox="0 0 860 52" fill="none">
          <path d="M430 0V20M430 20H210V52M430 20H650V52" stroke={COLORS.grey} strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="430" cy="20" r="6" fill={COLORS.emerald} />
        </svg>

        <div style={{ display: "flex", gap: 16 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.obsidian,
              border: `2px solid ${COLORS.amber}`,
              borderRadius: 16,
              padding: "16px 18px",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: COLORS.amber }}>
              STAGE 1 // EARLY STARTUP
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: COLORS.chalk, marginTop: 4 }}>
              Uses Effectuation
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.grey, marginTop: 4 }}>
              High uncertainty, zero data
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: COLORS.obsidian,
              border: `2px solid ${COLORS.cyan}`,
              borderRadius: 16,
              padding: "16px 18px",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: COLORS.cyan }}>
              STAGE 2 // SCALING UP
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: COLORS.chalk, marginTop: 4 }}>
              Uses Causation
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.grey, marginTop: 4 }}>
              Proven demand, clear KPIs
            </div>
          </div>
        </div>
      </div>

      {/* Punchline Sticker */}
      <div
        style={{
          position: "absolute",
          right: 64,
          top: 980,
          display: "flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: COLORS.slate,
          border: `2px solid ${COLORS.amber}`,
          borderRadius: 18,
          padding: "10px 16px",
          opacity: stickerSpring,
          transform: `scale(${stickerSpring}) rotate(-4deg)`,
        }}
      >
        <Img src={staticFile("reel10/sticker_shock.png")} style={{ width: 68, height: 68, objectFit: "contain" }} />
        <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.amber }}>
          SAME FOUNDER!
        </span>
      </div>
    </AbsoluteFill>
  );
};

const BranchingFlowchartScene: React.FC<{ basis: FlowchartBasis }> = ({ basis }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 135 } });
  const cActive = frame >= basis.causationStart;
  const eActive = frame >= basis.effectuationStart;

  const cSpring = spring({
    frame: Math.max(0, frame - basis.causationStart),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const eSpring = spring({
    frame: Math.max(0, frame - basis.effectuationStart),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  const stickerSpring = basis.sticker
    ? spring({
        frame: Math.max(0, frame - basis.sticker.atLocalFrame),
        fps,
        config: { damping: 12, stiffness: 155 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ padding: "185px 50px 500px 50px", justifyContent: "flex-start" }}>
      {/* Decision Node Header */}
      <div
        style={{
          backgroundColor: COLORS.slate,
          border: `2px solid ${COLORS.amber}`,
          borderRadius: 20,
          padding: "18px 24px",
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 16}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.1em" }}>
          {basis.code}
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 42, fontWeight: 800, color: COLORS.chalk, marginTop: 4 }}>
          {basis.question}
        </div>
      </div>

      {/* Animated Branching Flowchart SVG */}
      <svg width="100%" height="64" viewBox="0 0 980 64" fill="none">
        <path
          d="M490 0V26H235V64"
          stroke={cActive ? COLORS.cyan : COLORS.border}
          strokeWidth={cActive ? 4 : 2.5}
          strokeLinecap="round"
        />
        <path
          d="M490 0V26H745V64"
          stroke={eActive ? COLORS.amber : COLORS.border}
          strokeWidth={eActive ? 4 : 2.5}
          strokeLinecap="round"
        />
        <circle cx="490" cy="26" r="8" fill={COLORS.chalk} />
        <polygon points="227,54 243,54 235,64" fill={cActive ? COLORS.cyan : COLORS.border} />
        <polygon points="737,54 753,54 745,64" fill={eActive ? COLORS.amber : COLORS.border} />
      </svg>

      {/* Two Parallel Branch Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {/* Causation Branch */}
        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${cActive ? COLORS.cyan : COLORS.border}`,
            borderRadius: 22,
            padding: "24px 26px",
            opacity: cActive ? 1 : 0.32,
            transform: `translateX(${cActive ? (1 - cSpring) * -22 : 0}px)`,
            boxShadow: cActive && !eActive ? "0 12px 32px rgba(56, 189, 248, 0.16)" : "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                backgroundColor: `${COLORS.cyan}20`,
                border: `2px solid ${COLORS.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <basis.causation.Icon size={26} color={COLORS.cyan} />
            </div>
            <span style={{ fontFamily: mono, fontSize: 19, fontWeight: 700, color: COLORS.cyan, letterSpacing: "0.06em" }}>
              {basis.causation.label}
            </span>
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: COLORS.chalk, lineHeight: 1.25 }}>
            {basis.causation.formal}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: COLORS.cyan, fontStyle: "italic", marginTop: 8 }}>
            “{basis.causation.witty}”
          </div>
        </div>

        {/* Effectuation Branch */}
        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${eActive ? COLORS.amber : COLORS.border}`,
            borderRadius: 22,
            padding: "24px 26px",
            opacity: eActive ? 1 : 0.32,
            transform: `translateX(${eActive ? (1 - eSpring) * 22 : 0}px)`,
            boxShadow: eActive ? "0 12px 32px rgba(255, 184, 0, 0.16)" : "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                backgroundColor: `${COLORS.amber}20`,
                border: `2px solid ${COLORS.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <basis.effectuation.Icon size={26} color={COLORS.amber} />
            </div>
            <span style={{ fontFamily: mono, fontSize: 19, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.06em" }}>
              {basis.effectuation.label}
            </span>
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: COLORS.chalk, lineHeight: 1.25 }}>
            {basis.effectuation.formal}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: COLORS.amber, fontStyle: "italic", marginTop: 8 }}>
            “{basis.effectuation.witty}”
          </div>
        </div>
      </div>

      {/* Optional Punchline Sticker */}
      {basis.sticker && frame >= basis.sticker.atLocalFrame && (
        <div
          style={{
            position: "absolute",
            right: 58,
            top: 985,
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: COLORS.slate,
            border: `2px solid ${COLORS.amber}`,
            borderRadius: 18,
            padding: "10px 16px",
            opacity: stickerSpring,
            transform: `scale(${stickerSpring}) rotate(3deg)`,
          }}
        >
          <Img src={staticFile(basis.sticker.src)} style={{ width: 66, height: 66, objectFit: "contain" }} />
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.amber }}>
            {basis.sticker.label}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

const NepalExamplesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Local 0..355 (global 1621..1976): 91 = Bank, 200 = CS Grads
  const bankActive = frame >= 91;
  const gradsActive = frame >= 200;
  const bankSpring = spring({ frame: Math.max(0, frame - 91), fps, config: { damping: 13, stiffness: 130 } });
  const gradsSpring = spring({ frame: Math.max(0, frame - 200), fps, config: { damping: 13, stiffness: 130 } });

  return (
    <AbsoluteFill style={{ padding: "190px 52px 500px 52px", justifyContent: "flex-start" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: COLORS.emerald, letterSpacing: "0.1em" }}>
          BASIS 05 // NEPAL IT EXAMPLES
        </div>
        <h2 style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 800, color: COLORS.chalk, margin: "6px 0 0 0" }}>
          Write These in Your Exam
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${bankActive ? COLORS.cyan : COLORS.border}`,
            borderRadius: 22,
            padding: "24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: bankActive ? 1 : 0.3,
            transform: `translateY(${bankActive ? (1 - bankSpring) * 18 : 0}px)`,
          }}
        >
          <BankPortalSvg />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.cyan }}>
              CAUSATION EXAMPLE
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk, marginTop: 2 }}>
              Bank Portal (NPR 5 Crore)
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: COLORS.chalk, opacity: 0.9, marginTop: 6 }}>
              Commercial bank commissions market study & locks NPR 5 Cr budget for a planned portal.
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.cyan, fontStyle: "italic", marginTop: 6 }}>
              “Fixed target, fixed budget, strict recipe”
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${gradsActive ? COLORS.amber : COLORS.border}`,
            borderRadius: 22,
            padding: "24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: gradsActive ? 1 : 0.3,
            transform: `translateY(${gradsActive ? (1 - gradsSpring) * 18 : 0}px)`,
          }}
        >
          <CampusSaasSvg />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: COLORS.amber }}>
              EFFECTUATION EXAMPLE
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: COLORS.chalk, marginTop: 2 }}>
              Kathmandu CS Grads SaaS MVP
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: COLORS.chalk, opacity: 0.9, marginTop: 6 }}>
              Bootstraps a clinic or hostel SaaS MVP using laptops, React skills & college contacts.
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 19, color: COLORS.amber, fontStyle: "italic", marginTop: 6 }}>
              “Zero VC, affordable loss, co-created with first users”
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ExamHackAndOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Global 1976..2247 (271 frames): 0..201 = 5-mark exam hack; 201..271 (~2.33s) = IEFE outro
  const isOutro = frame >= 201;
  const hackSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const outroSpring = spring({
    frame: Math.max(0, frame - 201),
    fps,
    config: { damping: 13, stiffness: 145 },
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
    <AbsoluteFill style={{ padding: "210px 54px 500px 54px", justifyContent: "flex-start" }}>
      <div
        style={{
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          borderRadius: 24,
          padding: "32px 28px",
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
            "1. Clarify: Decision-making logics under uncertainty (NOT founder types).",
            "2. Draw all 5 bases: Starting Point, Future, Risk, Outsiders, Examples.",
            "3. Cite Nepal IT: Bank NPR 5 Cr portal vs. CS grads clinic/hostel MVP.",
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
              <span style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 600, color: COLORS.chalk, lineHeight: 1.3 }}>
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

export const Reel10Comp: React.FC = () => {
  const thudFrames = [0, 212, 1621, 1976];
  const paperFrames = [497, 838, 1106, 1355];
  const clickFrames = [111, 369, 561, 678, 907, 996, 1173, 1256, 1417, 1509, 1712, 1821];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <ForensicGridBackground />
      <IefeMonogramBug />

      {/* Audio Bed */}
      <Audio src={staticFile("reel10/vo_reel10.mp3")} volume={1.0} />
      <Audio src={staticFile("reel10/bgm_reel10.mp3")} volume={0.08} loop />

      {thudFrames.map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={45}>
          <Audio src={staticFile("reel10/sfx_thud.wav")} volume={0.22} />
        </Sequence>
      ))}
      {paperFrames.map((f) => (
        <Sequence key={`paper-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("reel10/sfx_paper.wav")} volume={0.18} />
        </Sequence>
      ))}
      {clickFrames.map((f) => (
        <Sequence key={`click-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("reel10/sfx_click.wav")} volume={0.16} />
        </Sequence>
      ))}

      {/* Visual Sequences strictly synced to vo_reel10.vtt */}
      <Sequence from={0} durationInFrames={212}>
        <HookMetaphorScene />
      </Sequence>

      <Sequence from={212} durationInFrames={285}>
        <ClarificationScene />
      </Sequence>

      {FLOWCHART_BASES.map((basis) => (
        <Sequence key={basis.id} from={basis.start} durationInFrames={basis.duration}>
          <BranchingFlowchartScene basis={basis} />
        </Sequence>
      ))}

      <Sequence from={1621} durationInFrames={355}>
        <NepalExamplesScene />
      </Sequence>

      <Sequence from={1976} durationInFrames={271}>
        <ExamHackAndOutroScene />
      </Sequence>

      <SafeZoneCaptionBar />
      <ProgressBar />
    </AbsoluteFill>
  );
};
