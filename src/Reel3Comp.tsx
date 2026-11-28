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

export const REEL3_DURATION_FRAMES = 2250; // 75.0s @ 30fps

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

// Strictly synced to public/reel3/vo_reel3.vtt (30fps)
const CAPTIONS: CaptionCue[] = [
  { start: 3, end: 75, text: "Schumpeter says DESTROY the old industry." },
  { start: 74, end: 129, text: "Drucker says MANAGE the change." },
  { start: 129, end: 202, text: "Who wins on your IT248 exam?" },
  { start: 202, end: 390, text: "Joseph Schumpeter: Creative Destruction makes old models obsolete." },
  { start: 390, end: 510, text: "Netflix deleting Blockbuster, or eSewa ending cash queues." },
  { start: 510, end: 755, text: "Drucker & Kuratko: vision, change, creation + calculated risks." },
  { start: 755, end: 841, text: "Not blind gambling — just smart MVP validation." },
  { start: 841, end: 953, text: "For your exam: Schumpeter = disruption; Drucker = execution." },
  { start: 953, end: 1011, text: "Now, why does this matter in Nepal?" },
  { start: 1011, end: 1059, text: "Six high-yield pillars!" },
  { start: 1059, end: 1248, text: "1. GDP & FDI: F1Soft & Fusemachines attract foreign capital." },
  { start: 1248, end: 1403, text: "2. Employment: Pathao & Daraz create tech + rider livelihoods." },
  { start: 1403, end: 1549, text: "3. Innovation: eSewa & Khalti replace cash queues with QR." },
  { start: 1549, end: 1722, text: "4. Regional Dev: fiber lets Pokhara & Biratnagar serve the world." },
  { start: 1722, end: 1858, text: "5. Standard of Living: competition lowers prices & boosts quality." },
  { start: 1858, end: 2047, text: "6. IT Exports & Forex: Leapfrog earns USD with zero borders." },
  { start: 2047, end: 2193, text: "Exam tip: cite both theorists + 3 Nepali examples for 10/10!" },
  { start: 2193, end: 2250, text: "I EXPLAINED FOR YOUR EASE." },
];

