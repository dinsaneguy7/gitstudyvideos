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

export const REEL8_DURATION_FRAMES = 2070; // 69.0s @ 30fps

type CaptionCue = {
  start: number;
  end: number;
  text: string;
};

// Strictly synced to public/reel8/vo_reel8.vtt (30fps)
const CAPTIONS: CaptionCue[] = [
  { start: 2, end: 97, text: "Same builder brain, totally different bank-account risk!" },
  { start: 97, end: 194, text: "In one corner: the Independent Garage Entrepreneur." },
  { start: 194, end: 272, text: "In the other: the Corporate Lab Intrapreneur." },
  { start: 272, end: 342, text: "Round 1: Capital and Risk." },
  { start: 342, end: 481, text: "Entrepreneurs bet personal savings or VC cash — huge personal risk." },
  { start: 481, end: 572, text: "Intrapreneurs use company budgets on a safe salary." },
  { start: 572, end: 658, text: "If it flops, the parent firm absorbs the loss." },
  { start: 658, end: 733, text: "Round 2: Ownership and Equity." },
  { start: 733, end: 800, text: "Entrepreneurs own the venture's equity." },
  { start: 800, end: 915, text: "Intrapreneurs are employees innovating inside an existing firm." },
  { start: 915, end: 1000, text: "Round 3: Freedom vs. Guardrails." },
  { start: 1000, end: 1066, text: "Garage founders pivot overnight." },
  { start: 1066, end: 1204, text: "Intrapreneurs navigate approvals, compliance & brand guardrails." },
  { start: 1204, end: 1260, text: "Round 4: The Reward." },
  { start: 1260, end: 1348, text: "Entrepreneurs chase equity and uncapped profits." },
  { start: 1348, end: 1474, text: "Intrapreneurs earn salary, bonuses & faster career promotions." },
  { start: 1474, end: 1544, text: "Round 5: Nepal in action!" },
  { start: 1544, end: 1630, text: "Building e-Sewa from scratch is Entrepreneurship." },
  { start: 1630, end: 1750, text: "A commercial bank lead launching mobile QR lending inside the bank?" },
  { start: 1750, end: 1801, text: "That is Intrapreneurship!" },
  { start: 1801, end: 2009, text: "5-mark tip: draw a 5-row table comparing all 5 + Nepal examples!" },
  { start: 2009, end: 2070, text: "I EXPLAINED FOR YOUR EASE." },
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
      padding: "20px 24px",
      boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
    }}
  >
    <div
      style={{
        fontFamily: mono,
        fontSize: 17,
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
        fontSize: 27,
        lineHeight: 1.28,
        color: TOKENS.archivalChalk,
        marginBottom: 10,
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
        fontSize: 22,
        lineHeight: 1.3,
        color: TOKENS.signalAmber,
      }}
    >
      → {analogy}
    </div>
  </div>
);

// --- Split-Screen Arena Background ---
const ArenaCanvasBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.deepObsidian, overflow: "hidden" }}>
      {/* Subtle Split Tint: Left Garage Red, Right Corp Lab Cyan */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          background: "linear-gradient(180deg, rgba(230,57,70,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
          background: "linear-gradient(180deg, rgba(56,189,248,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Center Arena Divider Line */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 160,
          bottom: 480,
          width: 2,
          background: `linear-gradient(180deg, transparent, ${TOKENS.signalAmber}33, transparent)`,
        }}
      />
      {/* Forensic Dot Grid */}
      <div
        style={{
          position: "absolute",
          inset: -80,
          backgroundImage: `radial-gradient(rgba(255, 184, 0, 0.11) 1.5px, transparent 1.5px)`,
          backgroundSize: "40px 40px",
          backgroundPosition: `${frame * 0.45}px ${frame * 0.45}px`,
        }}
      />
    </AbsoluteFill>
  );
};

