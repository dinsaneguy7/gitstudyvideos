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
import cues from "../public/reel48/cues_reel48.json";

export const REEL48_DURATION_FRAMES = 1710; // 57.0s @ 30fps (last_end: 55.312s)

const Scene1TripleBottomLine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mythPop = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });
  const tblStart = secToFrame(9.875);
  const tblP = interpolate(frame, [tblStart, tblStart + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 20 }}>
      {/* Myth-Buster Header */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${frame > 45 ? IEFE.emerald : IEFE.amber}`,
          borderRadius: 22,
          padding: "18px 24px",
          opacity: mythPop,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>
            SUSTAINABILITY MYTH // JOHN ELKINGTON'S TBL
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Not Charity After Profit — Bake Impact Into Revenue!
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_08.gif")} style={{ width: 78, height: 78, borderRadius: 12 }} />
      </div>

      {/* Animated SVG Triple Bottom Line Venn Triangle */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <svg width={880} height={420} viewBox="0 0 880 420">
          {/* People Circle */}
          <circle cx={340} cy={155} r={118} fill={`${IEFE.cyan}24`} stroke={IEFE.cyan} strokeWidth={3.5} opacity={0.35 + 0.65 * tblP} />
          <text x={295} y={125} textAnchor="middle" fill={IEFE.cyan} fontFamily={mono} fontSize={22} fontWeight={700}>
            PEOPLE
          </text>
          <text x={295} y={154} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={18} fontWeight={700}>
            Social Equity
          </text>

          {/* Planet Circle */}
          <circle cx={540} cy={155} r={118} fill={`${IEFE.emerald}24`} stroke={IEFE.emerald} strokeWidth={3.5} opacity={0.35 + 0.65 * tblP} />
          <text x={585} y={125} textAnchor="middle" fill={IEFE.emerald} fontFamily={mono} fontSize={22} fontWeight={700}>
            PLANET
          </text>
          <text x={585} y={154} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={18} fontWeight={700}>
            Low Carbon
          </text>

          {/* Profit Circle */}
          <circle cx={440} cy={275} r={118} fill={`${IEFE.amber}24`} stroke={IEFE.amber} strokeWidth={3.5} opacity={0.35 + 0.65 * tblP} />
          <text x={440} y={328} textAnchor="middle" fill={IEFE.amber} fontFamily={mono} fontSize={22} fontWeight={700}>
            PROFIT
          </text>
          <text x={440} y={356} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={18} fontWeight={700}>
            Viable LTV &gt; CAC
          </text>

          {/* Center Shared Value */}
          <circle cx={440} cy={195} r={48} fill={IEFE.obsidian} stroke={IEFE.chalk} strokeWidth={3} opacity={tblP} />
          <text x={440} y={191} textAnchor="middle" fill={IEFE.emerald} fontFamily={mono} fontSize={14} fontWeight={700}>
            SHARED
          </text>
          <text x={440} y={211} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={14} fontWeight={700}>
            VALUE
          </text>
        </svg>

        <div style={{ width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center" }}>
          <Img src={staticFile("shared_assets/clipart/handshake.svg")} style={{ width: 60, height: 60 }} />
          <Img src={staticFile("shared_assets/clipart/globe_showing_asia_australia.svg")} style={{ width: 60, height: 60 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2CircularAndSocial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const circPop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const socStart = secToFrame(33.462 - 20.325);
  const socPop = spring({ frame: Math.max(0, frame - socStart), fps, config: { damping: 14, stiffness: 150 } });
  const spin = (frame * 2.2) % 360;

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      {/* Circular Economy & PaaS */}
      <div
        style={{
          flex: 1.15,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.emerald}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: circPop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
              MODEL 01 // CIRCULAR ECONOMY & PaaS
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Reuse, Refurbish & Lease Instead of Waste
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/package.svg")} style={{ width: 66, height: 66 }} />
        </div>

        {/* Circular Loop Diagram */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <svg width={260} height={150} viewBox="0 0 260 150">
            <circle cx={130} cy={75} r={52} fill="none" stroke={IEFE.emerald} strokeWidth={8} strokeDasharray="70 22" transform={`rotate(${spin} 130 75)`} />
            <text x={130} y={81} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={15} fontWeight={700}>
              CIRCULAR
            </text>
          </svg>
          <div style={{ flex: 1, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "16px 20px" }}>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>NEPAL REAL EXAMPLES</div>
            <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Khalisisi & Doko Recyclers digitize scrap + Laptop-as-a-Service (PaaS)
            </div>
          </div>
        </div>
      </div>

      {/* Social Business Cross-Subsidy */}
      <div
        style={{
          flex: 0.95,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${frame >= socStart ? IEFE.cyan : IEFE.border}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: frame >= socStart ? socPop : 0.25,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
              MODEL 02 // SOCIAL BUSINESS & B-CORP
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Karkhana Cross-Subsidy Model
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/factory.svg")} style={{ width: 64, height: 64 }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "14px 18px" }}>
          <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.amber }}>Urban School Fees</span>
          <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, color: IEFE.emerald }}>→</span>
          <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Rural STEM Kits</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3GreenItAndExam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const greenPop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const tipStart = secToFrame(47.65 - 39.25);
  const tipPop = spring({ frame: Math.max(0, frame - tipStart), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 20 }}>
      <div
        style={{
          flex: 1.15,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.emerald}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: greenPop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
              MODEL 03 // GREEN IT & ESG CAPITAL
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Low-Carbon Ops Unlock Green Loans
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/mobile_phone.svg")} style={{ width: 64, height: 64 }} />
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <BrandBadge label="Vercel" color={IEFE.cyan} sub="Serverless Auto-Scale" />
          <BrandBadge label="Fonepay" color={IEFE.emerald} sub="Paperless e-KYC" />
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "14px 18px", fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Serverless Cloud + Paperless Digital Invoices + E-Waste Recycling = ESG Funding
        </div>
      </div>

      <div
        style={{
          flex: 0.85,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.amber}`,
          borderRadius: 24,
          padding: "20px 24px",
          opacity: frame >= tipStart ? tipPop : 0.3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Img src={staticFile("shared_assets/clipart/memo.svg")} style={{ width: 72, height: 72 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
            5-MARK & 10-MARK EXAM FORMULA
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Pair TBL (People, Planet, Profit) + Khalisisi, Karkhana & Green IT!
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_67.gif")} style={{ width: 80, height: 80, borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};

export const Reel48Comp: React.FC = () => {
  const s2 = secToFrame(20.325);
  const s3 = secToFrame(39.25);
  const s4 = secToFrame(52.95);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.2" archetypeTag="TBL & CIRCULAR ENGINE #48" accent={IEFE.emerald} />

      <Audio src={staticFile("reel48/vo_reel48.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_extra/bgm_extra_04.mp3")} volume={0.07} loop />

      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`pop-${f}`} from={f} durationInFrames={25}>
          <Audio src={staticFile("shared_assets/sfx_pop.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(9.875)} durationInFrames={35}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/WINDDsgn_Wind_Rush_Whoosh_Long_x5_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={secToFrame(23.312)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Bubbles_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={secToFrame(39.25)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(47.65)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1TripleBottomLine />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2CircularAndSocial />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3GreenItAndExam />
      </Sequence>
      <Sequence from={s4} durationInFrames={REEL48_DURATION_FRAMES - s4}>
        <IefeOutroCard takeaway="TBL (People, Planet, Profit) + Circular + Social + Green IT" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
