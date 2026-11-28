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
  Ban,
  Car,
  Copy,
  Lightbulb,
  Plane,
  ShieldAlert,
  Smartphone,
  TrendingUp,
} from "lucide-react";

const { fontFamily: jakarta } = loadJakarta();
const { fontFamily: mono } = loadMono();

const TOKENS = {
  deepObsidian: "#0A0E17",
  tacticalSlate: "#131B2E",
  archivalChalk: "#F5F5F3",
  forensicGrey: "#8C96A6",
  evidenceRed: "#E63946",
  signalAmber: "#FFB800",
  emerald: "#10B981",
  cyan: "#38BDF8",
  borderSubtle: "rgba(140, 150, 166, 0.24)",
};

export const REEL6_DURATION_FRAMES = 2160; // 72.0s @ 30fps

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

// Strictly synced to public/reel6/vo_reel6.vtt (30fps)
const CAPTIONS: CaptionCue[] = [
  { start: 3, end: 122, text: "Most students think every entrepreneur invents the next e-Sewa—wrong!" },
  { start: 122, end: 222, text: "Clarence Danhof proved there are four classic types." },
  { start: 222, end: 361, text: "Let's climb Danhof's 4-rung ladder for your 5-mark IT248 question." },
  { start: 361, end: 446, text: "Rung 1: Innovative Entrepreneurs." },
  { start: 446, end: 548, text: "They invent brand-new products or models from scratch." },
  { start: 548, end: 744, text: "High risk, huge first-mover reward—like e-Sewa in 2009!" },
  { start: 744, end: 854, text: "Rung 2: Imitative, or Adoptive Entrepreneurs." },
  { start: 854, end: 1025, text: "They localize proven global models—driving economies like Nepal!" },
  { start: 1025, end: 1158, text: "Pathao & Foodmandu adapting apps with cash-on-delivery." },
  { start: 1158, end: 1244, text: "Rung 3: Fabian Entrepreneurs." },
  { start: 1244, end: 1365, text: "Super cautious—adopt tech only when survival is threatened." },
  { start: 1365, end: 1530, text: "Low risk: traditional travel agencies adding web booking late." },
  { start: 1530, end: 1611, text: "Rung 4: Drone Entrepreneurs." },
  { start: 1611, end: 1714, text: "Completely rigid—they refuse change even at a loss!" },
  { start: 1714, end: 1825, text: "Like cash-only unmetered taxis refusing digital apps." },
  { start: 1825, end: 1976, text: "2-mark contrast: Innovative creates; Imitative localizes." },
  { start: 1976, end: 2087, text: "Cite all 4 types + Nepali examples for full 5 marks!" },
  { start: 2087, end: 2160, text: "I EXPLAINED FOR YOUR EASE." },
];

// --- Persistent IEFE Owl Monogram ---
const IefeMonogramSvg: React.FC<{ size?: number }> = ({ size = 60 }) => (
  <svg viewBox="-15 -15 130 130" width={size} height={size} style={{ display: "block" }}>
    <rect x="-15" y="-15" width="130" height="130" rx="22" fill={TOKENS.deepObsidian} />
    <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={TOKENS.signalAmber} />
    <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={TOKENS.archivalChalk} />
    <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={TOKENS.archivalChalk} />
    <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={TOKENS.archivalChalk} />
    <polygon points="32,34.5 37,38.5 32,39.2" fill={TOKENS.signalAmber} />
    <polygon points="50,34.5 45,38.5 50,39.2" fill={TOKENS.signalAmber} />
    <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={TOKENS.signalAmber} />
  </svg>
);

const DualLayerNote: React.FC<{
  tag: string;
  formal: string;
  analogy: string;
  accent?: string;
}> = ({ tag, formal, analogy, accent = TOKENS.signalAmber }) => (
  <div
    style={{
      width: "100%",
      backgroundColor: TOKENS.tacticalSlate,
      border: `2px solid ${accent}88`,
      borderRadius: 22,
      padding: "22px 26px",
      boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
    }}
  >
    <div
      style={{
        fontFamily: mono,
        fontSize: 18,
        fontWeight: 700,
        color: accent,
        letterSpacing: 1.5,
        marginBottom: 8,
      }}
    >
      {tag}
    </div>
    <div
      style={{
        fontFamily: jakarta,
        fontWeight: 700,
        fontSize: 29,
        lineHeight: 1.28,
        color: TOKENS.archivalChalk,
        marginBottom: 12,
      }}
    >
      {formal}
    </div>
    <div
      style={{
        borderTop: `1px solid ${TOKENS.borderSubtle}`,
        paddingTop: 10,
        fontFamily: jakarta,
        fontWeight: 600,
        fontSize: 24,
        lineHeight: 1.3,
        color: TOKENS.signalAmber,
      }}
    >
      → {analogy}
    </div>
  </div>
);