// --- Shared Split-Screen Duel Card Component ---
const SplitDuelArena: React.FC<{
  roundLabel: string;
  roundTitle: string;
  leftTitle: string;
  leftDetail: string;
  leftTag: string;
  leftIcon: React.ReactNode;
  rightTitle: string;
  rightDetail: string;
  rightTag: string;
  rightIcon: React.ReactNode;
  activeSide?: "both" | "left" | "right";
  formalNote: string;
  analogyNote: string;
  leftLocalStart?: number;
  rightLocalStart?: number;
  extraBanner?: React.ReactNode;
}> = ({
  roundLabel,
  roundTitle,
  leftTitle,
  leftDetail,
  leftTag,
  leftIcon,
  rightTitle,
  rightDetail,
  rightTag,
  rightIcon,
  activeSide = "both",
  formalNote,
  analogyNote,
  leftLocalStart = 10,
  rightLocalStart = 35,
  extraBanner,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftPop = spring({ fps, frame: Math.max(0, frame - leftLocalStart), config: { damping: 12, stiffness: 190 } });
  const rightPop = spring({ fps, frame: Math.max(0, frame - rightLocalStart), config: { damping: 12, stiffness: 190 } });

  const leftDim = activeSide === "right" ? 0.55 : 1;
  const rightDim = activeSide === "left" ? 0.55 : 1;

  return (
    <AbsoluteFill style={{ padding: "185px 46px 500px 46px", justifyContent: "flex-start", gap: 20 }}>
      {/* Round Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: `${TOKENS.signalAmber}22`,
            border: `1.5px solid ${TOKENS.signalAmber}`,
            fontFamily: mono,
            fontSize: 17,
            fontWeight: 700,
            color: TOKENS.signalAmber,
            letterSpacing: 1.5,
          }}
        >
          {roundLabel}
        </span>
        <span style={{ fontFamily: mono, fontSize: 16, color: TOKENS.forensicGrey, fontWeight: 700 }}>
          GARAGE VS. CORP LAB
        </span>
      </div>

      <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 900, color: TOKENS.archivalChalk, lineHeight: 1.08 }}>
        {roundTitle}
      </div>

      {/* Split-Screen Arena Cards */}
      <div style={{ display: "flex", gap: 18, alignItems: "stretch", position: "relative" }}>
        {/* Left: Entrepreneur (Garage) */}
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.evidenceRed}`,
            borderRadius: 22,
            padding: "20px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateY(${(1 - leftPop) * 32}px) scale(${0.92 + 0.08 * leftPop})`,
            opacity: leftPop * leftDim,
            boxShadow: activeSide !== "right" ? `0 0 32px ${TOKENS.evidenceRed}33` : "none",
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: TOKENS.evidenceRed, letterSpacing: 1 }}>
            ENTREPRENEUR
          </div>
          <div style={{ margin: "12px 0" }}>{leftIcon}</div>
          <div style={{ fontFamily: jakarta, fontSize: 27, fontWeight: 800, color: TOKENS.archivalChalk, lineHeight: 1.15 }}>
            {leftTitle}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 600, color: TOKENS.forensicGrey, marginTop: 10, lineHeight: 1.25 }}>
            {leftDetail}
          </div>
          <div
            style={{
              marginTop: "auto",
              paddingTop: 14,
              width: "100%",
            }}
          >
            <div
              style={{
                padding: "8px 10px",
                borderRadius: 10,
                backgroundColor: `${TOKENS.evidenceRed}22`,
                border: `1px solid ${TOKENS.evidenceRed}88`,
                fontFamily: mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.evidenceRed,
              }}
            >
              {leftTag}
            </div>
          </div>
        </div>

        {/* Center VS Badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 10,
            width: 58,
            height: 58,
            borderRadius: "50%",
            backgroundColor: TOKENS.signalAmber,
            border: `4px solid ${TOKENS.deepObsidian}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: jakarta,
            fontWeight: 900,
            fontSize: 22,
            color: TOKENS.deepObsidian,
            boxShadow: `0 0 24px ${TOKENS.signalAmber}66`,
          }}
        >
          VS
        </div>

        {/* Right: Intrapreneur (Corporate Lab) */}
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.cyan}`,
            borderRadius: 22,
            padding: "20px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateY(${(1 - rightPop) * 32}px) scale(${0.92 + 0.08 * rightPop})`,
            opacity: rightPop * rightDim,
            boxShadow: activeSide !== "left" ? `0 0 32px ${TOKENS.cyan}33` : "none",
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: TOKENS.cyan, letterSpacing: 1 }}>
            INTRAPRENEUR
          </div>
          <div style={{ margin: "12px 0" }}>{rightIcon}</div>
          <div style={{ fontFamily: jakarta, fontSize: 27, fontWeight: 800, color: TOKENS.archivalChalk, lineHeight: 1.15 }}>
            {rightTitle}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 600, color: TOKENS.forensicGrey, marginTop: 10, lineHeight: 1.25 }}>
            {rightDetail}
          </div>
          <div
            style={{
              marginTop: "auto",
              paddingTop: 14,
              width: "100%",
            }}
          >
            <div
              style={{
                padding: "8px 10px",
                borderRadius: 10,
                backgroundColor: `${TOKENS.cyan}22`,
                border: `1px solid ${TOKENS.cyan}88`,
                fontFamily: mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.cyan,
              }}
            >
              {rightTag}
            </div>
          </div>
        </div>
      </div>

      {extraBanner}

      <DualLayerNote tag="DUAL-LAYER EXAM NOTE" formal={formalNote} analogy={analogyNote} accent={TOKENS.signalAmber} />
    </AbsoluteFill>
  );
};

