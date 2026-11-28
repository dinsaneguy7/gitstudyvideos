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
import cues from "../public/reel53/cues_reel53.json";

const Scene1RookieVsRunway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const showRunway = frame >= secToFrame(11.025);
  const mPct = interpolate(frame - secToFrame(11.025), [0, 90], [0, 78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${showRunway ? IEFE.amber : IEFE.red}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: showRunway ? IEFE.amber : IEFE.red }}>
            {showRunway ? "KRISHICLOUD FUNDING ROADMAP" : "INVESTOR PITCH ROOKIE MISTAKE"}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            {showRunway ? "NPR 8M Seed → 18-Mo Runway → M14 BEP" : "Single Optimistic Spreadsheet = Red Flag"}
          </div>
        </div>
        <Img
          src={staticFile(showRunway ? "shared_assets/clipart/rocket.svg" : "shared_assets/clipart/chart_increasing.svg")}
          style={{ width: 64, height: 64 }}
        />
      </div>

      <div
        style={{
          marginTop: 22,
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {!showRunway ? (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
            <div style={{ position: "relative" }}>
              <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 160, height: 160 }} />
              <Img
                src={staticFile("shared_assets/clipart/cross_mark.svg")}
                style={{ position: "absolute", right: -10, top: -10, width: 68, height: 68 }}
              />
            </div>
            <Img
              src={staticFile("shared_assets/gifs_extra/react_30.gif")}
              style={{
                width: 170,
                height: 170,
                objectFit: "cover",
                borderRadius: 20,
                border: `2.5px solid ${IEFE.red}`,
              }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Runway Gauge */}
            <div
              style={{
                backgroundColor: IEFE.obsidian,
                border: `2px solid ${IEFE.amber}`,
                borderRadius: 18,
                padding: "18px 20px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 15, fontWeight: 700 }}>
                <span style={{ color: IEFE.cyan }}>M0: NPR 8M SEED</span>
                <span style={{ color: IEFE.emerald }}>M14: BEP (200 BATCHES)</span>
                <span style={{ color: IEFE.amber }}>M18: RUNWAY</span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  height: 24,
                  borderRadius: 99,
                  backgroundColor: "rgba(140,150,166,0.2)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${mPct}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${IEFE.cyan}, ${IEFE.emerald}, ${IEFE.amber})`,
                  }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${IEFE.emerald}`,
                  borderRadius: 16,
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Img src={staticFile("shared_assets/clipart/money_bag.svg")} style={{ width: 44, height: 44 }} />
                <div>
                  <div style={{ fontFamily: mono, fontSize: 13, color: IEFE.emerald, fontWeight: 700 }}>FUNDING ASK</div>
                  <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                    NPR 8M Seed Equity
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${IEFE.cyan}`,
                  borderRadius: 16,
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Img src={staticFile("shared_assets/clipart/briefcase.svg")} style={{ width: 44, height: 44 }} />
                <div>
                  <div style={{ fontFamily: mono, fontSize: 13, color: IEFE.cyan, fontWeight: 700 }}>MILESTONE</div>
                  <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                    200 Batches / Mo
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <BrandBadge label="eSewa" color={IEFE.emerald} sub="Escrow" />
              <BrandBadge label="Daraz" color={IEFE.amber} sub="B2B Logistics" />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Sensitivity: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 24.05;
  const lineDraw = interpolate(frame, [0, 50], [0, 1], { extrapolateRight: "clamp" });
  const showTrust = frame >= secToFrame(36.188 - base);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.violet}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.violet }}>
            3-SCENARIO SENSITIVITY STRESS TEST
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Best Case · Base Case · Worst Case
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/handshake.svg")} style={{ width: 64, height: 64 }} />
      </div>

      <div
        style={{
          marginTop: 20,
          flex: 1,
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.border}`,
          borderRadius: 24,
          padding: "22px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* 3-Scenario Fan Chart */}
        <svg width="100%" height="230" viewBox="0 0 860 230">
          <line x1="40" y1="190" x2="820" y2="190" stroke={IEFE.border} strokeWidth="2" />
          <path
            d={`M 60 170 Q 420 120 ${60 + 740 * lineDraw} ${170 - 135 * lineDraw}`}
            fill="none"
            stroke={IEFE.emerald}
            strokeWidth="5"
          />
          <path
            d={`M 60 170 Q 420 140 ${60 + 740 * lineDraw} ${170 - 80 * lineDraw}`}
            fill="none"
            stroke={IEFE.amber}
            strokeWidth="5"
          />
          <path
            d={`M 60 170 Q 420 165 ${60 + 740 * lineDraw} ${170 - 20 * lineDraw}`}
            fill="none"
            stroke={IEFE.red}
            strokeWidth="5"
          />
          <text x="640" y="32" fill={IEFE.emerald} fontSize="18" fontWeight="700" fontFamily={mono}>
            BEST CASE (M10 BEP)
          </text>
          <text x="640" y="88" fill={IEFE.amber} fontSize="18" fontWeight="700" fontFamily={mono}>
            BASE CASE (M14 BEP)
          </text>
          <text x="615" y="145" fill={IEFE.red} fontSize="18" fontWeight="700" fontFamily={mono}>
            WORST CASE (BUFFER!)
          </text>
        </svg>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { t: "BEST", d: "Fast onboarding", c: IEFE.emerald },
            { t: "BASE", d: "Expected burn", c: IEFE.amber },
            { t: "WORST", d: "Slow sales + high cloud", c: IEFE.red },
          ].map((s) => (
            <div
              key={s.t}
              style={{
                backgroundColor: IEFE.obsidian,
                border: `2px solid ${s.c}`,
                borderRadius: 14,
                padding: "12px",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: s.c }}>{s.t}</div>
              <div style={{ fontFamily: jakarta, fontSize: 17, fontWeight: 700, color: IEFE.chalk, marginTop: 4 }}>
                {s.d}
              </div>
            </div>
          ))}
        </div>

        {showTrust && (
          <div
            style={{
              backgroundColor: "rgba(16,185,129,0.14)",
              border: `2.5px solid ${IEFE.emerald}`,
              borderRadius: 18,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 46, height: 46 }} />
              <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                Scenario Buffers + Runway Milestones = Investor Trust!
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 44, height: 44 }} />
              <Img
                src={staticFile("shared_assets/sticker_win.png")}
                style={{ width: 58, height: 58, objectFit: "contain" }}
              />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel53Comp: React.FC = () => {
  const s2 = secToFrame(24.05);
  const s3 = secToFrame(46.3);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 3.3" archetypeTag="STRESS-TEST LAB #53" accent={IEFE.violet} />
      <Audio src={staticFile("reel53/vo_reel53.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_extra/bgm_extra_04.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={35}>
        <Audio
          src={staticFile(
            "shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav"
          )}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={secToFrame(11.025)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio
          src={staticFile(
            "shared_assets/sfx_extra/METLMisc_Metal_Slow_Whoosh_Rattle_Pass_By_x4_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav"
          )}
          volume={0.4}
        />
      </Sequence>
      <Sequence from={secToFrame(36.188)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1RookieVsRunway />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Sensitivity />
      </Sequence>
      <Sequence from={s3} durationInFrames={1485 - s3}>
        <IefeOutroCard takeaway="Funding Ask + 18-Mo Runway + 3-Scenario Sensitivity = Bankable Plan" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
