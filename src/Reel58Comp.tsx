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
import cues from "../public/reel58/cues_reel58.json";

const REGISTER_ROWS = [
  { id: "R4", threat: "Festival Traffic Spike", score: "4×4 = 16 CRITICAL", strat: "Reduce: Load Test + CDN", color: IEFE.red, sec: 15.012 },
  { id: "R2", threat: "Database Breach", score: "3×5 = 15 HIGH", strat: "Reduce: MFA + Transfer: Cyber Ins.", color: IEFE.amber, sec: 22.5 },
  { id: "R5", threat: "Minor UI Glitches", score: "4×1 = 4 LOW", strat: "Accept: Weekly Sprint Fix", color: IEFE.emerald, sec: 28.5 },
];

const UNIT3_NODES = [
  "9-Block BMC",
  "6-Part VPC",
  "Revenue & BEP",
  "Triple Bottom Line",
  "Business Plan",
  "Ops SLAs & Risk Register",
];

const Scene1ContrarianHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const flipped = frame >= secToFrame(3.4);

  return (
    <AbsoluteFill style={{ padding: "195px 52px 480px 52px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `3px solid ${flipped ? IEFE.violet : IEFE.red}`, borderRadius: 26, padding: "28px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: pop }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: flipped ? IEFE.violet : IEFE.red }}>
            {flipped ? "SCORED RISK REGISTER" : "VAGUE ANXIETY = USELESS"}
          </span>
          <Img src={staticFile("shared_assets/clipart/bar_chart.svg")} style={{ width: 48, height: 48, objectFit: "contain" }} />
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 20, padding: "24px", border: `2px solid ${IEFE.red}`, textAlign: "center", opacity: flipped ? 0.38 : 1, textDecoration: flipped ? "line-through" : "none" }}>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.red }}>
            &ldquo;Maybe we get hacked someday?&rdquo;
          </div>
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 20, padding: "24px", border: `2.5px solid ${IEFE.emerald}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>ENGINEERING ACTION</div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Risk Score = Likelihood (1–5) × Impact (1–5)
            </div>
          </div>
          <Img src={staticFile("shared_assets/gifs_extra/react_30.gif")} style={{ width: 92, height: 92, borderRadius: 14, objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2MatrixAndRegister: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 6.975;

  const cellColor = (l: number, i: number) => {
    const s = l * i;
    if (s >= 16) return IEFE.red;
    if (s >= 10) return IEFE.amber;
    if (s >= 5) return IEFE.cyan;
    return IEFE.emerald;
  };

  return (
    <AbsoluteFill style={{ padding: "182px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.violet}`, borderRadius: 20, padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.violet }}>
              5×5 RISK MATRIX (LIKELIHOOD × IMPACT = 1–25)
            </span>
            <Img src={staticFile("shared_assets/clipart/pushpin.svg")} style={{ width: 34, height: 34, objectFit: "contain" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
            {[5, 4, 3, 2, 1].map((l) =>
              [1, 2, 3, 4, 5].map((i) => {
                const s = l * i;
                const c = cellColor(l, i);
                const highlight = (l === 4 && i === 4) || (l === 3 && i === 5) || (l === 4 && i === 1);
                return (
                  <div
                    key={`${l}-${i}`}
                    style={{
                      backgroundColor: `${c}${highlight ? "55" : "22"}`,
                      border: `1.5px solid ${highlight ? IEFE.chalk : c}`,
                      borderRadius: 8,
                      padding: "6px 0",
                      textAlign: "center",
                      fontFamily: mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: IEFE.chalk,
                    }}
                  >
                    {s}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {REGISTER_ROWS.map((row) => {
            const on = frame >= secToFrame(row.sec - base);
            return (
              <div
                key={row.id}
                style={{
                  backgroundColor: IEFE.slate,
                  border: `2px solid ${on ? row.color : IEFE.border}`,
                  borderRadius: 16,
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: on ? 1 : 0.3,
                }}
              >
                <div>
                  <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: row.color }}>
                    {row.id}: {row.score}
                  </div>
                  <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>{row.threat}</div>
                  <div style={{ fontFamily: jakarta, fontSize: 16, color: IEFE.grey }}>{row.strat}</div>
                </div>
                <Img src={staticFile("shared_assets/clipart/file_folder.svg")} style={{ width: 40, height: 40, objectFit: "contain" }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Unit3Master: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `3px solid ${IEFE.amber}`, borderRadius: 24, padding: "22px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: pop }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>UNIT 3 MASTER BLUEPRINT</div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>Complete 6-Stage Venture Stack</div>
          </div>
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 54, height: 54, objectFit: "contain" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {UNIT3_NODES.map((node, idx) => (
            <div key={node} style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.violet}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>0{idx + 1}</span>
              <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>{node}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "14px 18px", border: `2px solid ${IEFE.emerald}` }}>
          <div style={{ display: "flex", gap: 8 }}>
            <BrandBadge label="Daraz" color={IEFE.amber} />
            <BrandBadge label="eSewa" color={IEFE.emerald} />
            <BrandBadge label="Khalti" color={IEFE.violet} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img src={staticFile("shared_assets/gifs_extra/react_67.gif")} style={{ width: 70, height: 70, borderRadius: 12, objectFit: "cover" }} />
            <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 68, height: 68, objectFit: "contain" }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel58Comp: React.FC = () => {
  const s2 = secToFrame(6.975);
  const s3 = secToFrame(33.438);
  const s4 = secToFrame(45.212);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 3.4" archetypeTag="MASTER MATRIX #58" accent={IEFE.violet} />
      <Audio src={staticFile("reel58/vo_reel58.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.075} loop />

      <Sequence from={s2} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/GAMECas_Pick_Up_Multiple_Cards_At_Once_5_344_Audio_Casino_Cards_Vol_1.wav")} volume={0.4} />
      </Sequence>
      {[15.012, 22.5, 28.5].map((sec) => (
        <Sequence key={`m-${sec}`} from={secToFrame(sec)} durationInFrames={24}>
          <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={s3} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}><Scene1ContrarianHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2MatrixAndRegister /></Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}><Scene3Unit3Master /></Sequence>
      <Sequence from={s4} durationInFrames={1485 - s4}>
        <IefeOutroCard takeaway="Score = L x I (1-25) | Unit 3 Complete - 100% Exam Ready!" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