// --- Scene 1: Opening Hook (f0..272) ---
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titlePop = spring({ fps, frame, config: { damping: 12, stiffness: 190 } });
  const leftSlide = spring({ fps, frame: Math.max(0, frame - 90), config: { damping: 12, stiffness: 180 } });
  const rightSlide = spring({ fps, frame: Math.max(0, frame - 188), config: { damping: 12, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ padding: "190px 46px 500px 46px", justifyContent: "space-between" }}>
      <div style={{ textAlign: "center", transform: `scale(${0.9 + 0.1 * titlePop})` }}>
        <div
          style={{
            display: "inline-block",
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: `${TOKENS.signalAmber}22`,
            border: `1.5px solid ${TOKENS.signalAmber}`,
            fontFamily: mono,
            fontSize: 17,
            fontWeight: 700,
            color: TOKENS.signalAmber,
            letterSpacing: 1.8,
            marginBottom: 14,
          }}
        >
          IT248 TOPIC 1.2 • SPLIT-SCREEN DUEL ARENA
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 900, color: TOKENS.archivalChalk, lineHeight: 1.12 }}>
          SAME BUILDER BRAIN.
          <br />
          <span style={{ color: TOKENS.evidenceRed }}>DIFFERENT BANK-ACCOUNT RISK!</span>
        </div>
      </div>

      {/* Arena Corners */}
      <div style={{ display: "flex", gap: 18, alignItems: "stretch", position: "relative" }}>
        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.evidenceRed}`,
            borderRadius: 24,
            padding: "26px 18px",
            textAlign: "center",
            transform: `translateX(${(1 - leftSlide) * -110}px)`,
            opacity: Math.max(0.25, leftSlide),
            boxShadow: `0 0 36px ${TOKENS.evidenceRed}33`,
          }}
        >
          <svg width="86" height="86" viewBox="0 0 86 86" style={{ margin: "0 auto 12px auto" }}>
            <circle cx="43" cy="43" r="39" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="3" />
            <path d="M22 54 L43 24 L64 54 Z" fill="none" stroke={TOKENS.evidenceRed} strokeWidth="3.5" />
            <rect x="33" y="46" width="20" height="14" rx="3" fill={TOKENS.evidenceRed} />
          </svg>
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: TOKENS.evidenceRed }}>CORNER A</div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 6 }}>
            INDEPENDENT GARAGE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: TOKENS.signalAmber, marginTop: 8 }}>
            ENTREPRENEUR
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 10,
            width: 72,
            height: 72,
            borderRadius: "50%",
            backgroundColor: TOKENS.signalAmber,
            border: `5px solid ${TOKENS.deepObsidian}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: jakarta,
            fontWeight: 900,
            fontSize: 28,
            color: TOKENS.deepObsidian,
          }}
        >
          VS
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.cyan}`,
            borderRadius: 24,
            padding: "26px 18px",
            textAlign: "center",
            transform: `translateX(${(1 - rightSlide) * 110}px)`,
            opacity: Math.max(0.25, rightSlide),
            boxShadow: `0 0 36px ${TOKENS.cyan}33`,
          }}
        >
          <svg width="86" height="86" viewBox="0 0 86 86" style={{ margin: "0 auto 12px auto" }}>
            <circle cx="43" cy="43" r="39" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="3" />
            <rect x="27" y="22" width="32" height="42" rx="4" fill="none" stroke={TOKENS.cyan} strokeWidth="3.5" />
            <line x1="35" y1="32" x2="51" y2="32" stroke={TOKENS.cyan} strokeWidth="3" />
            <line x1="35" y1="42" x2="51" y2="42" stroke={TOKENS.cyan} strokeWidth="3" />
            <line x1="35" y1="52" x2="51" y2="52" stroke={TOKENS.cyan} strokeWidth="3" />
          </svg>
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: TOKENS.cyan }}>CORNER B</div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 900, color: TOKENS.archivalChalk, marginTop: 6 }}>
            CORPORATE LAB
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: TOKENS.cyan, marginTop: 8 }}>
            INTRAPRENEUR
          </div>
        </div>
      </div>

      <DualLayerNote
        tag="2-MARK EXAM HOOK"
        formal="Both create new products & value — the difference is WHO funds it, WHO owns it & WHO absorbs the risk."
        analogy="Same coding superpowers, totally different consequences if the server catches fire."
      />
    </AbsoluteFill>
  );
};

// --- Scene 2: Round 1 — Capital & Risk (f272..658, dur 386) ---
const Scene2CapitalRisk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showSticker = frame >= 95;
  const stickerPop = spring({ fps, frame: Math.max(0, frame - 95), config: { damping: 10, stiffness: 220 } });
  const activeSide = frame < 209 ? "left" : "right";

  return (
    <AbsoluteFill>
      <SplitDuelArena
        roundLabel="ROUND 1 / 5"
        roundTitle="CAPITAL & RISK"
        activeSide={activeSide}
        leftLocalStart={70}
        rightLocalStart={209}
        leftTitle="Personal / VC Cash"
        leftDetail="Bets personal savings or external VC capital. High personal financial risk."
        leftTag="RISK: 95% ON FOUNDER"
        leftIcon={
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="32" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="2.5" />
            <text x="35" y="44" textAnchor="middle" fill={TOKENS.evidenceRed} fontSize="28" fontWeight="900" fontFamily="sans-serif">
              $
            </text>
          </svg>
        }
        rightTitle="Company Budget"
        rightDetail="Uses firm's R&D budget on a safe salary. Parent firm absorbs failure!"
        rightTag="RISK: LOW (SALARIED)"
        rightIcon={
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="32" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="2.5" />
            <path d="M35 16 L51 24 V37 C51 47 43 54 35 57 C27 54 19 47 19 37 V24 Z" fill="none" stroke={TOKENS.cyan} strokeWidth="3" />
          </svg>
        }
        formalNote="Entrepreneur raises personal/VC capital & bears personal loss; Intrapreneur uses company capital while the parent firm absorbs failure."
        analogyNote="Betting your own rent money vs. experimenting on the boss's corporate card."
      />
      {showSticker && (
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 230,
            transform: `scale(${stickerPop}) rotate(-8deg)`,
            backgroundColor: TOKENS.deepObsidian,
            border: `3px solid ${TOKENS.evidenceRed}`,
            borderRadius: 18,
            padding: 6,
            boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
          }}
        >
          <Img src={staticFile("reel8/sticker_sweat.png")} style={{ width: 96, height: 96, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- Scene 3: Round 2 — Ownership & Equity (f658..915, dur 257) ---
const Scene3Ownership: React.FC = () => {
  const frame = useCurrentFrame();
  const activeSide = frame < 142 ? "left" : "right";

  return (
    <SplitDuelArena
      roundLabel="ROUND 2 / 5"
      roundTitle="OWNERSHIP & EQUITY"
      activeSide={activeSide}
      leftLocalStart={75}
      rightLocalStart={142}
      leftTitle="Owns Venture Equity"
      leftDetail="Holds founder shares, IP rights, and full legal ownership of the startup."
      leftTag="CAP TABLE OWNER"
      leftIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="2.5" />
          <path d="M35 35 L35 15 A20 20 0 1 1 17 44 Z" fill={TOKENS.evidenceRed} />
        </svg>
      }
      rightTitle="Salaried Employee"
      rightDetail="Innovates inside an existing firm; the company owns the product & IP."
      rightTag="EMPLOYEE INSIDE FIRM"
      rightIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="2.5" />
          <rect x="22" y="20" width="26" height="32" rx="4" fill="none" stroke={TOKENS.cyan} strokeWidth="3" />
          <circle cx="35" cy="31" r="5" fill={TOKENS.cyan} />
          <line x1="27" y1="43" x2="43" y2="43" stroke={TOKENS.cyan} strokeWidth="3" />
        </svg>
      }
      formalNote="Entrepreneur owns the venture's equity; Intrapreneur is an employee innovating inside an established organization."
      analogyNote="Owning the entire momo shop vs. being the head chef inventing a new platter on payroll."
    />
  );
};

// --- Scene 4: Round 3 — Freedom vs. Corporate Guardrails (f915..1204, dur 289) ---
const Scene4Freedom: React.FC = () => {
  const frame = useCurrentFrame();
  const activeSide = frame < 151 ? "left" : "right";

  return (
    <SplitDuelArena
      roundLabel="ROUND 3 / 5"
      roundTitle="FREEDOM VS. GUARDRAILS"
      activeSide={activeSide}
      leftLocalStart={85}
      rightLocalStart={151}
      leftTitle="Pivot Overnight"
      leftDetail="Total founder autonomy — ship features, change pricing, or pivot at 2 AM."
      leftTag="ZERO RED TAPE"
      leftIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="2.5" />
          <path d="M20 42 L34 22 L34 34 L50 28 L36 48 L36 36 Z" fill={TOKENS.evidenceRed} />
        </svg>
      }
      rightTitle="Corporate Guardrails"
      rightDetail="Must clear management approvals, compliance, and strict brand rules."
      rightTag="APPROVALS + COMPLIANCE"
      rightIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="2.5" />
          <rect x="20" y="24" width="30" height="22" rx="4" fill="none" stroke={TOKENS.cyan} strokeWidth="3" />
          <line x1="26" y1="32" x2="44" y2="32" stroke={TOKENS.cyan} strokeWidth="3" />
          <line x1="26" y1="39" x2="38" y2="39" stroke={TOKENS.cyan} strokeWidth="3" />
        </svg>
      }
      formalNote="Entrepreneurs enjoy high operational freedom; Intrapreneurs operate within corporate guardrails, policies & approval hierarchies."
      analogyNote="Deploying straight to prod vs. waiting for Legal, Risk, and Brand to sign off."
    />
  );
};

// --- Scene 5: Round 4 — The Reward (f1204..1474, dur 270) ---
const Scene5Reward: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeSide = frame < 144 ? "left" : "right";
  const showSticker = frame >= 155;
  const stickerPop = spring({ fps, frame: Math.max(0, frame - 155), config: { damping: 10, stiffness: 220 } });

  return (
    <AbsoluteFill>
      <SplitDuelArena
        roundLabel="ROUND 4 / 5"
        roundTitle="THE REWARD"
        activeSide={activeSide}
        leftLocalStart={56}
        rightLocalStart={144}
        leftTitle="Equity & Profits"
        leftDetail="Uncapped upside from company profits, dividends, or startup exit."
        leftTag="UNCAPPED UPSIDE"
        leftIcon={
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="32" fill={`${TOKENS.evidenceRed}22`} stroke={TOKENS.evidenceRed} strokeWidth="2.5" />
            <polyline points="18,46 30,36 39,40 52,22" fill="none" stroke={TOKENS.emerald} strokeWidth="4" strokeLinecap="round" />
          </svg>
        }
        rightTitle="Salary + Bonuses"
        rightDetail="Fixed monthly salary, performance bonuses, and faster career promotions."
        rightTag="STEADY + CAREER GROWTH"
        rightIcon={
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="32" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="2.5" />
            <rect x="20" y="27" width="30" height="18" rx="4" fill="none" stroke={TOKENS.cyan} strokeWidth="3" />
            <circle cx="35" cy="36" r="4.5" fill={TOKENS.signalAmber} />
          </svg>
        }
        formalNote="Entrepreneurs earn residual profits & equity appreciation; Intrapreneurs earn salary, bonuses, and career advancement."
        analogyNote="High-variance startup jackpot vs. guaranteed monthly paycheck + VP title."
      />
      {showSticker && (
        <div
          style={{
            position: "absolute",
            right: 44,
            top: 230,
            transform: `scale(${stickerPop}) rotate(6deg)`,
            backgroundColor: TOKENS.deepObsidian,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 18,
            padding: 6,
            boxShadow: "0 12px 28px rgba(0,0,0,0.6)",
          }}
        >
          <Img src={staticFile("reel8/sticker_boss.png")} style={{ width: 96, height: 96, objectFit: "contain" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- Scene 6: Round 5 — Nepal Examples (f1474..1801, dur 327) ---
const Scene6NepalExamples: React.FC = () => {
  const frame = useCurrentFrame();
  const activeSide = frame < 156 ? "left" : "right";

  return (
    <SplitDuelArena
      roundLabel="ROUND 5 / 5 • NEPAL"
      roundTitle="NEPAL IN ACTION"
      activeSide={activeSide}
      leftLocalStart={70}
      rightLocalStart={156}
      leftTitle="e-Sewa Founder"
      leftDetail="Built Nepal's pioneer digital wallet from scratch with independent venture risk."
      leftTag="ENTREPRENEURSHIP"
      leftIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.emerald}22`} stroke={TOKENS.emerald} strokeWidth="2.5" />
          <text x="35" y="43" textAnchor="middle" fill={TOKENS.emerald} fontSize="22" fontWeight="900" fontFamily="monospace">
            eS
          </text>
        </svg>
      }
      rightTitle="Bank Product Lead"
      rightDetail="Launched mobile QR lending inside an existing Nepali commercial bank."
      rightTag="INTRAPRENEURSHIP"
      rightIcon={
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r="32" fill={`${TOKENS.cyan}22`} stroke={TOKENS.cyan} strokeWidth="2.5" />
          <rect x="22" y="22" width="10" height="10" fill={TOKENS.cyan} />
          <rect x="38" y="22" width="10" height="10" fill={TOKENS.cyan} />
          <rect x="22" y="38" width="10" height="10" fill={TOKENS.cyan} />
          <rect x="38" y="38" width="10" height="10" fill={TOKENS.signalAmber} />
        </svg>
      }
      formalNote="TU Exam Anchor: Cite e-Sewa (independent startup) vs. a commercial bank's internal mobile QR lending team."
      analogyNote="e-Sewa built a brand-new stadium; the bank lead launched a new digital wing inside the bank."
    />
  );
};

