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
import cues from "../public/reel47/cues_reel47.json";

export const REEL47_DURATION_FRAMES = 1680; // 56.0s @ 30fps (last_end: 54.400s)

const Scene1NegativeUnitEconomics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 10, stiffness: 210 } });
  const ruleStart = secToFrame(12.012);
  const rulePop = spring({ frame: Math.max(0, frame - ruleStart), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      {/* Bankruptcy Cold Open */}
      <div
        style={{
          backgroundColor: `${IEFE.red}1A`,
          border: `2.5px solid ${IEFE.red}`,
          borderRadius: 24,
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>
            UNIT ECONOMICS AUTOPSY // NEGATIVE MARGIN
          </span>
          <Img src={staticFile("shared_assets/clipart/chart_decreasing.svg")} style={{ width: 64, height: 64 }} />
        </div>

        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ flex: 1, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "16px" }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red }}>CAC (CASHBACK ADS)</div>
            <div style={{ fontFamily: jakarta, fontSize: 38, fontWeight: 800, color: IEFE.chalk }}>NPR 500</div>
          </div>
          <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 700, color: IEFE.grey }}>vs</span>
          <div style={{ flex: 1, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "16px" }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber }}>LTV (NET COMMISSION)</div>
            <div style={{ fontFamily: jakarta, fontSize: 38, fontWeight: 800, color: IEFE.chalk }}>NPR 120</div>
          </div>
        </div>

        <div
          style={{
            alignSelf: "center",
            border: `3px solid ${IEFE.red}`,
            borderRadius: 12,
            padding: "8px 22px",
            fontFamily: mono,
            fontSize: 24,
            fontWeight: 700,
            color: IEFE.red,
            transform: `scale(${slam})`,
            backgroundColor: IEFE.obsidian,
          }}
        >
          -NPR 380 / USER → SCALING = BANKRUPTCY!
        </div>
      </div>

      {/* Golden Rule: LTV >= 3 x CAC */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${frame >= ruleStart ? IEFE.emerald : IEFE.border}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: frame >= ruleStart ? rulePop : 0.25,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
              SURVIVAL RULE // 2-MARK MUST-WRITE
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 40, fontWeight: 800, color: IEFE.emerald, marginTop: 4 }}>
              LTV ≥ 3 × CAC
            </div>
          </div>
          <Img src={staticFile("shared_assets/gifs_extra/react_14.gif")} style={{ width: 80, height: 80, borderRadius: 12 }} />
        </div>

        {/* 3:1 Visual Ratio Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: "25%", height: 42, borderRadius: 10, backgroundColor: IEFE.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
            1× CAC
          </div>
          <div style={{ width: "75%", height: 42, borderRadius: 10, backgroundColor: IEFE.emerald, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 18, fontWeight: 700, color: IEFE.obsidian }}>
            3×+ LTV (HEALTHY UNIT ECONOMICS)
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk }}>
            Earn 3× more over user lifetime than you spend to acquire them.
          </span>
          <Img src={staticFile("shared_assets/clipart/money_bag.svg")} style={{ width: 58, height: 58 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2BreakEvenGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineP = interpolate(frame, [10, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const formulaStart = secToFrame(29.325 - 21.475);
  const formulaPop = spring({ frame: Math.max(0, frame - formulaStart), fps, config: { damping: 14, stiffness: 150 } });
  const exampleStart = secToFrame(36.562 - 21.475);
  const examplePop = spring({ frame: Math.max(0, frame - exampleStart), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 18 }}>
      {/* Center-Stage Animated SVG BEP Graph */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.cyan}`,
          borderRadius: 24,
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
            BREAK-EVEN POINT (BEP) // ZERO PROFIT, ZERO LOSS
          </span>
          <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 48, height: 48 }} />
        </div>

        <svg width={880} height={360} viewBox="0 0 880 360">
          <rect x={0} y={0} width={880} height={360} rx={16} fill={IEFE.obsidian} />
          {/* Axes */}
          <line x1={80} y1={310} x2={830} y2={310} stroke={IEFE.grey} strokeWidth={2.5} />
          <line x1={80} y1={35} x2={80} y2={310} stroke={IEFE.grey} strokeWidth={2.5} />

          {/* Profit Zone & Loss Zone shading */}
          <polygon points="80,220 455,165 80,310" fill={`${IEFE.red}22`} opacity={lineP} />
          <polygon points="455,165 810,55 810,112" fill={`${IEFE.emerald}26`} opacity={lineP} />

          {/* Fixed Cost Horizontal Line */}
          <line x1={80} y1={220} x2={810} y2={220} stroke={IEFE.amber} strokeWidth={3} strokeDasharray="8 6" />
          <text x={95} y={244} fill={IEFE.amber} fontFamily={mono} fontSize={15} fontWeight={700}>
            FIXED COSTS (NPR 300,000)
          </text>

          {/* Total Cost Line */}
          <line
            x1={80}
            y1={220}
            x2={80 + 730 * lineP}
            y2={220 - 108 * lineP}
            stroke={IEFE.red}
            strokeWidth={4.5}
          />

          {/* Total Revenue Line */}
          <line
            x1={80}
            y1={310}
            x2={80 + 730 * lineP}
            y2={310 - 255 * lineP}
            stroke={IEFE.emerald}
            strokeWidth={5}
          />

          {/* BEP Intersection Node at (455, 165) */}
          {lineP > 0.52 && (
            <g>
              <line x1={455} y1={165} x2={455} y2={310} stroke={IEFE.cyan} strokeWidth={2.5} strokeDasharray="6 5" />
              <circle cx={455} cy={165} r={12} fill={IEFE.cyan} stroke={IEFE.chalk} strokeWidth={3} />
              <rect x={345} y={88} width={220} height={54} rx={12} fill={IEFE.slate} stroke={IEFE.cyan} strokeWidth={2.5} />
              <text x={455} y={113} textAnchor="middle" fill={IEFE.cyan} fontFamily={mono} fontSize={16} fontWeight={700}>
                BEP = 200 SHOPS
              </text>
              <text x={455} y={134} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={13}>
                REVENUE = TOTAL COST
              </text>
            </g>
          )}

          <text x={730} y={336} fill={IEFE.grey} fontFamily={mono} fontSize={14}>
            UNITS SOLD →
          </text>
        </svg>
      </div>

      {/* BEP Formula + Worked Example */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 20,
          padding: "16px 22px",
          opacity: frame >= formulaStart ? formulaPop : 0.25,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
          2-MARK FORMULA // MEMORIZE THIS
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
          BEP (Units) = Fixed Costs ÷ (Selling Price − Variable Cost)
        </div>
      </div>

      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.obsidian,
          border: `2px solid ${IEFE.emerald}`,
          borderRadius: 20,
          padding: "16px 22px",
          opacity: frame >= exampleStart ? examplePop : 0.25,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>
            WORKED NEPAL SAAS EXAMPLE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            300,000 ÷ (2,000 − 500) = 200 Active Shops / Month
          </div>
        </div>
        <BrandBadge label="eSewa" color={IEFE.emerald} sub="SaaS Billing" />
      </div>
    </AbsoluteFill>
  );
};

const Scene3ExamLockIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", justifyContent: "center" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `3px solid ${IEFE.emerald}`,
          borderRadius: 26,
          padding: "30px",
          opacity: pop,
          transform: `scale(${0.92 + 0.08 * pop})`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: IEFE.emerald }}>
            2-MARK & 10-MARK EXAM LOCK-IN
          </span>
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 72, height: 72 }} />
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderLeft: `6px solid ${IEFE.cyan}`, borderRadius: 14, padding: "20px" }}>
          <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.cyan }}>1. BREAK-EVEN FORMULA</div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
            BEP = Fixed Costs ÷ Contribution Margin
          </div>
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderLeft: `6px solid ${IEFE.emerald}`, borderRadius: 14, padding: "20px" }}>
          <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald }}>2. UNIT ECONOMICS RULE</div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
            LTV ≥ 3 × CAC (Never Scale Negative Margin!)
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Img src={staticFile("shared_assets/clipart/bar_chart.svg")} style={{ width: 68, height: 68 }} />
          <Img src={staticFile("shared_assets/gifs_extra/react_52.gif")} style={{ width: 88, height: 88, borderRadius: 14 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel47Comp: React.FC = () => {
  const s2 = secToFrame(21.475);
  const s3 = secToFrame(45.675);
  const s4 = secToFrame(52.075);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.2" archetypeTag="BEP & UNIT ECONOMICS #47" accent={IEFE.emerald} />

      <Audio src={staticFile("reel47/vo_reel47.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`imp-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_impact.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(9.175)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(12.012)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={secToFrame(36.562)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(45.675)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1NegativeUnitEconomics />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2BreakEvenGraph />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3ExamLockIn />
      </Sequence>
      <Sequence from={s4} durationInFrames={REEL47_DURATION_FRAMES - s4}>
        <IefeOutroCard takeaway="LTV ≥ 3 × CAC + BEP = Fixed Costs ÷ (Price − Var Cost)" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
