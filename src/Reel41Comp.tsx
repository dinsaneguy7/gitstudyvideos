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
import cues from "../public/reel41/cues_reel41.json";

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

const Scene1Puzzle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="10-MARK WORKED CASE" title="e-Sewa & Daraz 9-Block Master Grid" color={IEFE.amber} />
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
          opacity: pop,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around" }}>
          <BrandBadge label="e-Sewa" color={IEFE.emerald} sub="F1Soft Wallet" />
          <BrandBadge label="Daraz" color={IEFE.amber} sub="Marketplace" />
          <BrandBadge label="Fonepay" color={IEFE.cyan} sub="QR Rails" />
        </div>

        {/* Animated 9-box preview */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 22,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <svg viewBox="0 0 440 240" width={440} height={240}>
            {[
              { x: 8, y: 8, w: 80, h: 150, l: "KP", c: IEFE.violet },
              { x: 94, y: 8, w: 80, h: 72, l: "KA", c: IEFE.violet },
              { x: 94, y: 86, w: 80, h: 72, l: "KR", c: IEFE.violet },
              { x: 180, y: 8, w: 80, h: 150, l: "VP", c: IEFE.amber },
              { x: 266, y: 8, w: 80, h: 72, l: "CR", c: IEFE.cyan },
              { x: 266, y: 86, w: 80, h: 72, l: "CH", c: IEFE.cyan },
              { x: 352, y: 8, w: 80, h: 150, l: "CS", c: IEFE.cyan },
              { x: 8, y: 164, w: 208, h: 68, l: "C$ COST", c: IEFE.red },
              { x: 224, y: 164, w: 208, h: 68, l: "R$ REVENUE", c: IEFE.emerald },
            ].map((b, i) => {
              const on = frame >= i * 8;
              return (
                <g key={b.l}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx={8}
                    fill={on ? `${b.c}2B` : "#131B2E"}
                    stroke={on ? b.c : "#23304C"}
                    strokeWidth={2.5}
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + b.h / 2 + 6}
                    textAnchor="middle"
                    fill={on ? IEFE.chalk : IEFE.grey}
                    fontSize={16}
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {b.l}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Img src={staticFile("shared_assets/clipart/rocket.svg")} style={{ width: 72, height: 72 }} />
            <div style={{ fontFamily: jakarta, fontSize: 26, fontWeight: 800, color: IEFE.chalk }}>
              Every Block Locks Into Cash Flow!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_56.gif")}
            style={{ width: 110, height: 110, objectFit: "contain", borderRadius: 14 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2FullBmc: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 11.512;
  const right1On = frame >= 0;
  const right2On = frame >= secToFrame(21.7 - base);
  const leftOn = frame >= secToFrame(33.525 - base);
  const stampOn = frame >= secToFrame(47.388 - base);

  const cellStyle = (active: boolean, color: string): React.CSSProperties => ({
    backgroundColor: active ? `${color}1A` : IEFE.obsidian,
    border: `2px solid ${active ? color : IEFE.border}`,
    borderRadius: 16,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    opacity: active ? 1 : 0.25,
  });

  return (
    <AbsoluteFill>
      <HeaderBlock tag="OSTERWALDER 9-BOX BLUEPRINT" title="e-Sewa Worked BMC (Draw This!)" color={IEFE.amber} />
      <div
        style={{
          position: "absolute",
          left: 44,
          right: 44,
          top: 310,
          height: 870,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Top 5-column Grid */}
        <div
          style={{
            flex: 3,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1.05fr 1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 10,
          }}
        >
          {/* KP (row-span 2) */}
          <div style={{ ...cellStyle(leftOn, IEFE.violet), gridRow: "1 / span 2" }}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.violet }}>8. PARTNERS</div>
            <Img src={staticFile("shared_assets/clipart/bank.svg")} style={{ width: 46, height: 46, alignSelf: "center" }} />
            <div style={{ fontFamily: jakarta, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
              Banks, NEA &amp; Cash-in Agents
            </div>
          </div>

          {/* KA */}
          <div style={cellStyle(leftOn, IEFE.violet)}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.violet }}>7. ACTIVITIES</div>
            <Img src={staticFile("shared_assets/clipart/gear.svg")} style={{ width: 40, height: 40 }} />
            <div style={{ fontFamily: jakarta, fontSize: 15, fontWeight: 700, color: IEFE.chalk }}>
              Uptime &amp; KYC Fraud Check
            </div>
          </div>

          {/* VP (row-span 2) */}
          <div style={{ ...cellStyle(right1On, IEFE.amber), gridRow: "1 / span 2" }}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.amber }}>2. VALUE PROP</div>
            <Img src={staticFile("shared_assets/clipart/stopwatch.svg")} style={{ width: 52, height: 52, alignSelf: "center" }} />
            <div style={{ fontFamily: jakarta, fontSize: 17, fontWeight: 800, color: IEFE.chalk }}>
              10-Sec Cashless Bill Pay
            </div>
            <BrandBadge label="e-Sewa" color={IEFE.emerald} />
          </div>

          {/* CR */}
          <div style={cellStyle(right2On, IEFE.cyan)}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.cyan }}>4. RELATIONS</div>
            <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 40, height: 40 }} />
            <div style={{ fontFamily: jakarta, fontSize: 15, fontWeight: 700, color: IEFE.chalk }}>
              Self-Serve UX &amp; 24/7 Chat
            </div>
          </div>

          {/* CS (row-span 2) */}
          <div style={{ ...cellStyle(right1On, IEFE.cyan), gridRow: "1 / span 2" }}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.cyan }}>1. SEGMENTS</div>
            <Img
              src={staticFile("shared_assets/clipart/globe_showing_asia_australia.svg")}
              style={{ width: 46, height: 46, alignSelf: "center" }}
            />
            <div style={{ fontFamily: jakarta, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
              Nepali Citizens &amp; SME Merchants
            </div>
          </div>

          {/* KR */}
          <div style={cellStyle(leftOn, IEFE.violet)}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.violet }}>6. RESOURCES</div>
            <Img src={staticFile("shared_assets/clipart/locked.svg")} style={{ width: 40, height: 40 }} />
            <div style={{ fontFamily: jakarta, fontSize: 15, fontWeight: 700, color: IEFE.chalk }}>
              F1Soft Code &amp; NRB License
            </div>
          </div>

          {/* CH */}
          <div style={cellStyle(right2On, IEFE.cyan)}>
            <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: IEFE.cyan }}>3. CHANNELS</div>
            <Img src={staticFile("shared_assets/clipart/mobile_phone.svg")} style={{ width: 40, height: 40 }} />
            <div style={{ fontFamily: jakarta, fontSize: 15, fontWeight: 700, color: IEFE.chalk }}>
              App, Fonepay QR &amp; Agents
            </div>
          </div>
        </div>

        {/* Bottom 2-column Row: Cost & Revenue */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={cellStyle(leftOn, IEFE.red)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.red }}>9. COST STRUCTURE</span>
              <Img src={staticFile("shared_assets/clipart/abacus.svg")} style={{ width: 38, height: 38 }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 700, color: IEFE.chalk }}>
              Fixed Dev Salaries + Variable SMS OTP Fees
            </div>
          </div>

          <div style={cellStyle(right2On, IEFE.emerald)}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.emerald }}>
                5. REVENUE STREAMS
              </span>
              <Img src={staticFile("shared_assets/clipart/coin.svg")} style={{ width: 38, height: 38 }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 700, color: IEFE.chalk }}>
              Merchant Commissions &amp; Utility Service Fees
            </div>
          </div>
        </div>

        {/* 10/10 Exam Stamp */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2px solid ${stampOn ? IEFE.amber : IEFE.border}`,
            borderRadius: 18,
            padding: "12px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: stampOn ? 1 : 0.25,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 48, height: 48 }} />
            <span style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              Draw 9-Box Grid + Plug e-Sewa/Daraz = 10/10!
            </span>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_67.gif")}
            style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 10 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel41Comp: React.FC = () => {
  const s2 = secToFrame(11.512);
  const s3 = secToFrame(53.188);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="9-BOX MASTER GRID #41" accent={IEFE.amber} />
      <Audio src={staticFile("reel41/vo_reel41.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_extra/bgm_extra_04.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={35}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/GAMECas_Pick_Up_Multiple_Cards_At_Once_5_344_Audio_Casino_Cards_Vol_1.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(21.7)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(33.525)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Puzzle />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2FullBmc />
      </Sequence>
      <Sequence from={s3} durationInFrames={1710 - s3}>
        <IefeOutroCard takeaway="9-Box BMC Grid + e-Sewa Case = Full 10 Marks" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
