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
import { BarChart3, Cloud, Cpu, Globe2, QrCode, Zap } from "lucide-react";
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
import cues from "../public/reel13/cues_reel13.json";

const Scene1ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const arcP = interpolate(frame, [10, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const defStart = secToFrame(8.45);
  const defPop = spring({ frame: Math.max(0, frame - defStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "26px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>COLD OPEN // POKHARA → NYC</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          3 Devs. 0 Physical Servers. Global SaaS.
        </div>

        {/* Fiber Arc SVG */}
        <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "16px", border: `1.5px solid ${IEFE.border}` }}>
          <svg width={840} height={150} viewBox="0 0 840 150">
            <path
              d="M 100 110 Q 420 10 740 110"
              fill="none"
              stroke={IEFE.cyan}
              strokeWidth={4}
              strokeDasharray={760}
              strokeDashoffset={760 * (1 - arcP)}
            />
            <circle cx={100} cy={110} r={14} fill={IEFE.amber} />
            <text x={100} y={142} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={15} fontWeight={700}>POKHARA</text>
            <circle cx={740} cy={110} r={14} fill={IEFE.emerald} opacity={arcP} />
            <text x={740} y={142} textAnchor="middle" fill={IEFE.chalk} fontFamily={mono} fontSize={15} fontWeight={700}>NEW YORK</text>
          </svg>
        </div>

        {frame >= defStart && (
          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, opacity: defPop }}>
            {["Lower Barriers", "Global Reach", "24/7 Auto"].map((p) => (
              <div
                key={p}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `1.5px solid ${IEFE.amber}`,
                  borderRadius: 12,
                  padding: "14px 8px",
                  textAlign: "center",
                  fontFamily: jakarta,
                  fontSize: 20,
                  fontWeight: 800,
                  color: IEFE.chalk,
                }}
              >
                {p}
              </div>
            ))}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2CapexBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const barStart = secToFrame(18.212 - 15.688);
  const capexH = interpolate(frame, [barStart, barStart + 20], [0, 220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opexH = interpolate(frame, [barStart + 8, barStart + 28], [0, 56], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "26px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.cyan}22`, border: `2px solid ${IEFE.cyan}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Cloud size={30} color={IEFE.cyan} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>ROLE 01 // METRIC AUDIT</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Lowers Startup Capital</div>
          </div>
        </div>

        {/* Metric Bar Chart */}
        <div style={{ marginTop: 24, backgroundColor: IEFE.obsidian, borderRadius: 18, padding: "22px", border: `1.5px solid ${IEFE.border}`, display: "flex", justifyContent: "space-around", alignItems: "flex-end", height: 310 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red, fontWeight: 700 }}>LAKHS CAPEX</div>
            <div style={{ width: 130, height: capexH, backgroundColor: IEFE.red, borderRadius: "12px 12px 0 0" }} />
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>Physical Servers</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>PAY-AS-YOU-GO</div>
            <div style={{ width: 130, height: opexH, backgroundColor: IEFE.emerald, borderRadius: "12px 12px 0 0" }} />
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>Cloud OpEx</div>
          </div>
        </div>

        <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <BrandBadge label="AWS" color={IEFE.amber} />
          <BrandBadge label="Azure" color={IEFE.cyan} />
          <BrandBadge label="Vercel" color={IEFE.chalk} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3GlobalReach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const reachStart = secToFrame(28.375 - 25.738);
  const reachPop = spring({ frame: Math.max(0, frame - reachStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "26px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.emerald}22`, border: `2px solid ${IEFE.emerald}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Globe2 size={30} color={IEFE.emerald} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>ROLE 02 // BORDERLESS</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Global Market Access</div>
          </div>
        </div>

        {frame >= reachStart && (
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 16, opacity: reachPop }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <BrandBadge label="Kathmandu" color={IEFE.amber} />
              <BrandBadge label="Pokhara" color={IEFE.cyan} />
              <BrandBadge label="Birtamode" color={IEFE.emerald} />
            </div>
            <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "18px 20px", border: `1.5px solid ${IEFE.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk }}>Ship code to US & EU clients</div>
                <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                  <BrandBadge label="GitHub" color={IEFE.chalk} />
                  <BrandBadge label="Slack" color={IEFE.violet} />
                </div>
              </div>
              <Img src={staticFile("shared_assets/sticker_joy.png")} style={{ width: 88, height: 88, objectFit: "contain" }} />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene4FunnelAndApis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const r4Start = secToFrame(43.388 - 36.888);
  const r4Pop = spring({ frame: Math.max(0, frame - r4Start), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <BarChart3 size={28} color={IEFE.cyan} />
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>Role 3: Live Funnel Analytics</div>
        </div>
        {/* Concentric / Funnel Bars */}
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
          <div style={{ width: "100%", backgroundColor: `${IEFE.cyan}25`, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 10, padding: "10px", textAlign: "center", fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
            100% VISITORS → TRACKED
          </div>
          <div style={{ width: "76%", backgroundColor: `${IEFE.amber}25`, border: `1.5px solid ${IEFE.amber}`, borderRadius: 10, padding: "10px", textAlign: "center", fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
            45% CART → FIX DROP-OFFS
          </div>
        </div>

        {frame >= r4Start && (
          <div style={{ marginTop: 22, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 18, padding: "18px 20px", opacity: r4Pop }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>ROLE 04 // 24/7 CHECKOUT</div>
                <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                  Social Ads + Payment APIs
                </div>
                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <BrandBadge label="eSewa" color={IEFE.emerald} />
                  <BrandBadge label="Khalti" color={IEFE.violet} />
                  <BrandBadge label="Fonepay" color={IEFE.red} />
                </div>
              </div>
              <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 88, height: 88, objectFit: "contain" }} />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel13Comp: React.FC = () => {
  const s2 = secToFrame(15.688);
  const s3 = secToFrame(25.738);
  const s4 = secToFrame(36.888);
  const s5 = secToFrame(54.587);
  const total = 1740;

  const thuds = [0, s2, s3, s4, s5];
  const pings = [secToFrame(8.45), secToFrame(18.212), secToFrame(28.375), secToFrame(39.487)];

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 1.3" archetypeTag="METRIC FUNNEL #13" accent={IEFE.amber} />

      <Audio src={staticFile("reel13/vo_reel13.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      {thuds.map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={40}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      {pings.map((f) => (
        <Sequence key={`ping-${f}`} from={f} durationInFrames={20}>
          <Audio src={staticFile("shared_assets/sfx_radar_ping.wav")} volume={0.35} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(46.9)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_coins.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1ColdOpen />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2CapexBars />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3GlobalReach />
      </Sequence>
      <Sequence from={s4} durationInFrames={s5 - s4}>
        <Scene4FunnelAndApis />
      </Sequence>
      <Sequence from={s5} durationInFrames={total - s5}>
        <IefeOutroCard takeaway="Pair Every ICT Role with AWS, GitHub & Fonepay" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
