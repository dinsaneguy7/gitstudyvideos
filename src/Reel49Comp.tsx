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
import cues from "../public/reel49/cues_reel49.json";

const ELEMENTS_10 = [
  "01 Exec Summary",
  "02 Company Overview",
  "03 Problem & Solution",
  "04 Market Analysis",
  "05 Business Model",
  "06 Marketing & Sales",
  "07 Operational Plan",
  "08 Financial Plan",
  "09 Risk Management",
  "10 Funding Ask",
];

const EXEC_BLOCKS = [
  { label: "PROBLEM", val: "SMEs lose 25% margin to manual chaos", color: IEFE.red },
  { label: "SOLUTION", val: "Localized SaaS + instant digital settlement", color: IEFE.cyan },
  { label: "TRACTION", val: "150 pilot shops · 92% monthly retention", color: IEFE.emerald },
  { label: "TEAM", val: "Full-stack engineers + domain ops lead", color: IEFE.violet },
  { label: "FUNDING ASK", val: "NPR 8M Seed for 18-month runway", color: IEFE.amber },
];

const Scene1BankAndRoadmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const showGrid = frame >= secToFrame(7.588);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      {/* Upper Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 20,
          padding: "18px 24px",
          opacity: pop,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
            BANK MANAGER CHECKPOINT
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Where is your Formal Business Plan?
          </div>
        </div>
        <Img
          src={staticFile("shared_assets/clipart/bank.svg")}
          style={{ width: 74, height: 74, objectFit: "contain" }}
        />
      </div>

      {/* Center Stage y=320-1180 */}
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
        {!showGrid ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <Img
                src={staticFile("shared_assets/clipart/clipboard.svg")}
                style={{ width: 130, height: 130, objectFit: "contain" }}
              />
              <div style={{ fontFamily: mono, fontSize: 42, fontWeight: 700, color: IEFE.amber }}>→</div>
              <Img
                src={staticFile("shared_assets/gifs_extra/react_04.gif")}
                style={{
                  width: 150,
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 20,
                  border: `2.5px solid ${IEFE.cyan}`,
                }}
              />
            </div>
            <div
              style={{
                backgroundColor: IEFE.obsidian,
                border: `2px solid ${IEFE.cyan}`,
                borderRadius: 16,
                padding: "16px 26px",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 16, color: IEFE.cyan, fontWeight: 700 }}>
                WHITEBOARD BMC != BANKABLE PLAN
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 25, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
                15–30 Page Execution Roadmap Required
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: IEFE.cyan }}>
                10 ESSENTIAL ELEMENTS (15–30 PAGES)
              </span>
              <span style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber }}>C21b CHECKLIST</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {ELEMENTS_10.map((el, i) => {
                const delay = secToFrame(7.6) + i * 10;
                const on = frame >= delay;
                const highlight = i === 0 || i === 3;
                return (
                  <div
                    key={el}
                    style={{
                      backgroundColor: highlight ? "rgba(255,184,0,0.14)" : IEFE.obsidian,
                      border: `2px solid ${highlight ? IEFE.amber : on ? IEFE.cyan : IEFE.border}`,
                      borderRadius: 14,
                      padding: "14px 16px",
                      opacity: on ? 1 : 0.2,
                      transform: `translateY(${on ? 0 : 12}px)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>{el}</span>
                    {highlight && (
                      <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 700, color: IEFE.amber }}>ANCHOR</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2ExecSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.cyan}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>
            RULE: WRITTEN LAST, PLACED FIRST
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 30, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            1-Page Executive Summary
          </div>
        </div>
        <Img
          src={staticFile("shared_assets/clipart/pushpin.svg")}
          style={{ width: 64, height: 64, objectFit: "contain" }}
        />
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
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {EXEC_BLOCKS.map((b, i) => {
            const on = frame >= i * 38;
            return (
              <div
                key={b.label}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${on ? b.color : IEFE.border}`,
                  borderRadius: 16,
                  padding: "14px 18px",
                  opacity: on ? 1 : 0.2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: b.color }}>{b.label}</div>
                  <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, marginTop: 3 }}>
                    {b.val}
                  </div>
                </div>
                {i === 2 && on && <BrandBadge label="eSewa" color={IEFE.emerald} sub="Pilot Pay" />}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "rgba(0,212,255,0.08)",
            border: `1.5px solid ${IEFE.cyan}`,
            borderRadius: 16,
            padding: "12px 18px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Img src={staticFile("shared_assets/clipart/rocket.svg")} style={{ width: 48, height: 48 }} />
            <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>
              1-Page Hook Decides If Investor Reads Page 2
            </span>
          </div>
          <BrandBadge label="Fonepay" color={IEFE.amber} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3MarketAndTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 27.625;
  const tamScale = interpolate(frame, [0, 25], [0.4, 1], { extrapolateRight: "clamp" });
  const samScale = interpolate(frame, [35, 65], [0.4, 1], { extrapolateRight: "clamp" });
  const somScale = interpolate(frame, [70, 100], [0.4, 1], { extrapolateRight: "clamp" });
  const showTrap = frame >= secToFrame(41.788 - base);
  const showTip = frame >= secToFrame(47.9 - base);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.emerald}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>
            MARKET PROOF & COMPLIANCE
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            TAM → SAM → SOM + Company Act 2063
          </div>
        </div>
        <Img
          src={staticFile("shared_assets/clipart/globe_showing_asia_australia.svg")}
          style={{ width: 64, height: 64 }}
        />
      </div>

      {/* Center Stage Concentric Target + Frameworks */}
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <svg width="360" height="360" viewBox="0 0 360 360">
            <circle
              cx="180"
              cy="180"
              r={160 * tamScale}
              fill="rgba(0,212,255,0.10)"
              stroke={IEFE.cyan}
              strokeWidth="3"
            />
            <circle
              cx="180"
              cy="195"
              r={112 * samScale}
              fill="rgba(168,85,247,0.16)"
              stroke={IEFE.violet}
              strokeWidth="3"
            />
            <circle
              cx="180"
              cy="210"
              r={64 * somScale}
              fill="rgba(255,184,0,0.28)"
              stroke={IEFE.amber}
              strokeWidth="3.5"
            />
            <text x="180" y="54" textAnchor="middle" fill={IEFE.cyan} fontSize="20" fontWeight="800" fontFamily={mono}>
              TAM (Total)
            </text>
            <text x="180" y="114" textAnchor="middle" fill={IEFE.violet} fontSize="20" fontWeight="800" fontFamily={mono}>
              SAM (Serviceable)
            </text>
            <text x="180" y="216" textAnchor="middle" fill={IEFE.amber} fontSize="22" fontWeight="800" fontFamily={mono}>
              SOM
            </text>
          </svg>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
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
              <Img
                src={staticFile("shared_assets/clipart/magnifying_glass_tilted_left.svg")}
                style={{ width: 42, height: 42 }}
              />
              <div>
                <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.cyan, fontWeight: 700 }}>COMPETITION</div>
                <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>
                  Porter&apos;s 5 Forces + SWOT
                </div>
              </div>
            </div>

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
              <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 42, height: 42 }} />
              <div>
                <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>LEGAL ENTITY</div>
                <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>
                  Pvt. Ltd. (Company Act 2063)
                </div>
              </div>
            </div>
          </div>
        </div>

        {showTrap && (
          <div
            style={{
              backgroundColor: "rgba(230,57,70,0.14)",
              border: `2.5px solid ${IEFE.red}`,
              borderRadius: 18,
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Img src={staticFile("shared_assets/clipart/warning.svg")} style={{ width: 48, height: 48 }} />
              <div>
                <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.red }}>EXAM TRAP</div>
                <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                  Never claim &quot;1% of a huge market&quot; without bottom-up SOM math!
                </div>
              </div>
            </div>
          </div>
        )}

        {showTip && (
          <div
            style={{
              backgroundColor: "rgba(255,184,0,0.14)",
              border: `2.5px solid ${IEFE.amber}`,
              borderRadius: 18,
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Img src={staticFile("shared_assets/clipart/trophy.svg")} style={{ width: 46, height: 46 }} />
              <span style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.amber }}>
                10-Mark Hack: Lead with Traction + Bottom-Up SOM!
              </span>
            </div>
            <Img
              src={staticFile("shared_assets/sticker_boss.png")}
              style={{ width: 62, height: 62, objectFit: "contain" }}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel49Comp: React.FC = () => {
  const s2 = secToFrame(16.675);
  const s3 = secToFrame(27.625);
  const s4 = secToFrame(52.55);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 3.3" archetypeTag="BLUEPRINT DOSSIER #49" accent={IEFE.amber} />
      <Audio src={staticFile("reel49/vo_reel49.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={45}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(41.788)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1BankAndRoadmap />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2ExecSummary />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3MarketAndTrap />
      </Sequence>
      <Sequence from={s4} durationInFrames={1695 - s4}>
        <IefeOutroCard takeaway="Exec Summary (Written Last) + TAM/SAM/SOM + Company Act 2063 = 10/10" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