// --- Scene 7: 5-Mark Exam Table Tip + 1.5s+ IEFE Brand Flash (f1801..2070, dur 269) ---
const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBrandFlash = frame >= 208; // f2009..2070 -> 61 frames (~2.03s >= 1.5s)
  const tablePop = spring({ fps, frame, config: { damping: 13, stiffness: 185 } });
  const flashPop = spring({ fps, frame: Math.max(0, frame - 208), config: { damping: 11, stiffness: 240 } });

  if (!isBrandFlash) {
    const rows = [
      ["Capital & Risk", "Personal / VC (High)", "Company (Salaried)"],
      ["Ownership", "Owns Venture Equity", "Employee in Firm"],
      ["Freedom", "Full Autonomy", "Corp Guardrails"],
      ["Reward", "Equity & Profits", "Salary + Bonuses"],
      ["Nepal Example", "e-Sewa Founder", "Bank QR Lending Lead"],
    ];

    return (
      <AbsoluteFill style={{ padding: "190px 46px 500px 46px", justifyContent: "center" }}>
        <div
          style={{
            backgroundColor: TOKENS.tacticalSlate,
            border: `3px solid ${TOKENS.signalAmber}`,
            borderRadius: 24,
            padding: "24px 22px",
            transform: `scale(${0.92 + 0.08 * tablePop})`,
            boxShadow: `0 0 44px ${TOKENS.signalAmber}33`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: TOKENS.signalAmber, letterSpacing: 1.8, textAlign: "center" }}>
            5-MARK TU EXAM CHEAT TABLE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 900, color: TOKENS.archivalChalk, textAlign: "center", margin: "8px 0 18px 0" }}>
            DRAW THESE 5 ROWS FOR FULL MARKS
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", gap: 8, fontFamily: mono, fontSize: 15, fontWeight: 700, color: TOKENS.forensicGrey, padding: "0 10px" }}>
              <div style={{ flex: 1.1 }}>BASIS</div>
              <div style={{ flex: 1.2, color: TOKENS.evidenceRed }}>ENTREPRENEUR</div>
              <div style={{ flex: 1.2, color: TOKENS.cyan }}>INTRAPRENEUR</div>
            </div>
            {rows.map(([basis, ent, intra]) => (
              <div
                key={basis}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  backgroundColor: TOKENS.deepObsidian,
                  border: `1px solid ${TOKENS.borderSubtle}`,
                  borderRadius: 12,
                  padding: "11px 12px",
                  fontFamily: jakarta,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                <div style={{ flex: 1.1, color: TOKENS.signalAmber }}>{basis}</div>
                <div style={{ flex: 1.2, color: TOKENS.archivalChalk }}>{ent}</div>
                <div style={{ flex: 1.2, color: TOKENS.archivalChalk }}>{intra}</div>
              </div>
            ))}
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
        paddingBottom: 240,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `scale(${0.86 + 0.14 * flashPop})`,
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