// --- Persistent IEFE Owl Monogram (exact geometry from IEFE_Monogram_Dark.svg) ---
const IefeMonogramSvg: React.FC<{ size?: number }> = ({ size = 62 }) => (
  <svg
    viewBox="-15 -15 130 130"
    width={size}
    height={size}
    style={{ display: "block" }}
  >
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

// --- Custom SVG Brand Badges & Props ---
const BrandBadge: React.FC<{
  label: string;
  color: string;
  bg?: string;
  strikethrough?: boolean;
}> = ({ label, color, bg = TOKENS.tacticalSlate, strikethrough = false }) => (
  <div
    style={{
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 16px",
      borderRadius: 12,
      backgroundColor: bg,
      border: `2px solid ${color}`,
      fontFamily: mono,
      fontWeight: 700,
      fontSize: 22,
      color: strikethrough ? TOKENS.forensicGrey : TOKENS.archivalChalk,
      letterSpacing: 0.5,
      opacity: strikethrough ? 0.65 : 1,
    }}
  >
    <span
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        backgroundColor: color,
      }}
    />
    <span style={{ textDecoration: strikethrough ? "line-through" : "none" }}>
      {label}
    </span>
  </div>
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
        fontSize: 30,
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
          backgroundPosition: `${frame * 0.5}px ${frame * 0.5}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 184, 0, 0.11) 0%, transparent 70%)",
          left: -120 + Math.sin(frame / 55) * 40,
          top: 220 + Math.cos(frame / 65) * 50,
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
          right: -100 + Math.cos(frame / 50) * 40,
          bottom: 420 + Math.sin(frame / 60) * 50,
          filter: "blur(50px)",
        }}
      />
    </AbsoluteFill>
  );
};

// --- Scene 1: 0s Instant Hook — Rapid-Fire Versus Duel (f0..202) ---
const Scene1VersusHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSlide = spring({ fps, frame, config: { damping: 12, stiffness: 180 } });
  const rightSlide = spring({ fps, frame: Math.max(0, frame - 8), config: { damping: 12, stiffness: 180 } });
  const vsPop = spring({ fps, frame: Math.max(0, frame - 4), config: { damping: 10, stiffness: 220 } });
  const questionPop = spring({ fps, frame: Math.max(0, frame - 125), config: { damping: 12, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ padding: "190px 48px 500px 48px", justifyContent: "space-between" }}>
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
          RAPID-FIRE DEBATE • IT248 UNIT 1
        </div>
      </div>

      {/* Split-Screen Duel Cards */}
      <div style={{ display: "flex", gap: 20, alignItems: "stretch", position: "relative" }}>
        {/* Left: Schumpeter */}
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.evidenceRed}`,
            borderRadius: 24,
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateX(${(1 - leftSlide) * -120}px)`,
            opacity: leftSlide,
            boxShadow: `0 0 40px ${TOKENS.evidenceRed}33`,
          }}
        >
          <svg width="84" height="84" viewBox="0 0 84 84" style={{ marginBottom: 14 }}>
            <circle cx="42" cy="42" r="38" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="3" />
            <path d="M46 16 L24 46 H40 L36 68 L60 36 H44 Z" fill={TOKENS.evidenceRed} />
          </svg>
          <div style={{ fontFamily: mono, fontSize: 17, color: TOKENS.evidenceRed, fontWeight: 700 }}>
            CLASSIC VIEW
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: TOKENS.archivalChalk, marginTop: 6 }}>
            SCHUMPETER
          </div>
          <div
            style={{
              marginTop: 14,
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: `${TOKENS.evidenceRed}1F`,
              fontFamily: jakarta,
              fontSize: 25,
              fontWeight: 700,
              color: TOKENS.archivalChalk,
              lineHeight: 1.25,
            }}
          >
            "DESTROY THE OLD INDUSTRY!"
          </div>
        </div>

        {/* Center VS Badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${vsPop})`,
            zIndex: 10,
            width: 82,
            height: 82,
            borderRadius: "50%",
            backgroundColor: TOKENS.signalAmber,
            border: `5px solid ${TOKENS.deepObsidian}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: jakarta,
            fontWeight: 900,
            fontSize: 32,
            color: TOKENS.deepObsidian,
            boxShadow: `0 0 32px ${TOKENS.signalAmber}88`,
          }}
        >
          VS
        </div>

        {/* Right: Drucker */}
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 24,
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateX(${(1 - rightSlide) * 120}px)`,
            opacity: rightSlide,
            boxShadow: `0 0 40px ${TOKENS.signalAmber}33`,
          }}
        >
          <svg width="84" height="84" viewBox="0 0 84 84" style={{ marginBottom: 14 }}>
            <circle cx="42" cy="42" r="38" fill={`${TOKENS.signalAmber}22`} stroke={TOKENS.signalAmber} strokeWidth="3" />
            <circle cx="42" cy="42" r="22" fill="none" stroke={TOKENS.signalAmber} strokeWidth="3" />
            <circle cx="42" cy="42" r="8" fill={TOKENS.signalAmber} />
            <line x1="42" y1="12" x2="42" y2="24" stroke={TOKENS.signalAmber} strokeWidth="3" />
            <line x1="42" y1="60" x2="42" y2="72" stroke={TOKENS.signalAmber} strokeWidth="3" />
          </svg>
          <div style={{ fontFamily: mono, fontSize: 17, color: TOKENS.signalAmber, fontWeight: 700 }}>
            MODERN VIEW
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: TOKENS.archivalChalk, marginTop: 6 }}>
            DRUCKER
          </div>
          <div
            style={{
              marginTop: 14,
              padding: "10px 14px",
              borderRadius: 12,
              backgroundColor: `${TOKENS.signalAmber}1F`,
              fontFamily: jakarta,
              fontSize: 25,
              fontWeight: 700,
              color: TOKENS.archivalChalk,
              lineHeight: 1.25,
            }}
          >
            "MANAGE THE CHANGE!"
          </div>
        </div>
      </div>

      {/* Bottom Duel Question */}
      <div
        style={{
          textAlign: "center",
          transform: `scale(${0.85 + 0.15 * questionPop})`,
          opacity: Math.max(0.2, questionPop),
        }}
      >
        <div style={{ fontFamily: jakarta, fontSize: 42, fontWeight: 800, color: TOKENS.archivalChalk }}>
          WHO WINS ON YOUR <span style={{ color: TOKENS.signalAmber }}>IT248 EXAM?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Scene 2: Schumpeter — Creative Destruction (f202..510, duration 308) ---
