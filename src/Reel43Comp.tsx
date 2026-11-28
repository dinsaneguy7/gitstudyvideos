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
import cues from "../public/reel43/cues_reel43.json";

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

const Scene1AntiBloat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="ANTI-BLOAT RULE" title="20 Features ≠ Fit. Kill 1 Worst Pain." color={IEFE.emerald} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 315,
          height: 860,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.emerald}`,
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
            border: `2px solid ${IEFE.red}`,
            borderRadius: 22,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Img src={staticFile("shared_assets/clipart/gear.svg")} style={{ width: 64, height: 64 }} />
            <Img src={staticFile("shared_assets/clipart/warning.svg")} style={{ width: 64, height: 64 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red, fontWeight: 700 }}>FEATURE BLOAT</div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
                20 Random Features
              </div>
            </div>
          </div>
          <span style={{ fontFamily: jakarta, fontSize: 36, fontWeight: 800, color: IEFE.red }}>≠ FIT</span>
        </div>

        <div
          style={{
            backgroundColor: `${IEFE.emerald}1A`,
            border: `2.5px solid ${IEFE.emerald}`,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 96, height: 96 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>LASER FOCUS</div>
              <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>
                Remove the #1 Worst Pain!
              </div>
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_15.gif")}
            style={{ width: 125, height: 125, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2ValueMap: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 6.513;
  const pathaoOn = frame >= secToFrame(17.262 - base);

  return (
    <AbsoluteFill>
      <HeaderBlock tag="VPC LEFT SQUARE" title="Value Map: Pathao + e-Sewa Case" color={IEFE.cyan} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 312,
          height: 868,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.cyan}`,
          borderRadius: 28,
          padding: 28,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <BrandBadge label="Pathao" color={IEFE.red} sub="Value Map" />
          <BrandBadge label="e-Sewa" color={IEFE.emerald} sub="Wallet Rewards" />
        </div>

        {/* 3 Value Map Blocks */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.cyan}`,
              borderRadius: 20,
              padding: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>
                1. PRODUCTS &amp; SERVICES
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: IEFE.chalk }}>
                Mobile Ride-Hailing App
              </div>
            </div>
            <Img src={staticFile("shared_assets/clipart/mobile_phone.svg")} style={{ width: 68, height: 68 }} />
          </div>

          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${pathaoOn ? IEFE.amber : IEFE.border}`,
              borderRadius: 20,
              padding: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: pathaoOn ? 1 : 0.25,
            }}
          >
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>2. PAIN RELIEVERS</div>
              <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk }}>
                2-Wheeler Lane Filtering + Locked Upfront Fare
              </div>
            </div>
            <Img src={staticFile("shared_assets/clipart/locked.svg")} style={{ width: 68, height: 68 }} />
          </div>

          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${pathaoOn ? IEFE.emerald : IEFE.border}`,
              borderRadius: 20,
              padding: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: pathaoOn ? 1 : 0.25,
            }}
          >
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>3. GAIN CREATORS</div>
              <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk }}>
                e-Sewa Cashback + Live GPS Sharing
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Img src={staticFile("shared_assets/clipart/coin.svg")} style={{ width: 62, height: 62 }} />
              <Img
                src={staticFile("shared_assets/clipart/globe_showing_asia_australia.svg")}
                style={{ width: 62, height: 62 }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Fit: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 28.225;
  const stage1 = frame >= secToFrame(31.825 - base);
  const stage2 = frame >= secToFrame(37.212 - base);
  const examOn = frame >= secToFrame(44.25 - base);

  return (
    <AbsoluteFill>
      <HeaderBlock tag="TWO-STAGE FIT RULE" title="Value Map ↔ Customer Profile Fit" color={IEFE.amber} />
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
          gap: 18,
        }}
      >
        {/* Square <-> Circle SVG Lock */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 22,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 16,
              backgroundColor: IEFE.obsidian,
              border: `3px solid ${IEFE.cyan}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: mono,
              fontSize: 16,
              fontWeight: 700,
              color: IEFE.cyan,
              textAlign: "center",
            }}
          >
            VALUE
            <br />
            MAP
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 40, fontWeight: 800, color: IEFE.amber }}>⇄ FIT ⇄</div>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              backgroundColor: IEFE.obsidian,
              border: `3px solid ${IEFE.red}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: mono,
              fontSize: 15,
              fontWeight: 700,
              color: IEFE.red,
              textAlign: "center",
            }}
          >
            CUSTOMER
            <br />
            PROFILE
          </div>
        </div>

        {/* Stage 1: Problem-Solution Fit */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${stage1 ? IEFE.cyan : IEFE.border}`,
            borderRadius: 22,
            padding: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: stage1 ? 1 : 0.25,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Img src={staticFile("shared_assets/clipart/memo.svg")} style={{ width: 68, height: 68 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>
                STAGE 1 // ON PAPER
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk }}>
                Problem-Solution Fit
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 18, color: IEFE.grey }}>
                Pain Relievers match top-ranked Pains
              </div>
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/pushpin.svg")} style={{ width: 54, height: 54 }} />
        </div>

        {/* Stage 2: Product-Market Fit */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${stage2 ? IEFE.emerald : IEFE.border}`,
            borderRadius: 22,
            padding: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: stage2 ? 1 : 0.25,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Img src={staticFile("shared_assets/clipart/money_bag.svg")} style={{ width: 68, height: 68 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>
                STAGE 2 // IN REALITY
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk }}>
                Product-Market Fit
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 18, color: IEFE.grey }}>
                Users pay, stay retained &amp; refer friends!
              </div>
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 60, height: 60 }} />
        </div>

        {/* 5-Mark Exam Footer */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${examOn ? IEFE.amber : IEFE.border}`,
            borderRadius: 18,
            padding: "14px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: examOn ? 1 : 0.25,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 52, height: 52 }} />
            <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              Match All 6 VPC Parts = 5/5 Marks!
            </span>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_72.gif")}
            style={{ width: 68, height: 68, objectFit: "contain", borderRadius: 10 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel43Comp: React.FC = () => {
  const s2 = secToFrame(6.513);
  const s3 = secToFrame(28.225);
  const s4 = secToFrame(49.487);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="FIT-LOCK SIMULATOR #43" accent={IEFE.emerald} />
      <Audio src={staticFile("reel43/vo_reel43.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      <Sequence from={s2} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(17.262)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")}
          volume={0.5}
        />
      </Sequence>
      <Sequence from={secToFrame(37.212)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(44.25)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1AntiBloat />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2ValueMap />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Fit />
      </Sequence>
      <Sequence from={s4} durationInFrames={1605 - s4}>
        <IefeOutroCard takeaway="Value Map ↔ Customer Profile = Problem-Solution & Market Fit" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
