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
import cues from "../public/reel44/cues_reel44.json";

export const REEL44_DURATION_FRAMES = 1800; // 60.0s @ 30fps (last_end: 58.362s)

const Scene1FreemiumHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 13, stiffness: 160 } });
  const upgradeFrame = secToFrame(3.8);
  const upgradePop = spring({ frame: Math.max(0, frame - upgradeFrame), fps, config: { damping: 12, stiffness: 180 } });
  const funnelFrame = secToFrame(8.1);
  const funnelP = interpolate(frame, [funnelFrame, funnelFrame + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 1 + Math.sin(frame / 7) * 0.03;

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px" }}>
      {/* Story Hook Header */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${frame >= upgradeFrame ? IEFE.amber : IEFE.cyan}`,
          borderRadius: 22,
          padding: "20px 24px",
          opacity: cardPop,
          transform: `scale(${0.92 + 0.08 * cardPop})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan, letterSpacing: "0.1em" }}>
            MIDNIGHT SLIDE CRUNCH // FREEMIUM HOOK
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 31, fontWeight: 800, color: IEFE.chalk, marginTop: 6, lineHeight: 1.2 }}>
            Free Canva at 11:55 PM → Instant Pro Upgrade!
          </div>
        </div>
        <Img
          src={staticFile("shared_assets/clipart/laptop.svg")}
          style={{ width: 84, height: 84, objectFit: "contain", transform: `scale(${pulse})` }}
        />
      </div>

      {/* Center-Stage Animated Freemium Funnel & Top 3 Engine */}
      <div
        style={{
          marginTop: 24,
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
            CONVERSION FUNNEL // 2%–5% PAID
          </span>
          <Img src={staticFile("shared_assets/gifs_extra/react_18.gif")} style={{ width: 72, height: 72, borderRadius: 12 }} />
        </div>

        <svg width={880} height={470} viewBox="0 0 880 470">
          {/* Funnel Stage 1: Free Users */}
          <polygon
            points="90,30 790,30 700,155 180,155"
            fill={`${IEFE.cyan}24`}
            stroke={IEFE.cyan}
            strokeWidth={3}
          />
          <text x={440} y={85} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={28} fontWeight={800}>
            100,000 FREE USERS (NPR 0)
          </text>
          <text x={440} y={122} textAnchor="middle" fill={IEFE.cyan} fontFamily={mono} fontSize={18} fontWeight={700}>
            VIRAL WORD-OF-MOUTH · ZERO FRICTION
          </text>

          {/* Animated Flow Arrows */}
          <line
            x1={440}
            y1={155}
            x2={440}
            y2={155 + 50 * Math.max(0.2, funnelP)}
            stroke={IEFE.amber}
            strokeWidth={5}
            strokeDasharray="8 6"
          />

          {/* Funnel Stage 2: Pro Upgrade Gate */}
          <g opacity={0.35 + 0.65 * upgradePop} transform={`translate(0, ${(1 - upgradePop) * 16})`}>
            <polygon
              points="210,210 670,210 590,335 290,335"
              fill={`${IEFE.amber}28`}
              stroke={IEFE.amber}
              strokeWidth={3.5}
            />
            <text x={440} y={264} textAnchor="middle" fill={IEFE.amber} fontFamily={jakarta} fontSize={28} fontWeight={800}>
              BRAND KIT & TEAM PAYWALL
            </text>
            <text x={440} y={302} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={18} fontWeight={700}>
              POWER USERS HIT PRO TRIGGER
            </text>
          </g>

          {/* Funnel Stage 3: Recurring Revenue */}
          <g opacity={funnelP}>
            <rect x={280} y={365} width={320} height={85} rx={18} fill={`${IEFE.emerald}26`} stroke={IEFE.emerald} strokeWidth={3.5} />
            <text x={440} y={403} textAnchor="middle" fill={IEFE.emerald} fontFamily={jakarta} fontSize={26} fontWeight={800}>
              2%–5% PAID PRO
            </text>
            <text x={440} y={432} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={17} fontWeight={700}>
              HIGH-MARGIN RECURRING CASH
            </text>
          </g>
        </svg>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: IEFE.obsidian,
            border: `1.5px solid ${IEFE.cyan}66`,
            borderRadius: 16,
            padding: "14px 20px",
          }}
        >
          <span style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 700, color: IEFE.chalk }}>
            Top 3 Digital Models: Subscription · Commission · Freemium
          </span>
          <Img src={staticFile("shared_assets/clipart/rocket.svg")} style={{ width: 52, height: 52 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2SubscriptionAndCommission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subPop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const commStart = secToFrame(24.95 - 14.475);
  const commPop = spring({ frame: Math.max(0, frame - commStart), fps, config: { damping: 14, stiffness: 150 } });

  // Animated MRR wave points
  const wavePoints = Array.from({ length: 14 }, (_, i) => {
    const x = 40 + i * 62;
    const y = 110 - i * 4.8 + Math.sin(frame / 8 + i * 0.7) * 8;
    return `${x},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 22 }}>
      {/* Block 1: Subscription (SaaS) */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.cyan}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: subPop,
          transform: `translateY(${(1 - subPop) * 24}px)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
              MODEL 01 // SUBSCRIPTION (SaaS)
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Predictable Monthly / Annual Cash Flow
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/credit_card.svg")} style={{ width: 74, height: 74 }} />
        </div>

        {/* Animated MRR Pulse SVG */}
        <svg width={880} height={150} viewBox="0 0 880 150">
          <rect x={0} y={0} width={880} height={150} rx={16} fill={IEFE.obsidian} stroke={IEFE.border} strokeWidth={2} />
          <polyline fill="none" stroke={IEFE.cyan} strokeWidth={5} points={wavePoints} />
          <text x={36} y={42} fill={IEFE.emerald} fontFamily={mono} fontSize={18} fontWeight={700}>
            MRR / ARR: STEADY EVEN DURING HOLIDAYS
          </text>
          <text x={36} y={132} fill={IEFE.grey} fontFamily={jakarta} fontSize={20} fontWeight={700}>
            Nepal Example: B2B Clinic & School Management SaaS (NPR 3,000/mo)
          </text>
        </svg>
      </div>

      {/* Block 2: Transaction Commission */}
      <div
        style={{
          flex: 1.05,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${frame >= commStart ? IEFE.amber : IEFE.border}`,
          borderRadius: 24,
          padding: "22px 24px",
          opacity: frame >= commStart ? commPop : 0.25,
          transform: `translateY(${frame >= commStart ? (1 - commPop) * 24 : 20}px)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
              MODEL 02 // TRANSACTION COMMISSION
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              1%–15% Take-Rate Per Completed Order
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/shopping_cart.svg")} style={{ width: 66, height: 66 }} />
            <Img src={staticFile("shared_assets/clipart/coin.svg")} style={{ width: 66, height: 66 }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <BrandBadge label="Pathao" color={IEFE.red} sub="Ride Cut %" />
          <BrandBadge label="Daraz" color={IEFE.amber} sub="Order Cut %" />
          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `1.5px solid ${IEFE.emerald}`,
              borderRadius: 12,
              padding: "8px 14px",
              fontFamily: mono,
              fontSize: 16,
              fontWeight: 700,
              color: IEFE.emerald,
            }}
          >
            NPR 0 UPFRONT BARRIER
          </div>
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
          Platform earns ONLY when a real ride, booking, or trade completes.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3TrapAndExamTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trapStart = secToFrame(45.013 - 36.05);
  const trapPop = spring({ frame: Math.max(0, frame - trapStart), fps, config: { damping: 11, stiffness: 200 } });
  const tableStart = secToFrame(50.487 - 36.05);
  const tablePop = spring({ frame: Math.max(0, frame - tableStart), fps, config: { damping: 14, stiffness: 150 } });

  const gaugePct = interpolate(frame, [0, 45], [0, 0.05], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "175px 52px 510px 52px", gap: 18 }}>
      {/* Freemium 2-5% Gauge */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.emerald}`,
          borderRadius: 22,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>
            MODEL 03 // FREEMIUM SCALE RULE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Free Core → {(gaugePct * 100).toFixed(1)}% Convert to Paid Pro
          </div>
          <div style={{ marginTop: 10, height: 14, borderRadius: 99, backgroundColor: IEFE.obsidian, overflow: "hidden" }}>
            <div style={{ width: `${Math.min(100, gaugePct * 1400)}%`, height: "100%", backgroundColor: IEFE.emerald }} />
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 68, height: 68 }} />
      </div>

      {/* Exam Trap Alert */}
      <div
        style={{
          backgroundColor: `${IEFE.red}1A`,
          border: `2.5px solid ${IEFE.red}`,
          borderRadius: 22,
          padding: "18px 24px",
          opacity: frame >= trapStart ? trapPop : 0.25,
          transform: `scale(${frame >= trapStart ? 0.94 + 0.06 * trapPop : 0.95})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 64, height: 64 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>
            BILLING TRIGGER MISMATCH // TRAP
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Never charge monthly SaaS when users expect pay-per-ride commissions!
          </div>
        </div>
        <Img src={staticFile("shared_assets/gifs_extra/react_25.gif")} style={{ width: 72, height: 72, borderRadius: 12 }} />
      </div>

      {/* 5-Mark Exam Comparison Matrix */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 22,
          padding: "18px 22px",
          opacity: frame >= tableStart ? tablePop : 0.3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
          5-MARK EXAM TABLE // BILLING TRIGGER & CASH PREDICTABILITY
        </div>
        {[
          { m: "Subscription", t: "Monthly / Annual", p: "HIGH (ARR/MRR)", c: IEFE.cyan },
          { m: "Commission", t: "Per Ride / Order", p: "VARIABLE (GMV)", c: IEFE.amber },
          { m: "Freemium", t: "Pro Upgrade (2–5%)", p: "MODERATE", c: IEFE.emerald },
        ].map((row) => (
          <div
            key={row.m}
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1.2fr 1.1fr",
              gap: 10,
              backgroundColor: IEFE.obsidian,
              borderLeft: `5px solid ${row.c}`,
              borderRadius: 12,
              padding: "12px 16px",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>{row.m}</span>
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 600, color: IEFE.grey }}>{row.t}</span>
            <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: row.c, textAlign: "right" }}>
              {row.p}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Reel44Comp: React.FC = () => {
  const s2 = secToFrame(14.475);
  const s3 = secToFrame(36.05);
  const s4 = secToFrame(56.025);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 3.2" archetypeTag="REVENUE ENGINE #44" accent={IEFE.cyan} />

      <Audio src={staticFile("reel44/vo_reel44.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      {/* Cue-synced Foley SFX */}
      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(3.8)} durationInFrames={20}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={secToFrame(24.95)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(45.013)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(50.487)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1FreemiumHook />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2SubscriptionAndCommission />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3TrapAndExamTable />
      </Sequence>
      <Sequence from={s4} durationInFrames={REEL44_DURATION_FRAMES - s4}>
        <IefeOutroCard takeaway="Match Billing Trigger to Usage: SaaS · Commission · Freemium" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
