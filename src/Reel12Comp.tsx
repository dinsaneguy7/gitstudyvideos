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
import { Briefcase, Code2, Globe, Layers, QrCode, Server, Users, Zap } from "lucide-react";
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
import cues from "../public/reel12/cues_reel12.json";

const Scene1StudentPov: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const blockStart = secToFrame(5.05);
  const blockPop = spring({ frame: Math.max(0, frame - blockStart), fps, config: { damping: 11, stiffness: 190 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.amber}`,
          borderRadius: 22,
          padding: "26px",
          opacity: pop,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>STUDENT POV // KATHMANDU HOSTEL</div>
        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Great App. Zero Scale. Why?
        </div>

        {/* Custom Hostel Laptop SVG */}
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <svg width={440} height={240} viewBox="0 0 440 240">
            <rect x={60} y={18} width={320} height={180} rx={16} fill={IEFE.obsidian} stroke={IEFE.cyan} strokeWidth={3} />
            <rect x={80} y={38} width={280} height={22} rx={6} fill="#1E293B" />
            <circle cx={96} cy={49} r={5} fill={IEFE.red} />
            <circle cx={114} cy={49} r={5} fill={IEFE.amber} />
            <circle cx={132} cy={49} r={5} fill={IEFE.emerald} />
            <path d="M90 84 H260 M90 108 H310 M90 132 H220" stroke={IEFE.cyan} strokeWidth={5} strokeLinecap="round" />
            <path d="M30 202 H410 L390 226 H50 Z" fill="#1E293B" stroke={IEFE.border} strokeWidth={2} />
          </svg>
        </div>

        {frame >= blockStart && (
          <div
            style={{
              marginTop: 18,
              backgroundColor: "rgba(230, 57, 70, 0.14)",
              border: `2px solid ${IEFE.red}`,
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: blockPop,
              transform: `scale(${0.92 + 0.08 * blockPop})`,
            }}
          >
            <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, maxWidth: "72%" }}>
              Talent alone dies without Domains 4–6!
            </div>
            <Img src={staticFile("shared_assets/sticker_sweat.png")} style={{ width: 86, height: 86, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2SupportsBlueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const railsStart = secToFrame(12.875 - 9.488);
  const railsPop = spring({ frame: Math.max(0, frame - railsStart), fps, config: { damping: 14, stiffness: 135 } });
  const slashStart = secToFrame(20.962 - 9.488);
  const slashPct = interpolate(frame, [slashStart, slashStart + 25], [100, 28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "26px", opacity: headPop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.cyan}22`, border: `2px solid ${IEFE.cyan}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Server size={30} color={IEFE.cyan} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>WAYPOINT 04 // INFRASTRUCTURE</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Supports & Rails</div>
          </div>
        </div>

        {frame >= railsStart && (
          <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 10, opacity: railsPop }}>
            <BrandBadge label="WorldLink Fiber" color={IEFE.cyan} />
            <BrandBadge label="Cloud Servers" color={IEFE.amber} />
            <BrandBadge label="Idea Studio" sub="Incubator" color={IEFE.emerald} />
            <BrandBadge label="King's College" sub="Incubator" color={IEFE.emerald} />
            <BrandBadge label="Fonepay QR" sub="Payment Rail" color={IEFE.red} />
          </div>
        )}

        {frame >= slashStart && (
          <div style={{ marginTop: 24, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.emerald}`, borderRadius: 16, padding: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>
              <span>MVP LAUNCH TIME</span>
              <span>{Math.round(slashPct)}% COST</span>
            </div>
            <div style={{ height: 14, borderRadius: 99, backgroundColor: IEFE.slate, marginTop: 10, overflow: "hidden" }}>
              <div style={{ width: `${slashPct}%`, height: "100%", backgroundColor: IEFE.emerald }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk, marginTop: 10 }}>
              Plug into existing rails instead of rebuilding from zero.
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene3HumanCapital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const poolStart = secToFrame(28.312 - 25.337);
  const poolPop = spring({ frame: Math.max(0, frame - poolStart), fps, config: { damping: 14, stiffness: 140 } });
  const comboStart = secToFrame(36.4 - 25.337);
  const comboPop = spring({ frame: Math.max(0, frame - comboStart), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "26px", opacity: headPop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.amber}22`, border: `2px solid ${IEFE.amber}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Users size={30} color={IEFE.amber} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>WAYPOINT 05 // TALENT</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Human Capital</div>
          </div>
        </div>

        {frame >= poolStart && (
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: poolPop }}>
            <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 16, padding: "18px" }}>
              <Code2 size={28} color={IEFE.cyan} />
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>TU BIM / CSIT</div>
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.grey, marginTop: 4 }}>Devs, UI/UX, Analysts</div>
            </div>
            <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 16, padding: "18px" }}>
              <Briefcase size={28} color={IEFE.amber} />
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>Operators</div>
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.grey, marginTop: 4 }}>Sales, Finance, Mentors</div>
            </div>
          </div>
        )}

        {frame >= comboStart && (
          <div
            style={{
              marginTop: 20,
              backgroundColor: `${IEFE.emerald}1A`,
              border: `2px solid ${IEFE.emerald}`,
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: comboPop,
            }}
          >
            <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, maxWidth: "74%" }}>
              Tech Nerds + Business Operators = Unstoppable Team
            </div>
            <Img src={staticFile("shared_assets/sticker_happy.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene4MarketsAndRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const mktStart = secToFrame(43.95 - 41.325);
  const mktPop = spring({ frame: Math.max(0, frame - mktStart), fps, config: { damping: 14, stiffness: 140 } });
  const ruleStart = secToFrame(51.325 - 41.325);
  const rulePop = spring({ frame: Math.max(0, frame - ruleStart), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "26px", opacity: headPop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.emerald}22`, border: `2px solid ${IEFE.emerald}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Globe size={30} color={IEFE.emerald} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>WAYPOINT 06 // DEMAND</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Local & Global Markets</div>
          </div>
        </div>

        {frame >= mktStart && (
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12, opacity: mktPop }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <BrandBadge label="eSewa" sub="Local Adopters" color={IEFE.emerald} />
              <BrandBadge label="Daraz" sub="Local E-Com" color={IEFE.amber} />
              <BrandBadge label="US / EU B2B" sub="Tech Exports" color={IEFE.cyan} />
            </div>
          </div>
        )}

        {frame >= ruleStart && (
          <div
            style={{
              marginTop: 22,
              backgroundColor: IEFE.obsidian,
              border: `2.5px solid ${IEFE.amber}`,
              borderRadius: 18,
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: rulePop,
            }}
          >
            <div style={{ maxWidth: "74%" }}>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>10-MARK GOLDEN RULE</div>
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                All 6 domains must reinforce each other—code stalls without finance & policy!
              </div>
            </div>
            <Img src={staticFile("shared_assets/sticker_win.png")} style={{ width: 88, height: 88, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel12Comp: React.FC = () => {
  const s2 = secToFrame(9.488);
  const s3 = secToFrame(25.337);
  const s4 = secToFrame(41.325);
  const s5 = secToFrame(59.95);
  const total = 1920;

  const thuds = [0, s2, s3, s4, s5];
  const clicks = [secToFrame(12.875), secToFrame(20.962), secToFrame(28.312), secToFrame(36.4), secToFrame(43.95), secToFrame(51.325)];

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 1.3" archetypeTag="BLUEPRINT LADDER #12" accent={IEFE.cyan} />

      <Audio src={staticFile("reel12/vo_reel12.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      {thuds.map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={40}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      {clicks.map((f) => (
        <Sequence key={`click-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("shared_assets/key_tap.wav")} volume={0.38} />
        </Sequence>
      ))}

      <Sequence from={0} durationInFrames={s2}>
        <Scene1StudentPov />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2SupportsBlueprint />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3HumanCapital />
      </Sequence>
      <Sequence from={s4} durationInFrames={s5 - s4}>
        <Scene4MarketsAndRule />
      </Sequence>
      <Sequence from={s5} durationInFrames={total - s5}>
        <IefeOutroCard takeaway="All 6 Isenberg Domains Must Reinforce Each Other" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
