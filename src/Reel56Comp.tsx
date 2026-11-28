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
import {
  BrandBadge,
  IEFE,
  IefeGridBg,
  IefeOutroCard,
  IefeOwlBug,
  IefeProgressBar,
  IefeSafeCaptions,
  jakarta,
  mono,
  secToFrame,
} from "./IefeChrome";
import cues from "../public/reel56/cues_reel56.json";

const RISKS = [
  {
    id: "MARKET",
    title: "1. Market Risk",
    desc: "Weak demand or competitors undercutting prices",
    color: IEFE.amber,
    icon: "shared_assets/clipart/chart_decreasing.svg",
    sec: 12.0,
  },
  {
    id: "TECH",
    title: "2. Technical Risk",
    desc: "Cloud/DB outages, cyber breaches & Dashain crashes",
    color: IEFE.cyan,
    icon: "shared_assets/clipart/locked.svg",
    sec: 16.525,
  },
  {
    id: "FINANCIAL",
    title: "3. Financial Risk",
    desc: "Negative unit economics, 60-day receivables & burn",
    color: IEFE.violet,
    icon: "shared_assets/clipart/money_with_wings.svg",
    sec: 23.325,
  },
  {
    id: "LEGAL",
    title: "4. Legal & Ops Risk",
    desc: "Unlicensed fintech (NRB) or ETA 2063 non-compliance",
    color: IEFE.red,
    icon: "shared_assets/clipart/balance_scale.svg",
    sec: 29.613,
    brand: "NRB",
  },
];

const Scene1IcebergHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const shipX = interpolate(frame, [0, secToFrame(11)], [60, 290], { extrapolateRight: "clamp" });
  const bob = Math.sin(frame / 10) * 6;

  return (
    <AbsoluteFill style={{ padding: "190px 52px 480px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 26, padding: "24px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: pop }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>
            PROACTIVE RISK RADAR // 4 HIDDEN ICEBERGS
          </span>
          <Img src={staticFile("shared_assets/clipart/magnifying_glass_tilted_left.svg")} style={{ width: 46, height: 46, objectFit: "contain" }} />
        </div>

        <svg viewBox="0 0 880 420" style={{ width: "100%", height: 420 }}>
          <rect x="0" y="0" width="880" height="420" rx="18" fill={IEFE.obsidian} />
          <rect x="0" y="165" width="880" height="255" fill="#0D253F" opacity="0.9" />
          <line x1="0" y1="165" x2="880" y2="165" stroke={IEFE.cyan} strokeWidth="4" />

          {/* Startup Ship */}
          <g transform={`translate(${shipX}, ${105 + bob})`}>
            <polygon points="0,48 160,48 140,68 20,68" fill={IEFE.amber} />
            <rect x="45" y="16" width="60" height="32" rx="6" fill={IEFE.chalk} />
            <text x="75" y="38" textAnchor="middle" fill={IEFE.obsidian} fontFamily="monospace" fontSize="14" fontWeight="700">STARTUP</text>
          </g>

          {/* 4 Underwater Icebergs */}
          {[
            { x: 130, label: "MARKET", c: IEFE.amber },
            { x: 340, label: "TECH", c: IEFE.cyan },
            { x: 550, label: "FINANCE", c: IEFE.violet },
            { x: 750, label: "LEGAL", c: IEFE.red },
          ].map((b) => (
            <g key={b.label}>
              <polygon points={`${b.x},145 ${b.x + 55},370 ${b.x - 55},370`} fill={b.c} opacity="0.28" stroke={b.c} strokeWidth="2.5" />
              <text x={b.x} y="305" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="18" fontWeight="700">{b.label}</text>
            </g>
          ))}
        </svg>

        <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "14px 20px", fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, textAlign: "center" }}>
          Spot all 4 threat buckets BEFORE they sink the venture!
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2FourBuckets: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 12.0;
  const shutdownOn = frame >= secToFrame(40.075 - base);
  const classifyOn = frame >= secToFrame(46.788 - base);

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", justifyContent: "space-between" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
          {RISKS.map((r) => {
            const on = frame >= secToFrame(r.sec - base);
            return (
              <div
                key={r.id}
                style={{
                  backgroundColor: IEFE.slate,
                  border: `2.5px solid ${on ? r.color : IEFE.border}`,
                  borderRadius: 20,
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: on ? 1 : 0.28,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: r.color }}>{r.id}</span>
                  <Img src={staticFile(r.icon)} style={{ width: 46, height: 46, objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk }}>{r.title}</div>
                  <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 6, lineHeight: 1.3 }}>{r.desc}</div>
                </div>
                {r.brand && on ? <BrandBadge label={r.brand} color={r.color} sub="Compliance" /> : <div style={{ height: 24 }} />}
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: classifyOn ? IEFE.obsidian : shutdownOn ? `${IEFE.red}22` : IEFE.slate,
            border: `2px solid ${classifyOn ? IEFE.emerald : shutdownOn ? IEFE.red : IEFE.border}`,
            borderRadius: 20,
            padding: "16px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: shutdownOn ? 1 : 0.35,
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: classifyOn ? IEFE.emerald : IEFE.red }}>
              {classifyOn ? "NEXT STEP: RISK MATRIX" : "POST-LAUNCH BLINDSPOT"}
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              {classifyOn ? "Classify all 4 buckets before L × I scoring!" : "Ignoring NRB / ETA 2063 = Regulatory Shutdown!"}
            </div>
          </div>
          <Img
            src={staticFile(classifyOn ? "shared_assets/gifs_extra/react_54.gif" : "shared_assets/gifs_extra/react_20.gif")}
            style={{ width: 80, height: 80, borderRadius: 12, objectFit: "cover" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel56Comp: React.FC = () => {
  const s2 = secToFrame(12.0);
  const s3 = secToFrame(52.438);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 3.4" archetypeTag="ICEBERG RADAR #56" accent={IEFE.red} />
      <Audio src={staticFile("reel56/vo_reel56.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_extra/bgm_extra_02.mp3")} volume={0.075} loop />

      <Sequence from={0} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/WATRMisc_Water_Liquid_Impact_Bubble_Sci_Fi_Hit_04_344_Audio_Elemental_Palette_Designed_Vol_1.wav")} volume={0.4} />
      </Sequence>
      {[12.0, 16.525, 23.325, 29.613].map((sec) => (
        <Sequence key={`r-${sec}`} from={secToFrame(sec)} durationInFrames={30}>
          <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.35} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(40.075)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}><Scene1IcebergHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2FourBuckets /></Sequence>
      <Sequence from={s3} durationInFrames={1695 - s3}>
        <IefeOutroCard takeaway="4 Risk Buckets: Market · Tech · Financial · Legal/Ops" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
