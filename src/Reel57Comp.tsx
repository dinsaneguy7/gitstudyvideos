import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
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
import cues from "../public/reel57/cues_reel57.json";

const FOUR_TS = [
  {
    key: "AVOID",
    title: "1. AVOID",
    action: "Eliminate ultra-risky scope",
    ex: "Skip unlicensed lending & raw card CVVs",
    color: IEFE.red,
    icon: "shared_assets/clipart/credit_card.svg",
    sec: 16.887,
  },
  {
    key: "REDUCE",
    title: "2. REDUCE (MITIGATE)",
    action: "Cut likelihood & impact",
    ex: "MFA, AES-256, CI/CD & off-site backups",
    color: IEFE.cyan,
    icon: "shared_assets/clipart/shield.svg",
    sec: 23.562,
  },
  {
    key: "TRANSFER",
    title: "3. TRANSFER",
    action: "Shift liability via contracts",
    ex: "Cyber/rider insurance & AWS uptime SLA",
    color: IEFE.violet,
    icon: "shared_assets/clipart/handshake.svg",
    sec: 34.413,
    brand: "AWS",
  },
  {
    key: "ACCEPT",
    title: "4. ACCEPT",
    action: "Absorb minor low-cost risks",
    ex: "Fix minor UI glitches in weekly sprints",
    color: IEFE.emerald,
    icon: "shared_assets/clipart/memo.svg",
    sec: 43.5,
  },
];

const Scene1NearMissHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 145 } });
  const stopped = frame >= secToFrame(4.2);

  return (
    <AbsoluteFill style={{ padding: "190px 52px 480px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `3px solid ${stopped ? IEFE.amber : IEFE.red}`, borderRadius: 26, padding: "26px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: pop }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
            REAL-CASE NEAR MISS // REGULATORY SAVE
          </span>
          <BrandBadge label="Pathao" color={IEFE.red} sub="Case Pattern" />
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, lineHeight: 1.25 }}>
          Unlicensed Inter-District Buses{" "}
          <span style={{ color: stopped ? IEFE.emerald : IEFE.red }}>
            {stopped ? "Stopped by Pre-Launch Legal Review!" : "Heading Straight for Shutdown..."}
          </span>
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 20, padding: "24px", border: `2px solid ${IEFE.border}`, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
          <Img src={staticFile("shared_assets/clipart/bus.svg")} style={{ width: 110, height: 110, objectFit: "contain" }} />
          <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: stopped ? IEFE.emerald : IEFE.red }}>
            {stopped ? "AVOIDED ✓" : "NO PERMIT ⚠"}
          </div>
          <Img
            src={staticFile(stopped ? "shared_assets/gifs_extra/react_16.gif" : "shared_assets/clipart/warning.svg")}
            style={{ width: 100, height: 100, borderRadius: 14, objectFit: "cover" }}
          />
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.amber, textAlign: "center" }}>
          4 Standard Risk Responses: Avoid · Reduce · Transfer · Accept
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2FourTsBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 8.338;
  const examBanner = frame >= secToFrame(49.188 - base);

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", justifyContent: "space-between" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
          {FOUR_TS.map((item) => {
            const on = frame >= secToFrame(item.sec - base);
            return (
              <div
                key={item.key}
                style={{
                  backgroundColor: IEFE.slate,
                  border: `2.5px solid ${on ? item.color : IEFE.border}`,
                  borderRadius: 20,
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: on ? 1 : 0.28,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: item.color }}>{item.title}</span>
                  <Img src={staticFile(item.icon)} style={{ width: 46, height: 46, objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>{item.action}</div>
                  <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 6, lineHeight: 1.3 }}>{item.ex}</div>
                </div>
                {item.brand && on ? <BrandBadge label={item.brand} color={item.color} sub="Uptime SLA" /> : <div style={{ height: 24 }} />}
              </div>
            );
          })}
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${examBanner ? IEFE.amber : IEFE.border}`, borderRadius: 20, padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: examBanner ? 1 : 0.35 }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.amber }}>2M &amp; 5M EXAM LOCK-IN</div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>
              Pair each of the 4 Ts with a crisp Nepali IT example!
            </div>
          </div>
          <Img src={staticFile("shared_assets/gifs_extra/react_44.gif")} style={{ width: 78, height: 78, borderRadius: 12, objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel57Comp: React.FC = () => {
  const s2 = secToFrame(8.338);
  const s3 = secToFrame(55.75);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 3.4" archetypeTag="4T SHIELD MATRIX #57" accent={IEFE.amber} />
      <Audio src={staticFile("reel57/vo_reel57.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.075} loop />

      <Sequence from={secToFrame(4.2)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/WINDDsgn_Wind_Rush_Whoosh_Long_x5_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav")} volume={0.35} />
      </Sequence>
      {[16.887, 23.562, 34.413, 43.5].map((sec) => (
        <Sequence key={`t-${sec}`} from={secToFrame(sec)} durationInFrames={25}>
          <Audio src={staticFile("shared_assets/sfx_extra/UIClick_UI_Button_Analog_Vintage_Double_Click_Neutral_Dry_Press_11_ESM_BG.wav")} volume={0.42} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(49.188)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}><Scene1NearMissHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2FourTsBoard /></Sequence>
      <Sequence from={s3} durationInFrames={1785 - s3}>
        <IefeOutroCard takeaway="4 Ts: Avoid · Reduce · Transfer · Accept + Nepali Examples" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
