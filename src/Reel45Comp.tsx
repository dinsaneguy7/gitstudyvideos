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
import cues from "../public/reel45/cues_reel45.json";

export const REEL45_DURATION_FRAMES = 1575; // 52.5s @ 30fps (last_end: 50.562s)

const Scene1MonetizationFork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const qPop = spring({ frame, fps, config: { damping: 13, stiffness: 160 } });
  const forkStart = secToFrame(5.938);
  const forkP = interpolate(frame, [forkStart, forkStart + 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const nodes = [
    { label: "04. ENTERPRISE\nLICENSING", y: 95, color: IEFE.cyan, sub: "Banks & Gov Core" },
    { label: "05. TARGETED\nB2B ADS", y: 235, color: IEFE.amber, sub: "Promoted Listings" },
    { label: "06. HYBRID\nBLENDED", y: 375, color: IEFE.emerald, sub: "Multi-Stream Shield" },
  ];

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      {/* Dilemma Hook */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.violet}`,
          borderRadius: 22,
          padding: "20px 24px",
          opacity: qPop,
          transform: `scale(${0.92 + 0.08 * qPop})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.violet }}>
            FINTECH DILEMMA // MONETIZATION FORK
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 6, lineHeight: 1.2 }}>
            Sell Bank Software Once, Run B2B Ads, or Blend Streams?
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_54.gif")} style={{ width: 84, height: 84, borderRadius: 14 }} />
      </div>

      {/* Animated SVG 3-Branch Monetization Pipeline */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "22px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <svg width={880} height={470} viewBox="0 0 880 470">
          {/* Source Hub */}
          <rect x={30} y={185} width={210} height={100} rx={20} fill={IEFE.obsidian} stroke={IEFE.violet} strokeWidth={3.5} />
          <text x={135} y={228} textAnchor="middle" fill={IEFE.violet} fontFamily={mono} fontSize={16} fontWeight={700}>
            IT STARTUP
          </text>
          <text x={135} y={256} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={22} fontWeight={800}>
            VALUE ENGINE
          </text>

          {/* 3 Animated Branches */}
          {nodes.map((n, idx) => {
            const p = interpolate(forkP, [idx * 0.2, idx * 0.2 + 0.6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g key={n.label}>
                <path
                  d={`M 240 235 C 340 235, 340 ${n.y}, ${240 + 200 * p} ${n.y}`}
                  fill="none"
                  stroke={n.color}
                  strokeWidth={4}
                />
                <g opacity={0.2 + 0.8 * p}>
                  <rect x={440} y={n.y - 52} width={410} height={104} rx={18} fill={IEFE.obsidian} stroke={n.color} strokeWidth={3} />
                  <text x={468} y={n.y - 12} fill={n.color} fontFamily={mono} fontSize={20} fontWeight={700}>
                    {n.label.replace("\n", " ")}
                  </text>
                  <text x={468} y={n.y + 24} fill={IEFE.chalk} fontFamily={jakarta} fontSize={22} fontWeight={700}>
                    {n.sub}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        <div style={{ width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <Img src={staticFile("shared_assets/clipart/bank.svg")} style={{ width: 64, height: 64 }} />
          <Img src={staticFile("shared_assets/clipart/megaphone.svg")} style={{ width: 64, height: 64 }} />
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 64, height: 64 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2LicensingAndAds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const licPop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const adsStart = secToFrame(21.238 - 14.762);
  const adsPop = spring({ frame: Math.max(0, frame - adsStart), fps, config: { damping: 14, stiffness: 150 } });

  const bar1 = interpolate(frame, [5, 35], [0, 260], { extrapolateRight: "clamp" });
  const bar2 = interpolate(frame, [adsStart, adsStart + 30], [0, 220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      {/* Enterprise Licensing Card */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.cyan}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: licPop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
              STREAM 04 // ENTERPRISE LICENSING
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 31, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Custom Core Software + Annual AMC
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/locked.svg")} style={{ width: 62, height: 62 }} />
            <Img src={staticFile("shared_assets/clipart/file_folder.svg")} style={{ width: 62, height: 62 }} />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width={520} height={64} viewBox="0 0 520 64">
            <rect x={0} y={14} width={520} height={36} rx={10} fill={IEFE.obsidian} />
            <rect x={0} y={14} width={bar1} height={36} rx={10} fill={IEFE.cyan} />
            <rect x={bar1 + 8} y={14} width={Math.min(180, bar1 * 0.65)} height={36} rx={10} fill={IEFE.emerald} />
          </svg>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
            LICENSE + AMC
          </span>
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.grey }}>
          Banks & government offices pay upfront deployment + yearly maintenance fees.
        </div>
      </div>

      {/* Targeted B2B Ads Card */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${frame >= adsStart ? IEFE.amber : IEFE.border}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: frame >= adsStart ? adsPop : 0.25,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
              STREAM 05 // TARGETED B2B ADS
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 31, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Monetize High-Intent Eyeballs
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/megaphone.svg")} style={{ width: 68, height: 68 }} />
        </div>

        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <BrandBadge label="Daraz" color={IEFE.amber} sub="Promoted Listings" />
          <BrandBadge label="Google" color={IEFE.cyan} sub="B2B Search" />
          <svg width={220} height={44} viewBox="0 0 220 44">
            <rect x={0} y={8} width={220} height={28} rx={8} fill={IEFE.obsidian} />
            <rect x={0} y={8} width={bar2} height={28} rx={8} fill={IEFE.amber} />
          </svg>
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Agro-tech supplier ads & sponsored marketplace placements convert intent to cash.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3HybridAndTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hybPop = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const trapStart = secToFrame(40.513 - 28.05);
  const trapPop = spring({ frame: Math.max(0, frame - trapStart), fps, config: { damping: 11, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 20 }}>
      {/* Hybrid Multi-Stream Blender */}
      <div
        style={{
          flex: 1.25,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.emerald}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: hybPop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
          STREAM 06 // HYBRID RESILIENCE BLENDER
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
          Blend Consumer + B2B Streams for 10-Mark Resilience
        </div>

        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `1.5px solid ${IEFE.violet}`,
            borderRadius: 16,
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <BrandBadge label="Khalti" color={IEFE.violet} sub="Consumer Utility" />
          <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, color: IEFE.amber }}>+</span>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
            B2B Merchant APIs
          </div>
        </div>

        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `1.5px solid ${IEFE.emerald}`,
            borderRadius: 16,
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.emerald }}>
            KrishiCloud: 4% Order Cut
          </span>
          <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, color: IEFE.amber }}>+</span>
          <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
            Monthly Analytics SaaS
          </span>
        </div>
      </div>

      {/* One-Time Box Sale Trap */}
      <div
        style={{
          flex: 0.85,
          backgroundColor: `${IEFE.red}1A`,
          border: `2.5px solid ${IEFE.red}`,
          borderRadius: 22,
          padding: "20px 24px",
          opacity: frame >= trapStart ? trapPop : 0.25,
          transform: `scale(${frame >= trapStart ? 0.94 + 0.06 * trapPop : 0.96})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Img src={staticFile("shared_assets/clipart/warning.svg")} style={{ width: 68, height: 68 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>
            ONE-TIME BOX SALE TRAP // 10-MARK TIP
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            One-off sales starve cash flow. Pair primary + add-on recurring streams!
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_30.gif")} style={{ width: 74, height: 74, borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};

export const Reel45Comp: React.FC = () => {
  const s2 = secToFrame(14.762);
  const s3 = secToFrame(28.05);
  const s4 = secToFrame(48.875);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 3.2" archetypeTag="MONETIZATION MATRIX #45" accent={IEFE.violet} />

      <Audio src={staticFile("reel45/vo_reel45.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`whoosh-${f}`} from={f} durationInFrames={30}>
          <Audio src={staticFile("shared_assets/sfx_whoosh.wav")} volume={0.36} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(5.938)} durationInFrames={20}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/UIClick_UI_Button_Analog_Vintage_Double_Click_Neutral_Dry_Press_11_ESM_BG.wav")}
          volume={0.4}
        />
      </Sequence>
      <Sequence from={secToFrame(21.238)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(28.05)} durationInFrames={28}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(40.513)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1MonetizationFork />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2LicensingAndAds />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3HybridAndTrap />
      </Sequence>
      <Sequence from={s4} durationInFrames={REEL45_DURATION_FRAMES - s4}>
        <IefeOutroCard takeaway="Licensing + B2B Ads + Hybrid = Resilient Recurring Cash" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
