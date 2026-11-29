import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandBadge, IEFE, jakarta, mono, secToFrame } from "./IefeChrome";

export type ClipartItem = {
  src: string; // e.g. "shared_assets/clipart/bank.svg"
  label: string;
  color: string;
  delaySec?: number;
};

export const ClipartTile: React.FC<{
  src: string;
  label: string;
  color: string;
  size?: number;
  delayFrame?: number;
}> = ({ src, label, color, size = 110, delayFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delayFrame);
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 150 } });
  const floatY = Math.sin((frame + delayFrame) / 14) * 5;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        backgroundColor: IEFE.obsidian,
        border: `2px solid ${color}`,
        borderRadius: 18,
        padding: "14px 12px",
        opacity: frame >= delayFrame ? pop : 0.15,
        transform: `scale(${0.85 + 0.15 * pop}) translateY(${floatY}px)`,
        boxShadow: `0 8px 24px ${color}1F`,
      }}
    >
      <Img src={staticFile(src)} style={{ width: size, height: size, objectFit: "contain" }} />
      <span
        style={{
          fontFamily: mono,
          fontSize: 15,
          fontWeight: 700,
          color: IEFE.chalk,
          textAlign: "center",
          lineHeight: 1.2,
        }}
      >
        {label}
      </span>
    </div>
  );
};

