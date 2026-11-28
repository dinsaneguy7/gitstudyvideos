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
import { Building2, Clock, Landmark, Layers, QrCode, Rocket, Smartphone, Workflow } from "lucide-react";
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
import cues from "../public/reel15/cues_reel15.json";

const Scene1QueueToQr: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const preStart = secToFrame(6.425);
  const prePop = spring({ frame: Math.max(0, frame - preStart), fps, config: { damping: 14, stiffness: 140 } });
  const launchStart = secToFrame(12.475);
  const launchPop = spring({ frame: Math.max(0, frame - launchStart), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>OBJECT METAPHOR // 4-HR QUEUE → 10S QR</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Replacing Cash Bill Queues
        </div>

        <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px", textAlign: "center" }}>
            <Clock size={36} color={IEFE.red} />
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700, marginTop: 8 }}>PRE-2009</div>
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>4-Hr NEA Cash Line</div>
          </div>
          <div style={{ backgroundColor: `${IEFE.emerald}14`, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "16px", textAlign: "center" }}>
            <QrCode size={36} color={IEFE.emerald} />
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700, marginTop: 8 }}>NOW</div>
            <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>10-Second QR Scan</div>
          </div>
        </div>

        {frame >= preStart && frame < launchStart && (
          <div style={{ marginTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "14px 18px", border: `1.5px solid ${IEFE.border}`, opacity: prePop }}>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk }}>
              Water & electricity bills wasted half a day!
            </div>
            <Img src={staticFile("shared_assets/sticker_sweat.png")} style={{ width: 76, height: 76, objectFit: "contain" }} />
          </div>
        )}

        {frame >= launchStart && (
          <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap", opacity: launchPop }}>
            <BrandBadge label="eSewa" sub="F1Soft · 2009" color={IEFE.emerald} />
            <BrandBadge label="Khalti" sub="2017" color={IEFE.violet} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Unit1Integration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const t1Start = secToFrame(23.663 - 18.525);
  const t1Pop = spring({ frame: Math.max(0, frame - t1Start), fps, config: { damping: 14, stiffness: 140 } });
  const t3Start = secToFrame(32.075 - 18.525);
  const t3Pop = spring({ frame: Math.max(0, frame - t3Start), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Layers size={28} color={IEFE.cyan} />
          <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>CASE RULE // CONNECT UNIT 1</div>
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Never Just Tell a Story!
        </div>

        {frame >= t1Start && (
          <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px 18px", opacity: t1Pop }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber, fontWeight: 700 }}>TOPIC 1.1 + 1.2</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Schumpeterian Innovation + Technopreneurship (software = core).
            </div>
          </div>
        )}

        {frame >= t3Start && (
          <div style={{ marginTop: 14, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.emerald}`, borderRadius: 16, padding: "16px 18px", opacity: t3Pop }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>TOPIC 1.3</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Isenberg's NRB Policy Licensing + ICT Payment Rails.
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const FLOW_STEPS = [
  { label: "1. Bank / Cash-In Agent", sub: "Loads Digital Wallet", delaySec: 1.5, color: IEFE.amber, Icon: Building2 },
  { label: "2. User App / QR Scan", sub: "Instant Auth", delaySec: 3.8, color: IEFE.cyan, Icon: QrCode },
  { label: "3. Fonepay / ConnectIPS", sub: "NRB-Regulated Rail", delaySec: 6.2, color: IEFE.violet, Icon: Landmark },
  { label: "4. Utilities & SMEs", sub: "Real-Time Settlement", delaySec: 8.8, color: IEFE.emerald, Icon: Smartphone },
];

const Scene3FourStepFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "22px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Workflow size={28} color={IEFE.emerald} />
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>4-Step Value Flow</div>
          </div>
          {frame >= secToFrame(8.8) && (
            <Img src={staticFile("shared_assets/sticker_chef.png")} style={{ width: 64, height: 64, objectFit: "contain" }} />
          )}
        </div>

        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          {FLOW_STEPS.map((st) => {
            const active = frame >= secToFrame(st.delaySec);
            const Icon = st.Icon;
            return (
              <div
                key={st.label}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${active ? st.color : IEFE.border}`,
                  borderRadius: 14,
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: active ? 1 : 0.35,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon size={24} color={st.color} />
                  <span style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>{st.label}</span>
                </div>
                <span style={{ fontFamily: mono, fontSize: 14, color: st.color, fontWeight: 700 }}>{st.sub}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel15Comp: React.FC = () => {
  const s2 = secToFrame(18.525);
  const s3 = secToFrame(39.438);
  const s4 = secToFrame(52.388);
  const total = 1680;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 1.4" archetypeTag="VALUE PIPELINE #15" accent={IEFE.emerald} />

      <Audio src={staticFile("reel15/vo_reel15.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={40}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(12.475)} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1QueueToQr />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Unit1Integration />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3FourStepFlow />
      </Sequence>
      <Sequence from={s4} durationInFrames={total - s4}>
        <IefeOutroCard takeaway="Connect Topic 1.1-1.3 + Draw the 4-Step Value Flow" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
