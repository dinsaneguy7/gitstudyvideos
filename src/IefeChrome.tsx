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
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/SpaceMono";

export const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: mono } = loadMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const IEFE = {
  obsidian: "#0A0E17",
  slate: "#131B2E",
  chalk: "#F5F5F3",
  grey: "#8C96A6",
  red: "#E63946",
  amber: "#FFB800",
  cyan: "#00D4FF",
  emerald: "#10B981",
  violet: "#A855F7",
  border: "#23304C",
} as const;

export type CueItem = {
  start: number;
  end: number;
  text: string;
};

export const secToFrame = (sec: number, fps = 30) => Math.round(sec * fps);

export const IefeGridBg: React.FC<{ accent?: string }> = ({ accent = IEFE.amber }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.35) % 48;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian, overflow: "hidden" }}>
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
          background: `radial-gradient(circle, ${accent}14 0%, transparent 68%)`,
          left: 180,
          top: 300 + Math.sin(frame / 45) * 28,
        }}
      />
      {/* Corner crop marks */}
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 36,
          width: 24,
          height: 24,
          borderTop: `2px solid ${IEFE.grey}44`,
          borderLeft: `2px solid ${IEFE.grey}44`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 36,
          top: 36,
          width: 24,
          height: 24,
          borderTop: `2px solid ${IEFE.grey}44`,
          borderRight: `2px solid ${IEFE.grey}44`,
        }}
      />
      {/* Safe-zone hairline at y=1440 */}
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

export const IefeOwlBug: React.FC<{
  topicTag: string;
  archetypeTag: string;
  accent?: string;
}> = ({ topicTag, archetypeTag, accent = IEFE.amber }) => (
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
    <svg viewBox="-15 -15 130 130" width={60} height={60} role="img" aria-label="IEFE Owl Monogram">
      <rect x="-15" y="-15" width="130" height="130" rx="18" fill={IEFE.obsidian} stroke={IEFE.border} strokeWidth="3" />
      <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={IEFE.amber} />
      <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={IEFE.chalk} />
      <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={IEFE.chalk} />
      <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={IEFE.chalk} />
      <polygon points="32,34.5 37,38.5 32,39.2" fill={IEFE.amber} />
      <polygon points="50,34.5 45,38.5 50,39.2" fill={IEFE.amber} />
      <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={IEFE.amber} />
    </svg>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <span
        style={{
          fontFamily: mono,
          fontSize: 16,
          fontWeight: 700,
          color: accent,
          letterSpacing: "0.14em",
        }}
      >
        {topicTag}
      </span>
      <span
        style={{
          fontFamily: mono,
          fontSize: 12,
          color: IEFE.grey,
          letterSpacing: "0.08em",
        }}
      >
        {archetypeTag}
      </span>
    </div>
  </div>
);

export const IefeSafeCaptions: React.FC<{
  cues: CueItem[];
  accent?: string;
}> = ({ cues, accent = IEFE.amber }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = cues.find((c) => t >= c.start && t < c.end);
  if (!active) return null;

  const localFrame = frame - secToFrame(active.start, fps);
  const opacity = interpolate(localFrame, [0, 5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1235,
        maxHeight: 170,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(19, 27, 46, 0.94)",
          border: `2px solid ${accent}`,
          borderRadius: 16,
          padding: "14px 24px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        <span
          style={{
            fontFamily: jakarta,
            fontSize: 28,
            fontWeight: 800,
            color: IEFE.chalk,
            lineHeight: 1.25,
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};

export const IefeProgressBar: React.FC<{ accent?: string }> = ({ accent = IEFE.amber }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, (frame / durationInFrames) * 100);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1416,
        height: 5,
        borderRadius: 99,
        backgroundColor: "rgba(140, 150, 166, 0.22)",
        overflow: "hidden",
        zIndex: 45,
      }}
    >
      <div style={{ width: `${pct}%`, height: "100%", backgroundColor: accent }} />
    </div>
  );
};