// 1. Hero Visual Hook Stage (fills y=180..1200 with big animated clipart, GIF reaction, and badges)
export const HeroVisualHookStage: React.FC<{
  badge: string;
  headline: string;
  subline: string;
  accent: string;
  heroClipart: string;
  secondaryClipart: string;
  gifSrc: string;
  brands?: { label: string; color: string; sub?: string }[];
  trapText?: string;
  trapDelaySec?: number;
}> = ({
  badge,
  headline,
  subline,
  accent,
  heroClipart,
  secondaryClipart,
  gifSrc,
  brands = [],
  trapText,
  trapDelaySec = 3.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const trapFrame = secToFrame(trapDelaySec);
  const trapPop = spring({ frame: Math.max(0, frame - trapFrame), fps, config: { damping: 11, stiffness: 190 } });
  const pulse = 1 + Math.sin(frame / 10) * 0.03;

  return (
    <AbsoluteFill style={{ padding: "170px 48px 500px 48px", justifyContent: "space-between" }}>
      {/* Top Banner */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${accent}`,
          borderRadius: 22,
          padding: "20px 24px",
          opacity: headPop,
          transform: `translateY(${(1 - headPop) * 20}px)`,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: accent, letterSpacing: "0.08em" }}>
          {badge}
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 6, lineHeight: 1.18 }}>
          {headline}
        </div>
      </div>

      {/* Center Stage Visuals */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          marginTop: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", width: "100%" }}>
          <div style={{ transform: `scale(${pulse})` }}>
            <Img src={staticFile(heroClipart)} style={{ width: 175, height: 175, objectFit: "contain" }} />
          </div>
          <svg width="90" height="40" viewBox="0 0 90 40">
            <path d="M5 20 H75 M62 8 L78 20 L62 32" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <Img src={staticFile(secondaryClipart)} style={{ width: 155, height: 155, objectFit: "contain" }} />
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 700, color: IEFE.chalk, textAlign: "center", lineHeight: 1.3 }}>
          {subline}
        </div>

        {brands.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {brands.map((b) => (
              <BrandBadge key={b.label} label={b.label} color={b.color} sub={b.sub} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Reaction / Trap Strip */}
      <div
        style={{
          marginTop: 14,
          backgroundColor: trapText ? "rgba(230,57,70,0.14)" : IEFE.obsidian,
          border: `2px solid ${trapText ? IEFE.red : accent}`,
          borderRadius: 20,
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: frame >= trapFrame ? trapPop : 0.85,
          transform: `scale(${frame >= trapFrame ? 0.94 + 0.06 * trapPop : 0.96})`,
        }}
      >
        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, maxWidth: "72%" }}>
          {trapText || "Exam-Verified Concept + Nepal IT Context"}
        </div>
        <Img src={staticFile(gifSrc)} style={{ width: 110, height: 110, objectFit: "contain", borderRadius: 14 }} />
      </div>
    </AbsoluteFill>
  );
};

// 2. Split Arena Duel Stage
export const SplitArenaStage: React.FC<{
  badge: string;
  title: string;
  leftTitle: string;
  leftColor: string;
  leftClipart: string;
  leftPoints: string[];
  rightTitle: string;
  rightColor: string;
  rightClipart: string;
  rightPoints: string[];
  rightDelaySec?: number;
  gifSrc: string;
  bottomTip: string;
  brands?: { label: string; color: string; sub?: string }[];
}> = ({
  badge,
  title,
  leftTitle,
  leftColor,
  leftClipart,
  leftPoints,
  rightTitle,
  rightColor,
  rightClipart,
  rightPoints,
  rightDelaySec = 3.0,
  gifSrc,
  bottomTip,
  brands = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const rFrame = secToFrame(rightDelaySec);
  const p2 = spring({ frame: Math.max(0, frame - rFrame), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "170px 44px 500px 44px", justifyContent: "space-between" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.amber}`, borderRadius: 20, padding: "16px 22px", opacity: p1 }}>
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>{badge}</div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>{title}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 12, flex: 1 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${leftColor}`, borderRadius: 22, padding: "18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: p1 }}>
          <Img src={staticFile(leftClipart)} style={{ width: 125, height: 125, objectFit: "contain" }} />
          <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: leftColor, textAlign: "center" }}>{leftTitle}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
            {leftPoints.map((pt, i) => (
              <div key={i} style={{ backgroundColor: IEFE.obsidian, borderRadius: 10, padding: "10px 12px", fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk }}>
                • {pt}
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${rightColor}`, borderRadius: 22, padding: "18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: frame >= rFrame ? p2 : 0.25 }}>
          <Img src={staticFile(rightClipart)} style={{ width: 125, height: 125, objectFit: "contain" }} />
          <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: rightColor, textAlign: "center" }}>{rightTitle}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
            {rightPoints.map((pt, i) => (
              <div key={i} style={{ backgroundColor: IEFE.obsidian, borderRadius: 10, padding: "10px 12px", fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk }}>
                • {pt}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 12, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 18, padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: "74%" }}>
          <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>{bottomTip}</div>
          {brands.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {brands.map((b) => <BrandBadge key={b.label} label={b.label} color={b.color} sub={b.sub} />)}
            </div>
          )}
        </div>
        <Img src={staticFile(gifSrc)} style={{ width: 96, height: 96, objectFit: "contain", borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};

// 3. Animated Pipeline / Waypoint Ladder Stage
export const PipelineFlowStage: React.FC<{
  badge: string;
  title: string;
  accent: string;
  steps: { label: string; sub: string; clipart: string; color: string; delaySec: number }[];
  gifSrc?: string;
  brands?: { label: string; color: string; sub?: string }[];
}> = ({ badge, title, accent, steps, gifSrc, brands = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "170px 48px 500px 48px", justifyContent: "space-between" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${accent}`, borderRadius: 20, padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: pop }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: accent }}>{badge}</div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>{title}</div>
        </div>
        {gifSrc && <Img src={staticFile(gifSrc)} style={{ width: 76, height: 76, objectFit: "contain", borderRadius: 12 }} />}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12, flex: 1, justifyContent: "center" }}>
        {steps.map((st, idx) => {
          const dFrame = secToFrame(st.delaySec);
          const active = frame >= dFrame;
          const sPop = spring({ frame: Math.max(0, frame - dFrame), fps, config: { damping: 13, stiffness: 150 } });
          return (
            <div
              key={idx}
              style={{
                backgroundColor: IEFE.slate,
                border: `2.5px solid ${active ? st.color : IEFE.border}`,
                borderRadius: 18,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: active ? sPop : 0.28,
                transform: `translateX(${active ? (1 - sPop) * 35 : 0}px)`,
              }}
            >
              <Img src={staticFile(st.clipart)} style={{ width: 82, height: 82, objectFit: "contain", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: st.color }}>STEP 0{idx + 1}</div>
                <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk }}>{st.label}</div>
                <div style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 600, color: IEFE.grey, marginTop: 2 }}>{st.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {brands.length > 0 && (
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          {brands.map((b) => <BrandBadge key={b.label} label={b.label} color={b.color} sub={b.sub} />)}
        </div>
      )}
    </AbsoluteFill>
  );
};

// 4. Clipart Grid / Matrix Stage (4 or 6 rich clipart tiles + animated GIF + BrandBadges)
export const ClipartMatrixStage: React.FC<{
  badge: string;
  title: string;
  accent: string;
  tiles: { src: string; label: string; sub: string; color: string; delaySec: number }[];
  gifSrc: string;
  footerText: string;
  brands?: { label: string; color: string; sub?: string }[];
}> = ({ badge, title, accent, tiles, gifSrc, footerText, brands = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const cols = tiles.length <= 4 ? "1fr 1fr" : "1fr 1fr 1fr";

  return (
    <AbsoluteFill style={{ padding: "170px 44px 500px 44px", justifyContent: "space-between" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${accent}`, borderRadius: 20, padding: "16px 22px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: accent }}>{badge}</div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>{title}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, marginTop: 12, flex: 1 }}>
        {tiles.map((t, i) => {
          const dFrame = secToFrame(t.delaySec);
          const active = frame >= dFrame;
          const tPop = spring({ frame: Math.max(0, frame - dFrame), fps, config: { damping: 12, stiffness: 155 } });
          return (
            <div
              key={i}
              style={{
                backgroundColor: IEFE.slate,
                border: `2.5px solid ${active ? t.color : IEFE.border}`,
                borderRadius: 18,
                padding: "14px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity: active ? tPop : 0.25,
                transform: `scale(${active ? 0.9 + 0.1 * tPop : 0.94})`,
              }}
            >
              <Img src={staticFile(t.src)} style={{ width: tiles.length <= 4 ? 108 : 82, height: tiles.length <= 4 ? 108 : 82, objectFit: "contain" }} />
              <div style={{ fontFamily: jakarta, fontSize: tiles.length <= 4 ? 21 : 18, fontWeight: 800, color: t.color, textAlign: "center" }}>
                {t.label}
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 16, fontWeight: 600, color: IEFE.chalk, textAlign: "center", lineHeight: 1.25 }}>
                {t.sub}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 12, backgroundColor: IEFE.obsidian, border: `2px solid ${accent}`, borderRadius: 18, padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: "74%" }}>
          <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>{footerText}</div>
          {brands.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {brands.map((b) => <BrandBadge key={b.label} label={b.label} color={b.color} sub={b.sub} />)}
            </div>
          )}
        </div>
        <Img src={staticFile(gifSrc)} style={{ width: 90, height: 90, objectFit: "contain", borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};

// 5. Metric Bars & Formula Stage
export const MetricBarsStage: React.FC<{
  badge: string;
  title: string;
  accent: string;
  bars: { label: string; valueLabel: string; pct: number; color: string; clipart: string; delaySec: number }[];
  formula: string;
  gifSrc: string;
  brands?: { label: string; color: string; sub?: string }[];
}> = ({ badge, title, accent, bars, formula, gifSrc, brands = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "170px 48px 500px 48px", justifyContent: "space-between" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${accent}`, borderRadius: 20, padding: "16px 22px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: accent }}>{badge}</div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>{title}</div>
      </div>

      <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.border}`, borderRadius: 22, padding: "20px", display: "flex", flexDirection: "column", gap: 16, marginTop: 12 }}>
        {bars.map((b, i) => {
          const dFrame = secToFrame(b.delaySec);
          const w = interpolate(frame, [dFrame, dFrame + 24], [0, b.pct], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Img src={staticFile(b.clipart)} style={{ width: 64, height: 64, objectFit: "contain", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
                  <span>{b.label}</span>
                  <span style={{ color: b.color }}>{b.valueLabel}</span>
                </div>
                <div style={{ height: 18, borderRadius: 99, backgroundColor: IEFE.obsidian, marginTop: 6, overflow: "hidden" }}>
                  <div style={{ width: `${w}%`, height: "100%", backgroundColor: b.color, borderRadius: 99 }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 12, backgroundColor: IEFE.obsidian, border: `2.5px solid ${accent}`, borderRadius: 18, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ maxWidth: "74%" }}>
          <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 700, color: accent }}>{formula}</div>
          {brands.length > 0 && (
            <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {brands.map((b) => <BrandBadge key={b.label} label={b.label} color={b.color} sub={b.sub} />)}
            </div>
          )}
        </div>
        <Img src={staticFile(gifSrc)} style={{ width: 92, height: 92, objectFit: "contain", borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};
