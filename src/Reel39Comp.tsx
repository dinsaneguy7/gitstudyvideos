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
import cues from "../public/reel39/cues_reel39.json";

const SceneHeader: React.FC<{ tag: string; title: string; color: string }> = ({ tag, title, color }) => (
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

const Scene1GhostApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <SceneHeader tag="EXAM-WEEK HORROR" title="Zero Updates = Instant Uninstall" color={IEFE.red} />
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
          alignItems: "center",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        {/* Phone Notification Mockup */}
        <div
          style={{
            width: "100%",
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img src={staticFile("shared_assets/clipart/warning.svg")} style={{ width: 92, height: 92 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.amber, fontWeight: 700 }}>ORDER #404</div>
              <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>
                No Rider Updates...
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 20, color: IEFE.grey, marginTop: 4 }}>
                Support chat offline during exam week!
              </div>
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 84, height: 84 }} />
        </div>

        {/* Reaction Centerpiece */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            width: "100%",
            backgroundColor: `${IEFE.red}18`,
            border: `2px solid ${IEFE.red}`,
            borderRadius: 24,
            padding: 28,
          }}
        >
          <Img
            src={staticFile("shared_assets/gifs_extra/react_20.gif")}
            style={{ width: 170, height: 170, objectFit: "contain", borderRadius: 18 }}
          />
          <div style={{ maxWidth: 460 }}>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>CHURN ALERT</div>
            <div style={{ fontFamily: jakarta, fontSize: 36, fontWeight: 800, color: IEFE.chalk, lineHeight: 1.2 }}>
              User Deleted Forever!
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: IEFE.grey, marginTop: 8 }}>
              Fix it with BMC Blocks 4 &amp; 5.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Engine: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 7.213;
  const b4On = frame >= secToFrame(11.5 - base);
  const b5On = frame >= secToFrame(24.387 - base);

  return (
    <AbsoluteFill>
      <HeaderAndGrid b4On={b4On} b5On={b5On} />
    </AbsoluteFill>
  );
};

const HeaderAndGrid: React.FC<{ b4On: boolean; b5On: boolean }> = ({ b4On, b5On }) => (
  <>
    <SceneHeader tag="BMC RIGHT SIDE (BLOCKS 4–5)" title="Retention Turns Trust into Cash" color={IEFE.emerald} />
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
        gap: 14,
      }}
    >
      {/* BLOCK 4 */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${b4On ? IEFE.cyan : IEFE.border}`,
          borderRadius: 24,
          padding: 26,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: b4On ? 1 : 0.25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.cyan, fontWeight: 700 }}>BLOCK 04</div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
              Customer Relationships
            </div>
          </div>
          <BrandBadge label="Daraz" color={IEFE.amber} sub="Buyer Protection" />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/handshake.svg")} style={{ width: 64, height: 64 }} />
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk }}>24/7 Chat &amp; UX</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 64, height: 64 }} />
            <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 700, color: IEFE.chalk }}>Cashback Loyalty</span>
          </div>
        </div>
      </div>

      {/* FLOW ARROW */}
      <div style={{ textAlign: "center", fontFamily: mono, fontSize: 22, fontWeight: 700, color: IEFE.emerald }}>
        ▼ MONETIZES TRUST ▼
      </div>

      {/* BLOCK 5 */}
      <div
        style={{
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${b5On ? IEFE.emerald : IEFE.border}`,
          borderRadius: 24,
          padding: 26,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: b5On ? 1 : 0.25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>BLOCK 05</div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
              Revenue Streams
            </div>
          </div>
          <BrandBadge label="Khalti" color={IEFE.emerald} sub="Commissions" />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", marginTop: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/credit_card.svg")} style={{ width: 58, height: 58 }} />
            <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk }}>SaaS</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/coin.svg")} style={{ width: 58, height: 58 }} />
            <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk }}>Commissions</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/money_bag.svg")} style={{ width: 58, height: 58 }} />
            <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 700, color: IEFE.chalk }}>Ads</span>
          </div>
        </div>
      </div>
    </div>
  </>
);

const Scene3Trap: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 33.188;
  const stickyOn = frame >= secToFrame(40.75 - base);
  const leakPulse = interpolate(Math.sin(frame / 5), [-1, 1], [0.7, 1]);

  return (
    <AbsoluteFill>
      <SceneHeader tag="THE GROWTH TRAP" title="Downloads Mean Zero Without Retention" color={IEFE.amber} />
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
        {/* Leaky Bucket Card */}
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
            opacity: leakPulse,
          }}
        >
          <svg viewBox="0 0 180 140" width={170} height={135}>
            <polygon points="30,20 150,20 130,115 50,115" fill="#0A0E17" stroke={IEFE.red} strokeWidth={4} />
            <circle cx="70" cy="128" r="6" fill={IEFE.red} />
            <circle cx="95" cy="134" r="6" fill={IEFE.red} />
            <circle cx="115" cy="126" r="6" fill={IEFE.red} />
            <text x="52" y="72" fill={IEFE.chalk} fontSize="16" fontWeight="bold" fontFamily="sans-serif">
              CHURN!
            </text>
          </svg>
          <div style={{ flex: 1, paddingLeft: 20 }}>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>VANITY METRICS</div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
              High Downloads, Revenue &lt; CAC
            </div>
          </div>
        </div>

        {/* Sticky Loop Card */}
        <div
          style={{
            flex: 1.15,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${stickyOn ? IEFE.emerald : IEFE.border}`,
            borderRadius: 24,
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: stickyOn ? 1 : 0.28,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>WINNING FORMULA</div>
            <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk }}>
              Sticky Relationships + Repeat Revenue
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
              <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 64, height: 64 }} />
              <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 64, height: 64 }} />
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_52.gif")}
            style={{ width: 135, height: 135, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel39Comp: React.FC = () => {
  const s2 = secToFrame(7.213);
  const s3 = secToFrame(33.188);
  const s4 = secToFrame(51.5);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="RETENTION ENGINE #39" accent={IEFE.emerald} />
      <Audio src={staticFile("reel39/vo_reel39.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      <Sequence from={secToFrame(3.5)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Confused_Dizzy.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(11.5)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(24.387)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(40.75)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.5} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1GhostApp />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Engine />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Trap />
      </Sequence>
      <Sequence from={s4} durationInFrames={1665 - s4}>
        <IefeOutroCard takeaway="Sticky Relationships → Repeat Revenue Streams" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
