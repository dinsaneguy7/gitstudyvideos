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
import cues from "../public/reel38/cues_reel38.json";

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

const Scene1Myth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const stampOn = frame >= secToFrame(5.0);
  const stampPop = spring({ frame: Math.max(0, frame - secToFrame(5.0)), fps, config: { damping: 10, stiffness: 180 } });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="MYTH BUSTER" title="Value Proposition ≠ Cool Feature List" color={IEFE.cyan} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.cyan}`,
          borderRadius: 28,
          padding: 32,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", paddingTop: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Img src={staticFile("shared_assets/clipart/laptop.svg")} style={{ width: 140, height: 140 }} />
            <div style={{ fontFamily: mono, fontSize: 18, color: IEFE.grey }}>DARK MODE + AI CHATBOT</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Img src={staticFile("shared_assets/clipart/gear.svg")} style={{ width: 140, height: 140 }} />
            <div style={{ fontFamily: mono, fontSize: 18, color: IEFE.grey }}>20 UNUSED BUTTONS</div>
          </div>
        </div>

        {/* Center Verdict */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2.5px solid ${stampOn ? IEFE.red : IEFE.border}`,
            borderRadius: 24,
            padding: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${stampOn ? 0.95 + 0.05 * stampPop : 1})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 96, height: 96 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>EXAM REALITY</div>
              <div style={{ fontFamily: jakarta, fontSize: 42, fontWeight: 800, color: IEFE.chalk }}>DEAD WRONG!</div>
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_10.gif")}
            style={{ width: 130, height: 130, objectFit: "contain", borderRadius: 16 }}
          />
        </div>

        <div
          style={{
            backgroundColor: `${IEFE.cyan}14`,
            border: `1.5px solid ${IEFE.cyan}55`,
            borderRadius: 18,
            padding: "18px 24px",
            fontFamily: jakarta,
            fontSize: 23,
            fontWeight: 700,
            color: IEFE.chalk,
            textAlign: "center",
          }}
        >
          Value = Concrete relief of a painful customer problem.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2RightBlocks: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 6.862;
  const b1 = frame >= secToFrame(13.938 - base);
  const b2 = frame >= secToFrame(20.9 - base);
  const b3 = frame >= secToFrame(30.663 - base);

  const cards = [
    {
      num: "BLOCK 01",
      title: "Customer Segments",
      desc: "Who you serve: B2C commuters, SME merchants",
      icon: "shared_assets/clipart/globe_showing_asia_australia.svg",
      extraIcon: "shared_assets/clipart/shopping_cart.svg",
      color: IEFE.cyan,
      on: b1,
      brands: [],
    },
    {
      num: "BLOCK 02",
      title: "Value Propositions",
      desc: "2-hr NEA electricity queue → 10-second mobile pay",
      icon: "shared_assets/clipart/stopwatch.svg",
      extraIcon: "",
      color: IEFE.amber,
      on: b2,
      brands: ["e-Sewa"],
    },
    {
      num: "BLOCK 03",
      title: "Channels",
      desc: "Mobile apps, web, Fonepay QR stands & Daraz hubs",
      icon: "shared_assets/clipart/mobile_phone.svg",
      extraIcon: "shared_assets/clipart/package.svg",
      color: IEFE.emerald,
      on: b3,
      brands: ["Fonepay", "Daraz"],
    },
  ];

  return (
    <AbsoluteFill>
      <HeaderBlock tag="BMC RIGHT SIDE (BLOCKS 1–3)" title="Customer Desirability Engine" color={IEFE.cyan} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 312,
          height: 868,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {cards.map((c) => (
          <div
            key={c.num}
            style={{
              flex: 1,
              backgroundColor: IEFE.slate,
              border: `2.5px solid ${c.on ? c.color : IEFE.border}`,
              borderRadius: 24,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              opacity: c.on ? 1 : 0.25,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18, flex: 1 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 20,
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${c.color}66`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Img src={staticFile(c.icon)} style={{ width: 66, height: 66 }} />
              </div>
              <div>
                <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: c.color }}>{c.num}</div>
                <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>{c.title}</div>
                <div style={{ fontFamily: jakarta, fontSize: 20, color: IEFE.grey, marginTop: 4 }}>{c.desc}</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
              {c.extraIcon ? <Img src={staticFile(c.extraIcon)} style={{ width: 54, height: 54 }} /> : null}
              {c.brands.map((b) => (
                <BrandBadge key={b} label={b} color={c.color} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Scene3Pull: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="PULL VS PUSH" title="Sharp Value Pulls Users Naturally" color={IEFE.emerald} />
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
          opacity: pop,
        }}
      >
        {/* Weak VP */}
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
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img src={staticFile("shared_assets/clipart/megaphone.svg")} style={{ width: 92, height: 92 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>WEAK VALUE PROP</div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
                Forced into Expensive Ads
              </div>
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/money_with_wings.svg")} style={{ width: 92, height: 92 }} />
        </div>

        {/* Sharp VP */}
        <div
          style={{
            flex: 1.15,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.emerald}`,
            borderRadius: 24,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img src={staticFile("shared_assets/clipart/rocket.svg")} style={{ width: 100, height: 100 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>SHARP VALUE PROP</div>
              <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
                Word-of-Mouth Organic Pull
              </div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.amber, marginTop: 8 }}>
                LOCK IN: WHO • WHY • HOW = 10/10
              </div>
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_18.gif")}
            style={{ width: 120, height: 120, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel38Comp: React.FC = () => {
  const s2 = secToFrame(6.862);
  const s3 = secToFrame(39.888);
  const s4 = secToFrame(52.875);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="CANVAS ZOOM-IN #38" accent={IEFE.cyan} />
      <Audio src={staticFile("reel38/vo_reel38.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      <Sequence from={secToFrame(5.2)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/WINDDsgn_Wind_Rush_Whoosh_Long_x5_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={secToFrame(13.938)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(20.9)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(30.663)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Myth />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2RightBlocks />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Pull />
      </Sequence>
      <Sequence from={s4} durationInFrames={1710 - s4}>
        <IefeOutroCard takeaway="Segments (Who) + Value Prop (Why) + Channels (How)" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
