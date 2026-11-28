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
import cues from "../public/reel42/cues_reel42.json";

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

const Scene1Ignored: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="GHOST-TOWN LAUNCH" title="Sleek App. Zero Commuter Interest." color={IEFE.red} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.red}`,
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
            borderRadius: 24,
            padding: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/mobile_phone.svg")} style={{ width: 130, height: 130 }} />
            <span style={{ fontFamily: mono, fontSize: 16, color: IEFE.cyan }}>BUILT IN SECRET</span>
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 48, fontWeight: 800, color: IEFE.red }}>→</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 130, height: 130 }} />
            <span style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>RIDERS IGNORED IT</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: `${IEFE.red}1A`,
            border: `2px solid ${IEFE.red}`,
            borderRadius: 24,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>ROOT CAUSE</div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
              Nobody Checked Daily Routine First!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_28.gif")}
            style={{ width: 130, height: 130, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Circle: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 7.5;
  const jobsOn = frame >= secToFrame(18.837 - base);
  const painsOn = frame >= secToFrame(26.35 - base);
  const gainsOn = frame >= secToFrame(32.688 - base);

  return (
    <AbsoluteFill>
      <HeaderBlock tag="VPC RIGHT CIRCLE" title="Customer Profile: 3 Core Lenses" color={IEFE.amber} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 312,
          height: 868,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Center SVG Circle Diagram */}
        <svg viewBox="0 0 420 420" width={400} height={400}>
          <circle cx="210" cy="210" r="196" fill={IEFE.slate} stroke={IEFE.amber} strokeWidth="4" />
          {/* 3 divider lines */}
          <line x1="210" y1="210" x2="210" y2="14" stroke={IEFE.border} strokeWidth="4" />
          <line x1="210" y1="210" x2="380" y2="308" stroke={IEFE.border} strokeWidth="4" />
          <line x1="210" y1="210" x2="40" y2="308" stroke={IEFE.border} strokeWidth="4" />

          <text x="115" y="135" textAnchor="middle" fill={jobsOn ? IEFE.cyan : IEFE.grey} fontSize="22" fontWeight="bold">
            JOBS
          </text>
          <text x="305" y="135" textAnchor="middle" fill={painsOn ? IEFE.red : IEFE.grey} fontSize="22" fontWeight="bold">
            PAINS
          </text>
          <text x="210" y="335" textAnchor="middle" fill={gainsOn ? IEFE.emerald : IEFE.grey} fontSize="22" fontWeight="bold">
            GAINS
          </text>
          <circle cx="210" cy="210" r="42" fill={IEFE.obsidian} stroke={IEFE.amber} strokeWidth="3" />
          <text x="210" y="216" textAnchor="middle" fill={IEFE.amber} fontSize="14" fontWeight="bold" fontFamily="monospace">
            PROFILE
          </text>
        </svg>

        {/* 3 Stacked Detail Cards */}
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            {
              label: "1. CUSTOMER JOBS",
              text: "Functional, social & emotional tasks (reach office on time)",
              icon: "shared_assets/clipart/briefcase.svg",
              icon2: "shared_assets/clipart/bus.svg",
              color: IEFE.cyan,
              on: jobsOn,
            },
            {
              label: "2. CUSTOMER PAINS",
              text: "Frustrations, surge-pricing taxis & traffic delays",
              icon: "shared_assets/clipart/alarm_clock.svg",
              icon2: "shared_assets/clipart/warning.svg",
              color: IEFE.red,
              on: painsOn,
            },
            {
              label: "3. CUSTOMER GAINS",
              text: "Upfront fare transparency & 15-min speed",
              icon: "shared_assets/clipart/stopwatch.svg",
              icon2: "shared_assets/clipart/check_mark_button.svg",
              color: IEFE.emerald,
              on: gainsOn,
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: IEFE.slate,
                border: `2px solid ${item.on ? item.color : IEFE.border}`,
                borderRadius: 18,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: item.on ? 1 : 0.25,
              }}
            >
              <div>
                <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: item.color }}>{item.label}</div>
                <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk }}>{item.text}</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Img src={staticFile(item.icon)} style={{ width: 50, height: 50 }} />
                <Img src={staticFile(item.icon2)} style={{ width: 50, height: 50 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Observe: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 38.625;
  const winOn = frame >= secToFrame(43.825 - base);

  return (
    <AbsoluteFill>
      <HeaderBlock tag="VPC GOLDEN RULE" title="Observe Reality Before Coding" color={IEFE.emerald} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.red}`,
            borderRadius: 24,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img src={staticFile("shared_assets/clipart/money_with_wings.svg")} style={{ width: 88, height: 88 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red, fontWeight: 700 }}>SKIPPING PROFILE</div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
                Bloated Apps Solving Imaginary Problems
              </div>
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_30.gif")}
            style={{ width: 115, height: 115, objectFit: "contain", borderRadius: 14 }}
          />
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${winOn ? IEFE.emerald : IEFE.border}`,
            borderRadius: 24,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: winOn ? 1 : 0.28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img src={staticFile("shared_assets/clipart/magnifying_glass_tilted_left.svg")} style={{ width: 88, height: 88 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>2M &amp; 5M EXAM WIN</div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
                Observe Jobs, Pains &amp; Gains First!
              </div>
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 92, height: 92 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel42Comp: React.FC = () => {
  const s2 = secToFrame(7.5);
  const s3 = secToFrame(38.625);
  const s4 = secToFrame(49.413);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="CUSTOMER CIRCLE #42" accent={IEFE.red} />
      <Audio src={staticFile("reel42/vo_reel42.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_radar_ping.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(18.837)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(26.35)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(32.688)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Confused_Dizzy.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Ignored />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Circle />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Observe />
      </Sequence>
      <Sequence from={s4} durationInFrames={1605 - s4}>
        <IefeOutroCard takeaway="Customer Profile = Jobs + Pains + Gains" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
