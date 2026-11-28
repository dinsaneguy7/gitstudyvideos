import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2, ShieldAlert, TrendingUp, Users } from "lucide-react";
import { BrandBadge, IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, jakarta, mono, secToFrame } from "./IefeChrome";
import cues from "../public/reel17/cues_reel17.json";

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const subPop = spring({ frame: Math.max(0, frame - secToFrame(7.013)), fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>FORENSIC AUDIT // FINTECH RISK</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Cash Queues Vanished—OTP Scams Stayed
        </div>
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px 20px" }}>
          <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, maxWidth: "72%" }}>
            1 leaked OTP drains a wallet in seconds!
          </div>
          <Img src={staticFile("shared_assets/sticker_shock.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
        </div>
        {frame >= secToFrame(7.013) && (
          <div style={{ marginTop: 16, display: "flex", gap: 10, opacity: subPop }}>
            <BrandBadge label="eSewa" color={IEFE.emerald} />
            <BrandBadge label="Khalti" color={IEFE.violet} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Impacts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const p2 = spring({ frame: Math.max(0, frame - secToFrame(22.15 - 12.338)), fps, config: { damping: 14, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 20, padding: "22px", opacity: p1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Users size={28} color={IEFE.emerald} />
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>IMPACT 01 // FINANCIAL INCLUSION</div>
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
            20M+ Wallets & Cashless Momo Stalls
          </div>
          <div style={{ marginTop: 12 }}><BrandBadge label="Fonepay QR" color={IEFE.red} /></div>
        </div>
        {frame >= secToFrame(22.15 - 12.338) && (
          <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 20, padding: "22px", opacity: p2 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <TrendingUp size={28} color={IEFE.cyan} />
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>IMPACT 02 // SME GROWTH</div>
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
              Two-Tap Checkout Powers Local Scale
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <BrandBadge label="Daraz" color={IEFE.amber} />
              <BrandBadge label="Foodmandu" color={IEFE.red} />
              <BrandBadge label="Pathao" color={IEFE.emerald} />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene3Challenges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const c2 = frame >= secToFrame(37.112 - 30.788);
  const c3 = frame >= secToFrame(41.337 - 30.788);
  const conc = frame >= secToFrame(46.087 - 30.788);
  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "22px", opacity: p1 }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>3 HARD CHALLENGES</div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.red}`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <ShieldAlert size={22} color={IEFE.red} />
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>1. Cybersecurity & OTP Phishing Scams</span>
          </div>
          {c2 && (
            <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.amber}`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <AlertTriangle size={22} color={IEFE.amber} />
              <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>2. Rural Internet & Literacy Gaps</span>
            </div>
          )}
          {c3 && (
            <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>3. NRB Caps & Thin Margins</span>
              <BrandBadge label="NRB" color={IEFE.cyan} />
            </div>
          )}
        </div>
        {conc && (
          <div style={{ marginTop: 16, backgroundColor: `${IEFE.emerald}1A`, border: `2px solid ${IEFE.emerald}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, maxWidth: "75%" }}>
              Needs stronger cyber laws + rural broadband.
            </span>
            <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 72, height: 72, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel17Comp: React.FC = () => {
  const s2 = secToFrame(12.338);
  const s3 = secToFrame(30.788);
  const s4 = secToFrame(53.987);
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 1.4" archetypeTag="IMPACT AUDIT #17" accent={IEFE.red} />
      <Audio src={staticFile("reel17/vo_reel17.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      {[0, s2, s3, s4].map((f) => (
        <Sequence key={`t-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={s2}><Scene1Hook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2Impacts /></Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}><Scene3Challenges /></Sequence>
      <Sequence from={s4} durationInFrames={1740 - s4}><IefeOutroCard takeaway="Inclusion + SMEs vs. Cyber Risk, Rural Gap & NRB Caps" /></Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
