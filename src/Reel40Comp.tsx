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
import cues from "../public/reel40/cues_reel40.json";

const HeaderBlock: React.FC<{ tag: string; title: string; color: string }> = ({ tag, title, color }) => (
  <div style={{ position: "absolute", left: 56, right: 56, top: 162, zIndex: 20 }}>
    <span
      style={{
        fontFamily: mono,
        fontSize: 15,
        fontWeight: 700,
        color,
        backgroundColor: `${color}1A`,
        border: `1.5px solid ${color}`,
        borderRadius: 99,
        padding: "5px 14px",
      }}
    >
      {tag}
    </span>
    <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 8, lineHeight: 1.15 }}>
      {title}
    </div>
  </div>
);

const Scene1Xray: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const rot = (frame * 2.5) % 360;

  return (
    <AbsoluteFill>
      <HeaderBlock tag="ENGINE ROOM X-RAY" title="Boring Left Side Decides Survival" color={IEFE.violet} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.violet}`,
          borderRadius: 28,
          padding: 32,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 22,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>HEADLINES</div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
              Flashy Front-End App
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 90, height: 90 }} />
        </div>

        <div style={{ textAlign: "center", fontFamily: mono, fontSize: 20, color: IEFE.violet, fontWeight: 700 }}>
          ▼ X-RAY UNDER THE HOOD ▼
        </div>

        <div
          style={{
            backgroundColor: `${IEFE.violet}1A`,
            border: `2.5px solid ${IEFE.violet}`,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img
              src={staticFile("shared_assets/clipart/gear.svg")}
              style={{ width: 105, height: 105, transform: `rotate(${rot}deg)` }}
            />
            <Img src={staticFile("shared_assets/clipart/factory.svg")} style={{ width: 95, height: 95 }} />
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_37.gif")}
            style={{ width: 140, height: 140, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Quadrant: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 9.525;
  const blocks = [
    {
      num: "06 // KEY RESOURCES",
      title: "Tech & Licenses",
      desc: "Cloud servers, code, engineers & NRB PSP license",
      icon: "shared_assets/clipart/laptop.svg",
      icon2: "shared_assets/clipart/locked.svg",
      color: IEFE.cyan,
      on: true,
      brand: "NRB",
    },
    {
      num: "07 // KEY ACTIVITIES",
      title: "Daily Operations",
      desc: "Coding, KYC fraud checks & merchant onboarding",
      icon: "shared_assets/clipart/check_mark_button.svg",
      icon2: "shared_assets/clipart/magnifying_glass_tilted_left.svg",
      color: IEFE.emerald,
      on: frame >= secToFrame(18.762 - base),
      brand: "",
    },
    {
      num: "08 // KEY PARTNERSHIPS",
      title: "External Allies",
      desc: "Commercial banks, Fonepay rails & insurance",
      icon: "shared_assets/clipart/handshake.svg",
      icon2: "shared_assets/clipart/bank.svg",
      color: IEFE.amber,
      on: frame >= secToFrame(25.825 - base),
      brand: "Fonepay",
    },
    {
      num: "09 // COST STRUCTURE",
      title: "Fixed + Variable",
      desc: "Fixed dev salaries + variable OTP & gateway fees",
      icon: "shared_assets/clipart/abacus.svg",
      icon2: "shared_assets/clipart/money_with_wings.svg",
      color: IEFE.red,
      on: frame >= secToFrame(33.288 - base),
      brand: "",
    },
  ];

  return (
    <AbsoluteFill>
      <HeaderBlock tag="BMC LEFT SIDE (BLOCKS 6–9)" title="The 4-Part Engine Room" color={IEFE.violet} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 312,
          height: 868,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: 18,
        }}
      >
        {blocks.map((b) => (
          <div
            key={b.num}
            style={{
              backgroundColor: IEFE.slate,
              border: `2.5px solid ${b.on ? b.color : IEFE.border}`,
              borderRadius: 24,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: b.on ? 1 : 0.22,
            }}
          >
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: b.color }}>{b.num}</div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                {b.title}
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 19, color: IEFE.grey, marginTop: 8, lineHeight: 1.35 }}>
                {b.desc}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Img src={staticFile(b.icon)} style={{ width: 64, height: 64 }} />
                <Img src={staticFile(b.icon2)} style={{ width: 64, height: 64 }} />
              </div>
              {b.brand ? <BrandBadge label={b.brand} color={b.color} /> : null}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Scene3Balance: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 39.95;
  const ruleOn = frame >= secToFrame(47.25 - base);

  return (
    <AbsoluteFill>
      <HeaderBlock tag="COST DISCIPLINE" title="Left-Side Costs Must Not Exceed Revenue" color={IEFE.amber} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.amber}`,
          borderRadius: 28,
          padding: 32,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <BrandBadge label="Pathao" color={IEFE.red} sub="Kathmandu Rides" />
          <Img src={staticFile("shared_assets/clipart/balance_scale.svg")} style={{ width: 120, height: 120 }} />
          <BrandBadge label="Commissions" color={IEFE.emerald} sub="Right-Side Cash" />
        </div>

        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${IEFE.red}`,
            borderRadius: 22,
            padding: 24,
            fontFamily: jakarta,
            fontSize: 25,
            fontWeight: 700,
            color: IEFE.chalk,
            textAlign: "center",
          }}
        >
          Rider Incentives (Left) &le; Commission Revenue (Right)
        </div>

        <div
          style={{
            backgroundColor: `${IEFE.emerald}1A`,
            border: `2px solid ${ruleOn ? IEFE.emerald : IEFE.border}`,
            borderRadius: 22,
            padding: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: ruleOn ? 1 : 0.25,
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>10-MARK CHECKLIST</div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
              Balance Left Costs vs Right Value!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_44.gif")}
            style={{ width: 120, height: 120, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel40Comp: React.FC = () => {
  const s2 = secToFrame(9.525);
  const s3 = secToFrame(39.95);
  const s4 = secToFrame(53.55);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="ENGINE ROOM X-RAY #40" accent={IEFE.violet} />
      <Audio src={staticFile("reel40/vo_reel40.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      <Sequence from={s2} durationInFrames={35}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")}
          volume={0.5}
        />
      </Sequence>
      <Sequence from={secToFrame(18.762)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(25.825)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(33.288)} durationInFrames={30}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/METLImpt_Metal_Old_File_Impact_Tap_Against_Tire_Iron_Metallic_Hit_01_ESM_HDGM.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Xray />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Quadrant />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Balance />
      </Sequence>
      <Sequence from={s4} durationInFrames={1725 - s4}>
        <IefeOutroCard takeaway="Resources + Activities + Partners + Cost = Left Side" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