const BrandBadge: React.FC<{
  label: string;
  color: string;
  bg?: string;
}> = ({ label, color, bg = TOKENS.tacticalSlate }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 16px",
      borderRadius: 12,
      backgroundColor: bg,
      border: `2px solid ${color}`,
      fontFamily: mono,
      fontWeight: 700,
      fontSize: 20,
      color: TOKENS.archivalChalk,
      letterSpacing: 0.5,
    }}
  >
    <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: color }} />
    <span>{label}</span>
  </div>
);

// --- Obsidian Forensic Grid Background ---
const IefeCanvasBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.deepObsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -80,
          backgroundImage: `radial-gradient(rgba(255, 184, 0, 0.12) 1.5px, transparent 1.5px)`,
          backgroundSize: "40px 40px",
          backgroundPosition: `${frame * 0.45}px ${frame * 0.45}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 184, 0, 0.11) 0%, transparent 70%)",
          left: -140 + Math.sin(frame / 55) * 40,
          top: 210 + Math.cos(frame / 65) * 50,
          filter: "blur(50px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(230, 57, 70, 0.09) 0%, transparent 70%)",
          right: -120 + Math.cos(frame / 50) * 40,
          bottom: 420 + Math.sin(frame / 60) * 50,
          filter: "blur(50px)",
        }}
      />
    </AbsoluteFill>
  );
};

// --- Scene 1: Myth-Buster Hook (f0..222) ---
const Scene1MythBuster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ fps, frame, config: { damping: 12, stiffness: 180 } });
  const stampPop = spring({ fps, frame: Math.max(0, frame - 68), config: { damping: 9, stiffness: 240 } });
  const danhofPop = spring({ fps, frame: Math.max(0, frame - 122), config: { damping: 12, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ padding: "195px 48px 500px 48px", justifyContent: "space-between" }}>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: `${TOKENS.evidenceRed}22`,
            border: `1.5px solid ${TOKENS.evidenceRed}`,
            fontFamily: mono,
            fontSize: 19,
            fontWeight: 700,
            color: TOKENS.evidenceRed,
            letterSpacing: 2,
          }}
        >
          MYTH-BUSTER • IT248 TOPIC 1.2
        </div>
      </div>

      {/* Myth Card + Stamp */}
      <div
        style={{
          position: "relative",
          backgroundColor: TOKENS.tacticalSlate,
          border: `3px solid ${frame >= 68 ? TOKENS.evidenceRed : TOKENS.signalAmber}`,
          borderRadius: 26,
          padding: "36px 28px",
          textAlign: "center",
          transform: `scale(${cardPop})`,
          boxShadow: `0 0 44px ${frame >= 68 ? TOKENS.evidenceRed : TOKENS.signalAmber}33`,
        }}
      >
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: "50%",
            backgroundColor: `${TOKENS.signalAmber}22`,
            border: `2.5px solid ${TOKENS.signalAmber}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 18px auto",
          }}
        >
          <Lightbulb size={44} color={TOKENS.signalAmber} />
        </div>
        <div style={{ fontFamily: mono, fontSize: 18, color: TOKENS.forensicGrey, letterSpacing: 1.5 }}>
          STUDENT EXAM MYTH #1
        </div>
        <div
          style={{
            fontFamily: jakarta,
            fontSize: 40,
            fontWeight: 900,
            color: TOKENS.archivalChalk,
            lineHeight: 1.15,
            marginTop: 10,
            textDecoration: frame >= 68 ? "line-through" : "none",
            opacity: frame >= 68 ? 0.5 : 1,
          }}
        >
          "EVERY ENTREPRENEUR INVENTS THE NEXT e-SEWA"
        </div>

        {frame >= 68 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "52%",
              transform: `translate(-50%, -50%) rotate(-8deg) scale(${stampPop})`,
              backgroundColor: TOKENS.evidenceRed,
              border: `4px solid ${TOKENS.archivalChalk}`,
              borderRadius: 16,
              padding: "12px 28px",
              fontFamily: jakarta,
              fontWeight: 900,
              fontSize: 44,
              color: TOKENS.archivalChalk,
              letterSpacing: 3,
              boxShadow: "0 14px 36px rgba(0,0,0,0.7)",
            }}
          >
            WRONG!
          </div>
        )}
      </div>

      {/* Danhof Reveal */}
      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          border: `2px solid ${TOKENS.signalAmber}`,
          borderRadius: 20,
          padding: "20px 24px",
          textAlign: "center",
          opacity: frame >= 122 ? danhofPop : 0,
          transform: `translateY(${(1 - danhofPop) * 30}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 18, color: TOKENS.signalAmber, fontWeight: 700, letterSpacing: 1.5 }}>
          CLARENCE DANHOF'S CLASSIFICATION
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: TOKENS.archivalChalk, marginTop: 6 }}>
          4 CLASSIC TYPES OF ENTREPRENEURS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Scene 2: 4-Quadrant Spectrum / Evolution Ladder Overview (f222..361) ---
const LADDER_ITEMS = [
  { num: "01", name: "INNOVATIVE", risk: "HIGH RISK", color: TOKENS.signalAmber, icon: Lightbulb },
  { num: "02", name: "IMITATIVE", risk: "MODERATE RISK", color: TOKENS.emerald, icon: Copy },
  { num: "03", name: "FABIAN", risk: "LOW RISK", color: TOKENS.cyan, icon: ShieldAlert },
  { num: "04", name: "DRONE", risk: "RIGID / LOSS", color: TOKENS.evidenceRed, icon: Ban },
];

const Scene2LadderOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ padding: "195px 48px 500px 48px", justifyContent: "flex-start", gap: 20 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: mono, fontSize: 19, color: TOKENS.signalAmber, fontWeight: 700, letterSpacing: 2 }}>
          5-MARK IT248 SPECTRUM • DANHOF LADDER
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 46, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 6 }}>
          4-RUNG <span style={{ color: TOKENS.signalAmber }}>EVOLUTION LADDER</span>
        </div>
      </div>

      {/* 2x2 Quadrant Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 8 }}>
        {LADDER_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const p = spring({ fps, frame: Math.max(0, frame - idx * 14), config: { damping: 12, stiffness: 190 } });
          return (
            <div
              key={item.num}
              style={{
                backgroundColor: TOKENS.tacticalSlate,
                border: `2.5px solid ${item.color}`,
                borderRadius: 22,
                padding: "24px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 10,
                transform: `scale(${p})`,
                boxShadow: `0 0 28px ${item.color}22`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  backgroundColor: `${item.color}22`,
                  border: `2px solid ${item.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={34} color={item.color} />
              </div>
              <div style={{ fontFamily: mono, fontSize: 17, color: item.color, fontWeight: 700 }}>
                RUNG {item.num}
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 900, color: TOKENS.archivalChalk }}>
                {item.name}
              </div>
              <div
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  backgroundColor: `${item.color}22`,
                  fontFamily: mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: item.color,
                }}
              >
                {item.risk}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          borderRadius: 16,
          padding: "14px 20px",
          border: `1.5px solid ${TOKENS.borderSubtle}`,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: mono,
          fontSize: 18,
          color: TOKENS.forensicGrey,
        }}
      >
        <span style={{ color: TOKENS.signalAmber }}>★ PIONEER</span>
        <span>→</span>
        <span style={{ color: TOKENS.emerald }}>LOCALIZER</span>
        <span>→</span>
        <span style={{ color: TOKENS.cyan }}>SKEPTIC</span>
        <span>→</span>
        <span style={{ color: TOKENS.evidenceRed }}>DINOSAUR</span>
      </div>
    </AbsoluteFill>
  );
};