// --- Persistent IEFE Monogram (60, 60) + Safe-Zone Captions ---
const PersistentOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCue = CAPTIONS.find((c) => frame >= c.start && frame < c.end);

  const progress = interpolate(frame, [0, REEL8_DURATION_FRAMES], [0, 100], {
    extrapolateRight: "clamp",
  });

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

      {/* Top-Right Badge */}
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
        TOPIC 1.2 • REEL 08
      </div>

      {/* Synced Captions strictly inside Shorts Safe Zone (y=1215..1380px, above y=1440 dead zone) */}
      {activeCue && (
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 52,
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

      {/* Subtle Progress Bar at Safe-Zone Bottom (y=1424) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 1424,
          height: 5,
          borderRadius: 999,
          backgroundColor: "rgba(140,150,166,0.22)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: TOKENS.signalAmber,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Reel8Comp: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.deepObsidian }}>
      <ArenaCanvasBackground />

      {/* Voiceover + Ducked BGM (-22dB) */}
      <Audio src={staticFile("reel8/vo_reel8.mp3")} volume={1.0} />
      <Audio src={staticFile("reel8/bgm_reel8.mp3")} volume={0.85} />

      {/* Scene 1: Opening Hook (0..272) */}
      <Sequence from={0} durationInFrames={272}>
        <Audio src={staticFile("reel8/sfx_arena_hit.wav")} volume={0.22} />
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Round 1 — Capital & Risk (272..658) */}
      <Sequence from={272} durationInFrames={386}>
        <Audio src={staticFile("reel8/sfx_whoosh.wav")} volume={0.2} />
        <Sequence from={95} durationInFrames={30}>
          <Audio src={staticFile("reel8/sfx_pop.wav")} volume={0.2} />
        </Sequence>
        <Scene2CapitalRisk />
      </Sequence>

      {/* Scene 3: Round 2 — Ownership & Equity (658..915) */}
      <Sequence from={658} durationInFrames={257}>
        <Audio src={staticFile("reel8/sfx_whoosh.wav")} volume={0.2} />
        <Scene3Ownership />
      </Sequence>

      {/* Scene 4: Round 3 — Freedom vs. Guardrails (915..1204) */}
      <Sequence from={915} durationInFrames={289}>
        <Audio src={staticFile("reel8/sfx_whoosh.wav")} volume={0.2} />
        <Scene4Freedom />
      </Sequence>

      {/* Scene 5: Round 4 — The Reward (1204..1474) */}
      <Sequence from={1204} durationInFrames={270}>
        <Audio src={staticFile("reel8/sfx_coins.wav")} volume={0.22} />
        <Sequence from={155} durationInFrames={30}>
          <Audio src={staticFile("reel8/sfx_pop.wav")} volume={0.2} />
        </Sequence>
        <Scene5Reward />
      </Sequence>

      {/* Scene 6: Round 5 — Nepal Examples (1474..1801) */}
      <Sequence from={1474} durationInFrames={327}>
        <Audio src={staticFile("reel8/sfx_arena_hit.wav")} volume={0.2} />
        <Scene6NepalExamples />
      </Sequence>

      {/* Scene 7: 5-Mark Table Tip + IEFE Flash (1801..2070) */}
      <Sequence from={1801} durationInFrames={269}>
        <Audio src={staticFile("reel8/sfx_pop.wav")} volume={0.2} />
        <Scene7Outro />
      </Sequence>

      <PersistentOverlay />
    </AbsoluteFill>
  );
};
