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
import cues from "../public/reel46/cues_reel46.json";

export const REEL46_DURATION_FRAMES = 1650; // 55.0s @ 30fps (last_end: 53.388s)

const Scene1TwoCostBuckets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fixedStart = secToFrame(7.825);
  const varStart = secToFrame(16.288);
  const fixedPop = spring({ frame: Math.max(0, frame - fixedStart), fps, config: { damping: 14, stiffness: 150 } });
  const varPop = spring({ frame: Math.max(0, frame - varStart), fps, config: { damping: 14, stiffness: 150 } });

  const orderCount = Math.floor(interpolate(frame, [varStart, varStart + 180], [0, 500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const varHeight = interpolate(orderCount, [0, 500], [24, 170]);

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 20 }}>
      {/* Metaphor Header */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 22,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
            DUAL BUCKET COST ANALOGY // 2-MARK CORE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Two Cost Buckets: Constant Leak vs Per-Order Rise
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_38.gif")} style={{ width: 76, height: 76, borderRadius: 12 }} />
      </div>

      {/* Animated SVG Dual-Bucket Simulator */}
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
        }}
      >
        <svg width={880} height={360} viewBox="0 0 880 360">
          {/* Bucket 1: Fixed Costs */}
          <g opacity={0.35 + 0.65 * fixedPop}>
            <rect x={40} y={40} width={360} height={290} rx={20} fill={IEFE.obsidian} stroke={IEFE.red} strokeWidth={3} />
            <text x={220} y={80} textAnchor="middle" fill={IEFE.red} fontFamily={mono} fontSize={20} fontWeight={700}>
              FIXED COSTS (CONSTANT)
            </text>
            {/* Constant liquid level */}
            <rect x={75} y={145} width={290} height={140} rx={12} fill={`${IEFE.red}44`} stroke={IEFE.red} strokeWidth={2} />
            <line x1={75} y1={145} x2={365} y2={145} stroke={IEFE.amber} strokeWidth={3} strokeDasharray="8 6" />
            <text x={220} y={195} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={22} fontWeight={800}>
              Salaries · Rent · Base Cloud
            </text>
            <text x={220} y={232} textAnchor="middle" fill={IEFE.amber} fontFamily={mono} fontSize={18} fontWeight={700}>
              EVEN AT 0 ORDERS = SAME BILL
            </text>
          </g>

          {/* Bucket 2: Variable Costs */}
          <g opacity={0.35 + 0.65 * varPop}>
            <rect x={480} y={40} width={360} height={290} rx={20} fill={IEFE.obsidian} stroke={IEFE.cyan} strokeWidth={3} />
            <text x={660} y={80} textAnchor="middle" fill={IEFE.cyan} fontFamily={mono} fontSize={20} fontWeight={700}>
              VARIABLE ({orderCount} ORDERS)
            </text>
            {/* Rising liquid level */}
            <rect
              x={515}
              y={285 - varHeight}
              width={290}
              height={varHeight}
              rx={12}
              fill={`${IEFE.cyan}44`}
              stroke={IEFE.cyan}
              strokeWidth={2}
            />
            <text x={660} y={240} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={21} fontWeight={800}>
              OTP SMS · Gateway · Riders
            </text>
          </g>
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
          <BrandBadge label="Khalti" color={IEFE.cyan} sub="Gateway Fee / Order" />
          <Img src={staticFile("shared_assets/clipart/stopwatch.svg")} style={{ width: 58, height: 58 }} />
          <Img src={staticFile("shared_assets/clipart/money_with_wings.svg")} style={{ width: 58, height: 58 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2CostVsValueDriven: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const tilt = Math.sin(frame / 18) * 4;

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 20 }}>
      {/* Header with Balance Scale */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 22,
          padding: "18px 24px",
          opacity: pop,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
            5-MARK CONTRAST // TWO COST PHILOSOPHIES
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Cost-Driven Automation vs Value-Driven UX
          </div>
        </div>
        <Img
          src={staticFile("shared_assets/clipart/balance_scale.svg")}
          style={{ width: 76, height: 76, transform: `rotate(${tilt}deg)` }}
        />
      </div>

      {/* Split Arena Cards */}
      <div style={{ flex: 1, display: "flex", gap: 18 }}>
        {/* Cost-Driven */}
        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.cyan}`,
            borderRadius: 24,
            padding: "22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: IEFE.cyan }}>COST-DRIVEN</span>
            <Img src={staticFile("shared_assets/clipart/gear.svg")} style={{ width: 54, height: 54 }} />
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: IEFE.chalk }}>
            Minimize Every Cost via Self-Service
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "14px", fontFamily: jakarta, fontSize: 20, color: IEFE.grey }}>
            • Low mass-market pricing
            <br />• Heavy automation
            <br />• Ex: Bulk SMS APIs
          </div>
          <Img src={staticFile("shared_assets/clipart/abacus.svg")} style={{ width: 56, height: 56, alignSelf: "flex-end" }} />
        </div>

        {/* Value-Driven */}
        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.emerald}`,
            borderRadius: 24,
            padding: "22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: IEFE.emerald }}>VALUE-DRIVEN</span>
            <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 54, height: 54 }} />
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: IEFE.chalk }}>
            Premium UX & Dedicated Support
          </div>
          <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "14px", fontFamily: jakarta, fontSize: 20, color: IEFE.grey }}>
            • High enterprise margins
            <br />• Custom SLA & onboarding
            <br />• Ex: Enterprise Fintech SaaS
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <BrandBadge label="AWS" color={IEFE.amber} />
            <BrandBadge label="Figma" color={IEFE.emerald} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3BurnTrapAndTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trapPop = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const tipStart = secToFrame(45.525 - 40.2);
  const tipPop = spring({ frame: Math.max(0, frame - tipStart), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      <div
        style={{
          flex: 1,
          backgroundColor: `${IEFE.red}1A`,
          border: `2.5px solid ${IEFE.red}`,
          borderRadius: 24,
          padding: "24px",
          opacity: trapPop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>
          CASH BURN WARNING // VARIABLE COST BLIND SPOT
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, lineHeight: 1.25 }}>
          Ignoring 2% Gateway Fees + Cashbacks Makes Growth Burn Cash Faster!
        </div>
        <svg width={880} height={160} viewBox="0 0 880 160">
          <rect x={0} y={0} width={880} height={160} rx={16} fill={IEFE.obsidian} />
          <path d="M 40 35 Q 420 55 820 140" fill="none" stroke={IEFE.red} strokeWidth={5} />
          <text x={50} y={135} fill={IEFE.red} fontFamily={mono} fontSize={18} fontWeight={700}>
            UNTRACKED VARIABLE COSTS → ACCELERATING CASH BURN
          </text>
        </svg>
      </div>

      <div
        style={{
          flex: 0.9,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.amber}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: frame >= tipStart ? tipPop : 0.3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <Img src={staticFile("shared_assets/clipart/clipboard.svg")} style={{ width: 80, height: 80 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
            TU EXAM CHECKLIST // 2M & 5M GUARANTEED
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 27, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
            1. Fixed vs Variable Table
            <br />
            2. Cost-Driven vs Value-Driven Table
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_44.gif")} style={{ width: 84, height: 84, borderRadius: 12 }} />
      </div>
    </AbsoluteFill>
  );
};

export const Reel46Comp: React.FC = () => {
  const s2 = secToFrame(24.55);
  const s3 = secToFrame(40.2);
  const s4 = secToFrame(51.013);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 3.2" archetypeTag="DUAL BUCKET LEDGER #46" accent={IEFE.amber} />

      <Audio src={staticFile("reel46/vo_reel46.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(7.825)} durationInFrames={25}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")}
          volume={0.42}
        />
      </Sequence>
      <Sequence from={secToFrame(16.288)} durationInFrames={30}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/WATRMisc_Water_Liquid_Impact_Bubble_Sci_Fi_Hit_04_344_Audio_Elemental_Palette_Designed_Vol_1.wav")}
          volume={0.4}
        />
      </Sequence>
      <Sequence from={secToFrame(40.2)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1TwoCostBuckets />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2CostVsValueDriven />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3BurnTrapAndTable />
      </Sequence>
      <Sequence from={s4} durationInFrames={REEL46_DURATION_FRAMES - s4}>
        <IefeOutroCard takeaway="Fixed vs Variable + Cost-Driven vs Value-Driven" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