// --- Reusable Rung Detail Scene ---
const RungScene: React.FC<{
  rungNum: string;
  title: string;
  subtitle: string;
  riskLabel: string;
  riskPct: number;
  accent: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  exampleBadge: string;
  exampleSub: string;
  exampleIcon: React.ComponentType<{ size?: number; color?: string }>;
  formal: string;
  analogy: string;
  stickerFile?: string;
  stickerAtLocal?: number;
}> = ({
  rungNum,
  title,
  subtitle,
  riskLabel,
  riskPct,
  accent,
  icon: Icon,
  exampleBadge,
  exampleSub,
  exampleIcon: ExIcon,
  formal,
  analogy,
  stickerFile,
  stickerAtLocal,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ fps, frame, config: { damping: 12, stiffness: 180 } });
  const barWidth = interpolate(frame, [15, 55], [0, riskPct], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stickerPop =
    stickerAtLocal !== undefined
      ? spring({ fps, frame: Math.max(0, frame - stickerAtLocal), config: { damping: 10, stiffness: 220 } })
      : 0;

  return (
    <AbsoluteFill style={{ padding: "195px 48px 500px 48px", justifyContent: "flex-start", gap: 20 }}>
      {/* Rung Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 19, color: accent, fontWeight: 700, letterSpacing: 1.5 }}>
          RUNG {rungNum} OF 04 • DANHOF
        </span>
        <BrandBadge label={riskLabel} color={accent} bg={TOKENS.deepObsidian} />
      </div>

      {/* Main Archetype Card */}
      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          border: `3px solid ${accent}`,
          borderRadius: 24,
          padding: "24px 26px",
          transform: `scale(${cardPop})`,
          boxShadow: `0 0 36px ${accent}2A`,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: "50%",
              backgroundColor: `${accent}22`,
              border: `2.5px solid ${accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Icon size={42} color={accent} />
          </div>
          <div>
            <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 900, color: TOKENS.archivalChalk, lineHeight: 1.05 }}>
              {title}
            </div>
            <div style={{ fontFamily: mono, fontSize: 19, color: accent, fontWeight: 700, marginTop: 4 }}>
              {subtitle}
            </div>
          </div>
        </div>

        {/* Innovation / Adaptability Meter */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 16, color: TOKENS.forensicGrey, marginBottom: 6 }}>
            <span>ADAPTABILITY & RISK METER</span>
            <span style={{ color: accent, fontWeight: 700 }}>{riskLabel}</span>
          </div>
          <div style={{ width: "100%", height: 14, borderRadius: 999, backgroundColor: TOKENS.deepObsidian, overflow: "hidden" }}>
            <div style={{ width: `${barWidth}%`, height: "100%", borderRadius: 999, backgroundColor: accent }} />
          </div>
        </div>

        {/* Nepal Example Box */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: TOKENS.deepObsidian,
            border: `1.5px solid ${TOKENS.borderSubtle}`,
            borderRadius: 16,
            padding: "14px 18px",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: `${accent}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ExIcon size={26} color={accent} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: accent }}>
              NEPAL EXAMPLE: {exampleBadge}
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 600, color: TOKENS.archivalChalk, marginTop: 2 }}>
              {exampleSub}
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Layer Exam + Humor Note */}
      <DualLayerNote tag="TU EXAM KEYWORD + MEMORY HOOK" formal={formal} analogy={analogy} accent={accent} />

      {/* Optional Punchline Sticker */}
      {stickerFile && stickerAtLocal !== undefined && frame >= stickerAtLocal && (
        <div
          style={{
            position: "absolute",
            right: 46,
            top: 235,
            transform: `scale(${stickerPop}) rotate(7deg)`,
            backgroundColor: TOKENS.deepObsidian,
            border: `3px solid ${accent}`,
            borderRadius: 20,
            padding: 8,
            boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
          }}
        >
          <Img src={staticFile(stickerFile)} style={{ width: 112, height: 112, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- Scene 7: 2-Mark Contrast (Innovative vs. Imitative) (f1825..1976) ---
const Scene7Contrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 12, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ padding: "205px 48px 500px 48px", justifyContent: "center", gap: 22 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: mono, fontSize: 19, color: TOKENS.signalAmber, fontWeight: 700, letterSpacing: 2 }}>
          2-MARK & 5-MARK EXAM CONTRAST
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 6 }}>
          INNOVATIVE <span style={{ color: TOKENS.signalAmber }}>VS</span> IMITATIVE
        </div>
      </div>

      <div style={{ display: "flex", gap: 18, transform: `scale(${pop})` }}>
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 22,
            padding: "24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 18, color: TOKENS.signalAmber, fontWeight: 700 }}>INNOVATIVE</div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 900, color: TOKENS.archivalChalk }}>
            CREATES FROM SCRATCH
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: TOKENS.forensicGrey, lineHeight: 1.3 }}>
            • High Risk & R&D
            <br />• First-mover advantage
            <br />• Nepal: e-Sewa (2009)
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.emerald}`,
            borderRadius: 22,
            padding: "24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 18, color: TOKENS.emerald, fontWeight: 700 }}>IMITATIVE</div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 900, color: TOKENS.archivalChalk }}>
            LOCALIZES PROVEN IDEA
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: TOKENS.forensicGrey, lineHeight: 1.3 }}>
            • Moderate Risk
            <br />• Drives developing economies
            <br />• Nepal: Pathao / Foodmandu
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Scene 8: 2s+ Exam-Marks Tip + 1.5s+ IEFE Brand Flash (f1976..2160) ---
const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBrandFlash = frame >= 111; // f2087..2160 = 73 frames (~2.43s)
  const tipPop = spring({ fps, frame, config: { damping: 12, stiffness: 190 } });
  const flashPop = spring({ fps, frame: Math.max(0, frame - 111), config: { damping: 11, stiffness: 240 } });

  if (!isBrandFlash) {
    return (
      <AbsoluteFill style={{ padding: "230px 48px 500px 48px", justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            width: "100%",
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 26,
            padding: "34px 28px",
            textAlign: "center",
            transform: `scale(${tipPop})`,
            boxShadow: `0 0 50px ${TOKENS.signalAmber}33`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: TOKENS.signalAmber, letterSpacing: 2 }}>
            5 / 5 MARKS EXAM FORMULA
          </div>
          <div
            style={{
              fontFamily: jakarta,
              fontSize: 40,
              fontWeight: 900,
              color: TOKENS.archivalChalk,
              marginTop: 14,
              lineHeight: 1.15,
            }}
          >
            CITE ALL 4 DANHOF TYPES + NEPALI EXAMPLES
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
            <BrandBadge label="e-SEWA" color={TOKENS.signalAmber} />
            <BrandBadge label="PATHAO" color={TOKENS.emerald} />
            <BrandBadge label="TRAVEL WEB" color={TOKENS.cyan} />
            <BrandBadge label="CASH TAXI" color={TOKENS.evidenceRed} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.deepObsidian,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 260,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `scale(${0.85 + 0.15 * flashPop})`,
        }}
      >
        <IefeMonogramSvg size={180} />
        <div
          style={{
            fontFamily: jakarta,
            fontWeight: 900,
            fontSize: 50,
            letterSpacing: 2,
            color: TOKENS.signalAmber,
            textAlign: "center",
          }}
        >
          I EXPLAINED FOR YOUR EASE
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Persistent Top-Left Monogram Bug + Synced Safe-Zone Captions ---
const PersistentOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCue = CAPTIONS.find((c) => frame >= c.start && frame < c.end);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top-Left Branding Bug at (60, 60) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <IefeMonogramSvg size={60} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 24, color: TOKENS.archivalChalk, letterSpacing: 1 }}>
            IEFE
          </span>
          <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 15, color: TOKENS.signalAmber }}>
            IT248 • TOPIC 1.2
          </span>
        </div>
      </div>

      {/* Top-Right Pill */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 72,
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: TOKENS.tacticalSlate,
          border: `1.5px solid ${TOKENS.borderSubtle}`,
          fontFamily: mono,
          fontSize: 16,
          color: TOKENS.forensicGrey,
        }}
      >
        DANHOF • 4 TYPES
      </div>

      {/* Synced Captions strictly inside Safe Zone (y=1215..1410px, above y=1440 dead zone) */}
      {activeCue && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: 1215,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(19, 27, 46, 0.94)",
              border: `2px solid ${TOKENS.signalAmber}`,
              borderRadius: 18,
              padding: "16px 26px",
              fontFamily: jakarta,
              fontWeight: 800,
              fontSize: 31,
              lineHeight: 1.25,
              color: TOKENS.archivalChalk,
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(0,0,0,0.55)",
            }}
          >
            {activeCue.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Reel6Comp: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.deepObsidian }}>
      <IefeCanvasBackground />

      {/* Voiceover & Pre-Ducked (-22dB) BGM */}
      <Audio src={staticFile("reel6/vo_reel6.mp3")} volume={1.0} />
      <Audio src={staticFile("reel6/bgm_reel6.mp3")} volume={0.7} />

      {/* Scene 1: Myth-Buster Hook (0..222) */}
      <Sequence from={0} durationInFrames={222}>
        <Sequence from={68} durationInFrames={35}>
          <Audio src={staticFile("reel6/sfx_deny.wav")} volume={0.22} />
        </Sequence>
        <Scene1MythBuster />
      </Sequence>

      {/* Scene 2: 4-Rung Ladder Overview (222..361) */}
      <Sequence from={222} durationInFrames={139}>
        <Audio src={staticFile("reel6/sfx_whoosh.wav")} volume={0.22} />
        <Scene2LadderOverview />
      </Sequence>

      {/* Scene 3: Rung 1 — Innovative (361..744) */}
      <Sequence from={361} durationInFrames={383}>
        <Audio src={staticFile("reel6/sfx_ping.wav")} volume={0.2} />
        <Sequence from={187} durationInFrames={40}>
          <Audio src={staticFile("reel6/sfx_impact.wav")} volume={0.2} />
        </Sequence>
        <RungScene
          rungNum="01"
          title="INNOVATIVE"
          subtitle="TRUE PIONEER • FIRST-MOVER"
          riskLabel="HIGH RISK"
          riskPct={94}
          accent={TOKENS.signalAmber}
          icon={Lightbulb}
          exampleBadge="e-SEWA (2009)"
          exampleSub="Nepal's 1st digital wallet in a cash-only market"
          exampleIcon={Smartphone}
          formal="Introduces brand-new products, technologies, or business models never seen before."
          analogy="Convincing cash-only customers to trust a digital wallet before anyone else dared."
          stickerFile="reel6/sticker_shock.png"
          stickerAtLocal={190}
        />
      </Sequence>

      {/* Scene 4: Rung 2 — Imitative / Adoptive (744..1158) */}
      <Sequence from={744} durationInFrames={414}>
        <Audio src={staticFile("reel6/sfx_ping.wav")} volume={0.2} />
        <RungScene
          rungNum="02"
          title="IMITATIVE"
          subtitle="ADOPTIVE • SMART LOCALIZER"
          riskLabel="MODERATE RISK"
          riskPct={65}
          accent={TOKENS.emerald}
          icon={Copy}
          exampleBadge="PATHAO / FOODMANDU"
          exampleSub="Localized Uber/delivery + Cash-on-Delivery (COD)"
          exampleIcon={TrendingUp}
          formal="Adopts proven global models & localizes them—driving developing economies like Nepal."
          analogy="Why invent wheels from scratch when you can fit them for Kathmandu's traffic?"
        />
      </Sequence>

      {/* Scene 5: Rung 3 — Fabian (1158..1530) */}
      <Sequence from={1158} durationInFrames={372}>
        <Audio src={staticFile("reel6/sfx_whoosh.wav")} volume={0.2} />
        <RungScene
          rungNum="03"
          title="FABIAN"
          subtitle="CAUTIOUS SKEPTIC • LATE ADOPTER"
          riskLabel="LOW RISK"
          riskPct={34}
          accent={TOKENS.cyan}
          icon={ShieldAlert}
          exampleBadge="TRADITIONAL TRAVEL"
          exampleSub="Adds online booking only after losing clients to portals"
          exampleIcon={Plane}
          formal="Very cautious & skeptical; adopts new tech only when business survival is threatened."
          analogy="Waiting until your shop is empty before finally printing a QR sticker."
        />
      </Sequence>

      {/* Scene 6: Rung 4 — Drone (1530..1825) */}
      <Sequence from={1530} durationInFrames={295}>
        <Audio src={staticFile("reel6/sfx_deny.wav")} volume={0.22} />
        <RungScene
          rungNum="04"
          title="DRONE"
          subtitle="RIGID • REFUSES CHANGE"
          riskLabel="RIGID / LOSS"
          riskPct={12}
          accent={TOKENS.evidenceRed}
          icon={Ban}
          exampleBadge="UNMETERED TAXIS"
          exampleSub="Cash-only taxis refusing ride apps & QR at a loss"
          exampleIcon={Car}
          formal="Rigidly refuses to adopt new technology or practices even when facing steady losses."
          analogy="Watching customers open Pathao right in front of you and still yelling 'no meter!'"
          stickerFile="reel6/sticker_rigid.png"
          stickerAtLocal={115}
        />
      </Sequence>

      {/* Scene 7: 2-Mark Contrast (1825..1976) */}
      <Sequence from={1825} durationInFrames={151}>
        <Audio src={staticFile("reel6/sfx_impact.wav")} volume={0.22} />
        <Scene7Contrast />
      </Sequence>

      {/* Scene 8: Exam-Marks Tip + 1.5s+ IEFE Brand Flash (1976..2160) */}
      <Sequence from={1976} durationInFrames={184}>
        <Audio src={staticFile("reel6/sfx_ping.wav")} volume={0.22} />
        <Scene8Outro />
      </Sequence>

      <PersistentOverlay />
    </AbsoluteFill>
  );
};
