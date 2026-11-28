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
import cues from "../public/reel37/cues_reel37.json";

const SceneHeader: React.FC<{ badge: string; title: string; color: string }> = ({ badge, title, color }) => (
  <div
    style={{
      position: "absolute",
      left: 56,
      right: 56,
      top: 162,
      display: "flex",
      flexDirection: "column",
      gap: 6,
      zIndex: 20,
    }}
  >
    <div
      style={{
        alignSelf: "flex-start",
        fontFamily: mono,
        fontSize: 15,
        fontWeight: 700,
        color,
        backgroundColor: `${color}1A`,
        border: `1.5px solid ${color}`,
        borderRadius: 99,
        padding: "5px 14px",
        letterSpacing: "0.08em",
      }}
    >
      {badge}
    </div>
    <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, lineHeight: 1.15 }}>
      {title}
    </div>
  </div>
);

const Scene1Trap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const shake = frame >= secToFrame(5.8) ? Math.sin(frame * 1.4) * 8 : 0;

  return (
    <AbsoluteFill>
      <SceneHeader badge="KATHMANDU FOUNDER TRAP" title="30 Pages Written. Zero Revenue." color={IEFE.red} />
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
          transform: `translateX(${shake}px) scale(${0.94 + 0.06 * pop})`,
          opacity: pop,
        }}
      >
        {/* Top Row: 3 Weeks + 30-Page Stack */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.border}`,
              borderRadius: 20,
              padding: 22,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Img src={staticFile("shared_assets/clipart/stopwatch.svg")} style={{ width: 76, height: 76 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>TIME BURNED</div>
              <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>3 Weeks</div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.border}`,
              borderRadius: 20,
              padding: 22,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Img src={staticFile("shared_assets/clipart/file_folder.svg")} style={{ width: 76, height: 76 }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>DOC LENGTH</div>
              <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>30 Pages</div>
            </div>
          </div>
        </div>

        {/* Center Visual: Document Stack vs 0 Paying Restaurants */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px dashed ${IEFE.red}88`,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/memo.svg")} style={{ width: 120, height: 120 }} />
            <span style={{ fontFamily: mono, fontSize: 18, color: IEFE.grey }}>UNVALIDATED PLAN</span>
          </div>

          <div style={{ fontFamily: jakarta, fontSize: 48, fontWeight: 800, color: IEFE.red }}>→</div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 120, height: 120 }} />
            <span style={{ fontFamily: mono, fontSize: 18, color: IEFE.red, fontWeight: 700 }}>0 PAYING USERS</span>
          </div>
        </div>

        {/* Bottom Reaction Banner */}
        <div
          style={{
            backgroundColor: `${IEFE.red}22`,
            border: `2px solid ${IEFE.red}`,
            borderRadius: 22,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.red, fontWeight: 700 }}>VERDICT</div>
            <div style={{ fontFamily: jakarta, fontSize: 40, fontWeight: 800, color: IEFE.chalk }}>
              TOTAL WASTE!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_04.gif")}
            style={{ width: 130, height: 130, objectFit: "contain", borderRadius: 16 }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Arena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = 7.425;
  const topPop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const botFrame = Math.max(0, frame - secToFrame(17.337 - base));
  const botActive = frame >= secToFrame(17.337 - base);
  const botPop = spring({ frame: botFrame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill>
      <SceneHeader badge="SPLIT-ARENA DUEL" title="Business Model vs Business Plan" color={IEFE.amber} />
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 312,
          height: 868,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* TOP ARENA: BUSINESS MODEL */}
        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.cyan}`,
            borderRadius: 24,
            padding: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: topPop,
            transform: `translateY(${(1 - topPop) * 24}px)`,
          }}
        >
          <div style={{ flex: 1.2, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Img src={staticFile("shared_assets/clipart/pushpin.svg")} style={{ width: 38, height: 38 }} />
              <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
                1-PAGE VISUAL GRID
              </span>
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>
              Business Model (BMC)
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: IEFE.grey, lineHeight: 1.35 }}>
              Osterwalder&apos;s 9 blocks testing how you{" "}
              <span style={{ color: IEFE.cyan, fontWeight: 700 }}>create, deliver &amp; capture value</span>.
            </div>
          </div>

          {/* Mini 9-block animated SVG */}
          <div
            style={{
              width: 280,
              height: 220,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.cyan}66`,
              borderRadius: 18,
              padding: 14,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <svg viewBox="0 0 220 140" width={240} height={150}>
              {[
                { x: 4, y: 4, w: 40, h: 92, c: IEFE.violet },
                { x: 48, y: 4, w: 40, h: 44, c: IEFE.violet },
                { x: 48, y: 52, w: 40, h: 44, c: IEFE.violet },
                { x: 92, y: 4, w: 36, h: 92, c: IEFE.amber },
                { x: 132, y: 4, w: 40, h: 44, c: IEFE.cyan },
                { x: 132, y: 52, w: 40, h: 44, c: IEFE.cyan },
                { x: 176, y: 4, w: 40, h: 92, c: IEFE.cyan },
                { x: 4, y: 100, w: 104, h: 36, c: IEFE.red },
                { x: 112, y: 100, w: 104, h: 36, c: IEFE.emerald },
              ].map((b, i) => {
                const on = frame >= i * 6;
                return (
                  <rect
                    key={i}
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx={4}
                    fill={on ? `${b.c}33` : "#131B2E"}
                    stroke={on ? b.c : "#23304C"}
                    strokeWidth={2}
                  />
                );
              })}
            </svg>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Img src={staticFile("shared_assets/clipart/rocket.svg")} style={{ width: 26, height: 26 }} />
              <span style={{ fontFamily: mono, fontSize: 13, color: IEFE.cyan, fontWeight: 700 }}>FAST ITERATION</span>
            </div>
          </div>
        </div>

        {/* BOTTOM ARENA: BUSINESS PLAN */}
        <div
          style={{
            flex: 1,
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${botActive ? IEFE.amber : IEFE.border}`,
            borderRadius: 24,
            padding: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            opacity: botActive ? botPop : 0.22,
            transform: `translateY(${botActive ? (1 - botPop) * 24 : 16}px)`,
          }}
        >
          <div style={{ flex: 1.2, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Img src={staticFile("shared_assets/clipart/briefcase.svg")} style={{ width: 38, height: 38 }} />
              <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>
                15–30 PAGE ROADMAP
              </span>
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>
              Business Plan
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, color: IEFE.grey, lineHeight: 1.35 }}>
              Formal execution doc with <span style={{ color: IEFE.amber, fontWeight: 700 }}>team roles, timelines &amp; 3–5 yr financials</span>.
            </div>
          </div>

          <div
            style={{
              width: 280,
              height: 220,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.amber}66`,
              borderRadius: 18,
              padding: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Img src={staticFile("shared_assets/clipart/bar_chart.svg")} style={{ width: 52, height: 52 }} />
              <Img src={staticFile("shared_assets/clipart/bank.svg")} style={{ width: 52, height: 52 }} />
            </div>
            <svg viewBox="0 0 220 90" width={230} height={85}>
              {[30, 48, 65, 82].map((h, i) => {
                const prog = interpolate(botFrame, [i * 6, i * 6 + 14], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <g key={i}>
                    <rect
                      x={20 + i * 50}
                      y={82 - h * prog}
                      width={30}
                      height={h * prog}
                      rx={4}
                      fill={IEFE.amber}
                    />
                    <text x={26 + i * 50} y={88} fill={IEFE.grey} fontSize={10} fontFamily="monospace">
                      Y{i + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
            <span style={{ fontFamily: mono, fontSize: 13, color: IEFE.amber, fontWeight: 700 }}>BANK &amp; VC READY</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = 25.137;
  const step2On = frame >= secToFrame(33.712 - base);
  const examOn = frame >= secToFrame(39.275 - base);
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <SceneHeader badge="GOLDEN EXAM RULE" title="Validate First. Document Second." color={IEFE.emerald} />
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
          opacity: pop,
        }}
      >
        {/* Trap Warning Card */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${IEFE.red}`,
            borderRadius: 24,
            padding: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <Img src={staticFile("shared_assets/clipart/warning.svg")} style={{ width: 84, height: 84 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.red, fontWeight: 700 }}>AVOID BOTH TRAPS</div>
            <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 700, color: IEFE.chalk, marginTop: 4 }}>
              No whiteboard-only pitch at a bank, &amp; no 30-page plan before testing your MVP!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_16.gif")}
            style={{ width: 108, height: 108, objectFit: "contain", borderRadius: 14 }}
          />
        </div>

        {/* 2-Step Correct Sequence */}
        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2.5px solid ${step2On ? IEFE.emerald : IEFE.border}`,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            opacity: step2On ? 1 : 0.3,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.cyan}`,
              borderRadius: 18,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 10,
            }}
          >
            <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 68, height: 68 }} />
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.cyan, fontWeight: 700 }}>STEP 1</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              Validate 1-Page BMC
            </div>
          </div>

          <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 800, color: IEFE.emerald }}>→</div>

          <div
            style={{
              flex: 1,
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.amber}`,
              borderRadius: 18,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 10,
            }}
          >
            <Img src={staticFile("shared_assets/clipart/bank.svg")} style={{ width: 68, height: 68 }} />
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber, fontWeight: 700 }}>STEP 2</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              Write Plan to Raise Capital
            </div>
          </div>
        </div>

        {/* Exam Stamp */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2.5px solid ${examOn ? IEFE.amber : IEFE.border}`,
            borderRadius: 22,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: examOn ? 1 : 0.25,
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>TU EXAM ALERT</div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk }}>
              Classic 5-Mark Comparison Table!
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 72, height: 72 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel37Comp: React.FC = () => {
  const s2 = secToFrame(7.425);
  const s3 = secToFrame(25.137);
  const s4 = secToFrame(42.388);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 3.1" archetypeTag="SPLIT-ARENA DUEL #37" accent={IEFE.amber} />
      <Audio src={staticFile("reel37/vo_reel37.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={45}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={secToFrame(6.3)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_versus_hit.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(17.337)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(33.712)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Trap />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Arena />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3Rule />
      </Sequence>
      <Sequence from={s4} durationInFrames={1380 - s4}>
        <IefeOutroCard takeaway="1-Page BMC Validates → 30-Page Plan Scales" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