export const IefeOutroCard: React.FC<{
  takeaway: string;
  topicTag?: string;
}> = ({ takeaway, topicTag = "IT248 // TU BIM 8TH SEM" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 70px 260px 70px",
        opacity: pop,
        transform: `scale(${0.92 + 0.08 * pop})`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
        <svg viewBox="-15 -15 130 130" width={140} height={140} role="img" aria-label="IEFE Owl Mark">
          <rect x="-15" y="-15" width="130" height="130" rx="22" fill={IEFE.slate} stroke={IEFE.amber} strokeWidth="3" />
          <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={IEFE.amber} />
          <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={IEFE.chalk} />
          <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={IEFE.chalk} />
          <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={IEFE.chalk} />
          <polygon points="32,34.5 37,38.5 32,39.2" fill={IEFE.amber} />
          <polygon points="50,34.5 45,38.5 50,39.2" fill={IEFE.amber} />
          <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={IEFE.amber} />
        </svg>
        <div
          style={{
            fontFamily: jakarta,
            fontSize: 52,
            fontWeight: 800,
            color: IEFE.amber,
            letterSpacing: "0.06em",
            lineHeight: 1.15,
          }}
        >
          I EXPLAINED
          <br />
          FOR YOUR EASE
        </div>
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 14,
            padding: "14px 24px",
            fontFamily: jakarta,
            fontSize: 22,
            fontWeight: 700,
            color: IEFE.chalk,
          }}
        >
          {takeaway}
        </div>
        <div style={{ fontFamily: mono, fontSize: 18, color: IEFE.grey, letterSpacing: "0.12em" }}>
          {topicTag}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BRAND_LOGO_MAP: Record<string, string> = {
  esewa: "shared_assets/logos/esewa.png",
  "e-sewa": "shared_assets/logos/esewa.png",
  khalti: "shared_assets/logos/khalti.png",
  fonepay: "shared_assets/logos/fonepay.png",
  pathao: "shared_assets/logos/pathao.png",
  daraz: "shared_assets/logos/daraz.png",
  foodmandu: "shared_assets/logos/foodmandu.png",
  worldlink: "shared_assets/logos/worldlink.png",
  ncell: "shared_assets/logos/ncell.png",
  nrb: "shared_assets/logos/nrb.png",
  github: "shared_assets/logos/github.svg",
  slack: "shared_assets/logos/slack.png",
  vercel: "shared_assets/logos/vercel.png",
  google: "shared_assets/logos/google.svg",
  netflix: "shared_assets/logos/netflix.svg",
  apple: "shared_assets/logos/apple.svg",
  tesla: "shared_assets/logos/tesla.svg",
  airbnb: "shared_assets/logos/airbnb.svg",
  uber: "shared_assets/logos/uber.svg",
  figma: "shared_assets/logos/figma.svg",
  aws: "shared_assets/logos/aws.png",
  azure: "shared_assets/logos/azure.png",
};

const resolveLogo = (label: string, explicit?: string): string | undefined => {
  if (explicit) return explicit;
  const low = label.toLowerCase();
  for (const key of Object.keys(BRAND_LOGO_MAP)) {
    if (low.includes(key)) return BRAND_LOGO_MAP[key];
  }
  return undefined;
};

// Custom Inline Brand Badges with Real Fetched Logos (G29 & G46)
export const BrandBadge: React.FC<{
  label: string;
  color: string;
  sub?: string;
  logo?: string;
}> = ({ label, color, sub, logo }) => {
  const logoPath = resolveLogo(label, logo);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: `${color}1A`,
        border: `1.5px solid ${color}`,
        borderRadius: 12,
        padding: "7px 14px",
      }}
    >
      {logoPath ? (
        <Img
          src={staticFile(logoPath)}
          style={{ width: 24, height: 24, objectFit: "contain", borderRadius: 4 }}
        />
      ) : (
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: color }} />
      )}
      <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: IEFE.chalk }}>{label}</span>
      {sub ? <span style={{ fontFamily: mono, fontSize: 13, color: IEFE.grey }}>{sub}</span> : null}
    </div>
  );
};