const Scene2Schumpeter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ fps, frame, config: { damping: 13, stiffness: 175 } });
  const punchline = frame >= 188; // Cue 5 starts at local f188 (12.993s)
  const stickerPop = spring({
    fps,
    frame: Math.max(0, frame - 188),
    config: { damping: 10, stiffness: 220 },
  });

  return (
    <AbsoluteFill style={{ padding: "195px 52px 500px 52px", justifyContent: "flex-start", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 19, color: TOKENS.evidenceRed, fontWeight: 700 }}>
          ROUND 1 • JOSEPH SCHUMPETER
        </span>
        <span style={{ fontFamily: mono, fontSize: 18, color: TOKENS.forensicGrey }}>
          CLASSIC INNOVATION VIEW
        </span>
      </div>

      <div style={{ fontFamily: jakarta, fontSize: 52, fontWeight: 900, color: TOKENS.archivalChalk, lineHeight: 1.08 }}>
        CREATIVE <span style={{ color: TOKENS.evidenceRed }}>DESTRUCTION</span>
      </div>

      {/* Custom SVG Duel Visual: Netflix vs Blockbuster + eSewa */}
      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          border: `2px solid ${TOKENS.borderSubtle}`,
          borderRadius: 22,
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          transform: `scale(${cardPop})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <BrandBadge label="BLOCKBUSTER VHS" color={TOKENS.evidenceRed} strikethrough />
          <div style={{ fontFamily: mono, fontSize: 28, fontWeight: 700, color: TOKENS.evidenceRed }}>→</div>
          <BrandBadge label="NETFLIX STREAM" color={TOKENS.emerald} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <BrandBadge label="2-HR CASH QUEUE" color={TOKENS.evidenceRed} strikethrough />
          <div style={{ fontFamily: mono, fontSize: 28, fontWeight: 700, color: TOKENS.signalAmber }}>→</div>
          <BrandBadge label="eSEWA 10s QR" color={TOKENS.signalAmber} />
        </div>
      </div>

      <DualLayerNote
        tag="TU EXAM KEYWORD"
        formal="Innovation—new products, methods, markets, or business models—that dismantles outdated industries."
        analogy="Netflix deleting Blockbuster's career, or eSewa wiping out physical bill queues."
        accent={TOKENS.evidenceRed}
      />

      {/* Punchline Reaction Sticker #1 */}
      {punchline && (
        <div
          style={{
            position: "absolute",
            right: 48,
            top: 230,
            transform: `scale(${stickerPop}) rotate(8deg)`,
            backgroundColor: TOKENS.deepObsidian,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 20,
            padding: 8,
            boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
          }}
        >
          <Img src={staticFile("reel3/sticker_smirk.png")} style={{ width: 118, height: 118, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- Scene 3: Drucker & Kuratko — Modern Management View (f510..841, duration 331) ---
const Scene3Drucker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ fps, frame, config: { damping: 13, stiffness: 175 } });
  const mvpStamp = frame >= 245; // Cue 7 at local f245 (25.152s)
  const stampPop = spring({ fps, frame: Math.max(0, frame - 245), config: { damping: 10, stiffness: 240 } });

  const risks = ["FINANCIAL RISK", "PSYCHOLOGICAL RISK", "SOCIAL RISK"];

  return (
    <AbsoluteFill style={{ padding: "195px 52px 500px 52px", justifyContent: "flex-start", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 19, color: TOKENS.signalAmber, fontWeight: 700 }}>
          ROUND 2 • DRUCKER & KURATKO
        </span>
        <span style={{ fontFamily: mono, fontSize: 18, color: TOKENS.forensicGrey }}>
          MODERN MANAGEMENT VIEW
        </span>
      </div>

      <div style={{ fontFamily: jakarta, fontSize: 50, fontWeight: 900, color: TOKENS.archivalChalk, lineHeight: 1.08 }}>
        DISCIPLINED <span style={{ color: TOKENS.signalAmber }}>EXECUTION</span>
      </div>

      {/* 3 Calculated Risk Pills + MVP Validation */}
      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          border: `2px solid ${TOKENS.signalAmber}66`,
          borderRadius: 22,
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          transform: `scale(${cardPop})`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 18, color: TOKENS.forensicGrey, letterSpacing: 1 }}>
          VISION + CHANGE + CREATION UNDER:
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {risks.map((r, i) => {
            const p = spring({ fps, frame: Math.max(0, frame - i * 12), config: { damping: 12, stiffness: 180 } });
            return (
              <div
                key={r}
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: `${TOKENS.signalAmber}1A`,
                  border: `1.5px solid ${TOKENS.signalAmber}`,
                  fontFamily: mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TOKENS.signalAmber,
                  transform: `scale(${p})`,
                }}
              >
                ✓ {r}
              </div>
            );
          })}
        </div>

        {mvpStamp && (
          <div
            style={{
              marginTop: 6,
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: `${TOKENS.emerald}22`,
              border: `2px solid ${TOKENS.emerald}`,
              fontFamily: mono,
              fontSize: 21,
              fontWeight: 700,
              color: TOKENS.emerald,
              transform: `scale(${stampPop})`,
            }}
          >
            ★ MVP VALIDATED — NOT BLIND GAMBLING
          </div>
        )}
      </div>

      <DualLayerNote
        tag="TU EXAM KEYWORD"
        formal="Dynamic process of vision, change & creation accepting calculated financial, psychological & social risks."
        analogy="Not casino gambling — watching market shifts like a hawk and testing small MVPs."
        accent={TOKENS.signalAmber}
      />
    </AbsoluteFill>
  );
};

// --- Scene 4: Duel Verdict (f841..953, duration 112) ---
const Scene4Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 12, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ padding: "230px 52px 500px 52px", justifyContent: "center", gap: 24 }}>
      <div style={{ textAlign: "center", fontFamily: mono, fontSize: 20, color: TOKENS.signalAmber, letterSpacing: 2 }}>
        EXAM VERDICT: BOTH WIN
      </div>
      <div style={{ display: "flex", gap: 20, transform: `scale(${pop})` }}>
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `2.5px solid ${TOKENS.evidenceRed}`,
            borderRadius: 22,
            padding: 26,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 19, color: TOKENS.evidenceRed, fontWeight: 700 }}>SCHUMPETER</div>
          <div style={{ fontFamily: jakarta, fontSize: 38, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 10 }}>
            DISRUPTION
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: TOKENS.forensicGrey, marginTop: 8 }}>
            The "What" (Creative Destruction)
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `2.5px solid ${TOKENS.signalAmber}`,
            borderRadius: 22,
            padding: 26,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 19, color: TOKENS.signalAmber, fontWeight: 700 }}>DRUCKER</div>
          <div style={{ fontFamily: jakarta, fontSize: 38, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 10 }}>
            EXECUTION
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, color: TOKENS.forensicGrey, marginTop: 8 }}>
            The "How" (Calculated Risk)
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Scene 5: Nepal 6 Pillars Transition (f953..1059, duration 106) ---
const Scene5NepalIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 12, stiffness: 190 } });

  const labels = ["GDP & FDI", "EMPLOYMENT", "INNOVATION", "REGIONAL DEV", "LIVING STD", "IT EXPORTS"];

  return (
    <AbsoluteFill style={{ padding: "210px 52px 500px 52px", justifyContent: "center", gap: 24 }}>
      <div style={{ fontFamily: mono, fontSize: 20, color: TOKENS.signalAmber, letterSpacing: 2, textAlign: "center" }}>
        5–10 MARKS QUESTION • NEPAL & IT
      </div>
      <div
        style={{
          fontFamily: jakarta,
          fontSize: 54,
          fontWeight: 900,
          color: TOKENS.archivalChalk,
          textAlign: "center",
          lineHeight: 1.08,
          transform: `scale(${pop})`,
        }}
      >
        6 HIGH-YIELD <span style={{ color: TOKENS.signalAmber }}>NEPAL PILLARS</span>
      </div>
      <div
        style={{
          backgroundColor: TOKENS.tacticalSlate,
          borderRadius: 22,
          padding: 24,
          border: `2px solid ${TOKENS.borderSubtle}`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {labels.map((lbl, idx) => {
          const barW = interpolate(frame, [idx * 7, idx * 7 + 22], [0, 75 + (idx % 3) * 10], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 170, fontFamily: mono, fontSize: 18, fontWeight: 700, color: TOKENS.archivalChalk }}>
                0{idx + 1}. {lbl}
              </div>
              <div style={{ flex: 1, height: 18, borderRadius: 999, backgroundColor: TOKENS.deepObsidian, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${barW}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: idx === 5 ? TOKENS.emerald : TOKENS.signalAmber,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

type MetricBarItem = {
  num: string;
  title: string;
  badge: string;
  formal: string;
  analogy: string;
  fillPct: number;
  startLocal: number;
  endLocal: number;
  color: string;
};

const MetricBarsGroup: React.FC<{
  header: string;
  items: MetricBarItem[];
  showJoyStickerAtLocal?: number;
}> = ({ header, items, showJoyStickerAtLocal }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeItem =
    items.find((it) => frame >= it.startLocal && frame < it.endLocal) ?? items[items.length - 1];

  const stickerPop =
    showJoyStickerAtLocal !== undefined
      ? spring({ fps, frame: Math.max(0, frame - showJoyStickerAtLocal), config: { damping: 10, stiffness: 220 } })
      : 0;

  return (
    <AbsoluteFill style={{ padding: "195px 50px 500px 50px", justifyContent: "flex-start", gap: 20 }}>
      <div style={{ fontFamily: mono, fontSize: 19, color: TOKENS.signalAmber, fontWeight: 700, letterSpacing: 1.5 }}>
        {header}
      </div>

      {/* 3 Metric Bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((item) => {
          const isActive = frame >= item.startLocal && frame < item.endLocal;
          const isDone = frame >= item.endLocal;
          const fill = interpolate(frame, [item.startLocal, item.startLocal + 24], [0, item.fillPct], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={item.num}
              style={{
                backgroundColor: TOKENS.tacticalSlate,
                border: `2.5px solid ${isActive ? item.color : TOKENS.borderSubtle}`,
                borderRadius: 20,
                padding: "18px 22px",
                opacity: frame < item.startLocal ? 0.42 : isDone ? 0.85 : 1,
                boxShadow: isActive ? `0 0 32px ${item.color}33` : "none",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: TOKENS.archivalChalk }}>
                  <span style={{ color: item.color }}>{item.num}</span> {item.title}
                </div>
                <BrandBadge label={item.badge} color={item.color} bg={TOKENS.deepObsidian} />
              </div>
              <div style={{ width: "100%", height: 14, borderRadius: 999, backgroundColor: TOKENS.deepObsidian, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${fill}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Dual-Layer Note */}
      <DualLayerNote
        tag={`PILLAR ${activeItem.num} • EXAM NOTE`}
        formal={activeItem.formal}
        analogy={activeItem.analogy}
        accent={activeItem.color}
      />

      {/* Punchline Sticker #2 on IT Exports & Forex */}
      {showJoyStickerAtLocal !== undefined && frame >= showJoyStickerAtLocal && (
        <div
          style={{
            position: "absolute",
            right: 46,
            top: 215,
            transform: `scale(${stickerPop}) rotate(-6deg)`,
            backgroundColor: TOKENS.deepObsidian,
            border: `3px solid ${TOKENS.emerald}`,
            borderRadius: 20,
            padding: 8,
            boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
          }}
        >
          <Img src={staticFile("reel3/sticker_joy.png")} style={{ width: 112, height: 112, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- Scene 8: 2s Exam-Marks Tip + 1.5s IEFE Brand Flash (f2047..2250, duration 203) ---
const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBrandFlash = frame >= 146; // Cue 18 starts at local f146 (73.106s) -> ~1.9s flash
  const tipPop = spring({ fps, frame, config: { damping: 12, stiffness: 190 } });
  const flashPop = spring({ fps, frame: Math.max(0, frame - 146), config: { damping: 11, stiffness: 240 } });

  if (!isBrandFlash) {
    return (
      <AbsoluteFill style={{ padding: "240px 52px 500px 52px", justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            width: "100%",
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 26,
            padding: "36px 32px",
            textAlign: "center",
            transform: `scale(${tipPop})`,
            boxShadow: `0 0 50px ${TOKENS.signalAmber}33`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 21, fontWeight: 700, color: TOKENS.signalAmber, letterSpacing: 2 }}>
            10 / 10 EXAM MARKS FORMULA
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 42, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 14, lineHeight: 1.15 }}>
            CITE BOTH THEORISTS + 3 NEPALI EXAMPLES
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <BrandBadge label="eSEWA" color={TOKENS.emerald} />
            <BrandBadge label="PATHAO" color={TOKENS.evidenceRed} />
            <BrandBadge label="LEAPFROG" color={TOKENS.signalAmber} />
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
            fontSize: 52,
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
            IT248 • BIM
          </span>
        </div>
      </div>

      {/* Top-Right Progress Timer */}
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
        REEL 03 / 03
      </div>

      {/* Synced Captions strictly inside Safe Zone (y=1210..1410px, well above y=1440 dead zone) */}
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
              fontSize: 32,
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

export const Reel3Comp: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.deepObsidian }}>
      <IefeCanvasBackground />

      {/* Voiceover & BGM */}
      <Audio src={staticFile("reel3/vo_reel3.mp3")} volume={1.0} />
      <Audio src={staticFile("reel3/bgm_reel3.mp3")} volume={0.08} />

      {/* Scene 1: 0s Hook — Rapid-Fire Debate / Versus (0..202) */}
      <Sequence from={0} durationInFrames={202}>
        <Audio src={staticFile("reel3/sfx_versus_hit.wav")} volume={0.22} />
        <Scene1VersusHook />
      </Sequence>

      {/* Scene 2: Schumpeter — Creative Destruction (202..510) */}
      <Sequence from={202} durationInFrames={308}>
        <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.2} />
        <Sequence from={188} durationInFrames={30}>
          <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.2} />
        </Sequence>
        <Scene2Schumpeter />
      </Sequence>

      {/* Scene 3: Drucker & Kuratko — Disciplined Execution (510..841) */}
      <Sequence from={510} durationInFrames={331}>
        <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.2} />
        <Scene3Drucker />
      </Sequence>

      {/* Scene 4: Duel Verdict (841..953) */}
      <Sequence from={841} durationInFrames={112}>
        <Audio src={staticFile("reel3/sfx_sub_thud.wav")} volume={0.22} />
        <Scene4Verdict />
      </Sequence>

      {/* Scene 5: Nepal 6 Pillars Transition (953..1059) */}
      <Sequence from={953} durationInFrames={106}>
        <Audio src={staticFile("reel3/sfx_versus_hit.wav")} volume={0.2} />
        <Scene5NepalIntro />
      </Sequence>

      {/* Scene 6: Metric Bars 1-3 (1059..1549) */}
      <Sequence from={1059} durationInFrames={490}>
        <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.18} />
        <Sequence from={189} durationInFrames={30}>
          <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.18} />
        </Sequence>
        <Sequence from={344} durationInFrames={30}>
          <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.18} />
        </Sequence>
        <MetricBarsGroup
          header="NEPAL METRIC BARS • PART 1/2"
          items={[
            {
              num: "01",
              title: "GDP & FDI",
              badge: "F1Soft • Fusemachines",
              formal: "New ventures create revenue streams, taxes & attract foreign investment.",
              analogy: "Turning Nepali code into tax-paying national wealth.",
              fillPct: 84,
              startLocal: 0,
              endLocal: 189,
              color: TOKENS.signalAmber,
            },
            {
              num: "02",
              title: "EMPLOYMENT",
              badge: "Pathao • Daraz",
              formal: "Generates direct tech salaries + indirect platform livelihoods.",
              analogy: "Keeping skilled youth earning at home instead of airport queues.",
              fillPct: 92,
              startLocal: 189,
              endLocal: 344,
              color: TOKENS.cyan,
            },
            {
              num: "03",
              title: "INNOVATION",
              badge: "eSewa • Khalti",
              formal: "Modernizes slow, cash-heavy and manual workflows.",
              analogy: "A 10-second QR tap beats a 2-hour NEA bill queue.",
              fillPct: 88,
              startLocal: 344,
              endLocal: 490,
              color: TOKENS.emerald,
            },
          ]}
        />
      </Sequence>

      {/* Scene 7: Metric Bars 4-6 (1549..2047) */}
      <Sequence from={1549} durationInFrames={498}>
        <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.18} />
        <Sequence from={172} durationInFrames={30}>
          <Audio src={staticFile("reel3/sfx_click.wav")} volume={0.18} />
        </Sequence>
        <Sequence from={309} durationInFrames={30}>
          <Audio src={staticFile("reel3/sfx_sub_thud.wav")} volume={0.2} />
        </Sequence>
        <MetricBarsGroup
          header="NEPAL METRIC BARS • PART 2/2"
          showJoyStickerAtLocal={325}
          items={[
            {
              num: "04",
              title: "REGIONAL DEV",
              badge: "Pokhara • Biratnagar",
              formal: "ICT removes geographic barriers across Nepal.",
              analogy: "Code travels over fiber internet, not Prithvi Highway.",
              fillPct: 82,
              startLocal: 0,
              endLocal: 172,
              color: TOKENS.cyan,
            },
            {
              num: "05",
              title: "LIVING STD",
              badge: "Daraz Nationwide",
              formal: "Healthy competition lowers prices & boosts service quality.",
              analogy: "More startups = better service & zero lazy monopolies.",
              fillPct: 86,
              startLocal: 172,
              endLocal: 309,
              color: TOKENS.signalAmber,
            },
            {
              num: "06",
              title: "IT EXPORTS / FOREX",
              badge: "Leapfrog • Deerwalk",
              formal: "SaaS & outsourcing earn USD/EUR without physical borders.",
              analogy: "Zero shipping containers — pure dollar inflow into Nepal.",
              fillPct: 98,
              startLocal: 309,
              endLocal: 498,
              color: TOKENS.emerald,
            },
          ]}
        />
      </Sequence>

      {/* Scene 8: Exam-Marks Tip + 1.5s IEFE Brand Flash (2047..2250) */}
      <Sequence from={2047} durationInFrames={203}>
        <Audio src={staticFile("reel3/sfx_sub_thud.wav")} volume={0.22} />
        <Scene8Outro />
      </Sequence>

      <PersistentOverlay />
    </AbsoluteFill>
  );
};
