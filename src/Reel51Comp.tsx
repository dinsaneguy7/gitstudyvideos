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
import cues from "../public/reel51/cues_reel51.json";

const BUDGET_ITEMS = [
  { label: "Initial CapEx (Setup & Legal)", val: "NPR 1.2M", pct: 35, color: IEFE.amber },
  { label: "Engineering Salaries (Monthly)", val: "NPR 240k/mo", pct: 78, color: IEFE.cyan },
  { label: "Cloud Hosting & Compliance", val: "NPR 120k/mo", pct: 48, color: IEFE.emerald },
];

const KRISHI_YEARS = [
  { yr: "YEAR 1", label: "Pilot Growth", val: "-NPR 1.4M", h: 70, color: IEFE.red, neg: true },
  { yr: "YEAR 2", label: "M14 Break-Even", val: "+NPR 1.8M", h: 120, color: IEFE.amber, neg: false },
  { yr: "YEAR 3", label: "Scale Profit", val: "+NPR 6.2M", h: 220, color: IEFE.emerald, neg: false },
];

const Scene1FuelBudget: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const fuelPct = interpolate(frame, [0, 75], [15, 88], { extrapolateRight: "clamp" });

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
          opacity: pop,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>
            3–5 YEAR FINANCIAL PROJECTIONS
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Startup Budget = Fuel · P&amp;L = Scoreboard
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/money_bag.svg")} style={{ width: 64, height: 64 }} />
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
        {/* Fuel Gauge Bar */}
        <div
          style={{
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${IEFE.amber}`,
            borderRadius: 18,
            padding: "16px 20px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
              STARTUP BUDGET TANK
            </span>
            <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>
              {Math.round(fuelPct)}% FUNDED
            </span>
          </div>
          <div
            style={{
              marginTop: 12,
              height: 22,
              borderRadius: 99,
              backgroundColor: "rgba(140,150,166,0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${fuelPct}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${IEFE.amber}, ${IEFE.emerald})`,
              }}
            />
          </div>
        </div>

        {/* CapEx & OpEx Breakdown */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {BUDGET_ITEMS.map((item, i) => {
            const w = interpolate(frame, [60 + i * 35, 110 + i * 35], [0, item.pct], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={item.label}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `1.5px solid ${item.color}`,
                  borderRadius: 16,
                  padding: "14px 18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>
                    {item.label}
                  </span>
                  <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: item.color }}>{item.val}</span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 10,
                    borderRadius: 99,
                    backgroundColor: "rgba(140,150,166,0.18)",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ width: `${w}%`, height: "100%", backgroundColor: item.color }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            <BrandBadge label="AWS" color={IEFE.amber} sub="Cloud OpEx" />
            <BrandBadge label="Vercel" color={IEFE.cyan} sub="Hosting" />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Img src={staticFile("shared_assets/clipart/abacus.svg")} style={{ width: 46, height: 46 }} />
            <Img src={staticFile("shared_assets/clipart/gear.svg")} style={{ width: 46, height: 46 }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2PnLWaterfall: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 18.275;
  const showKrishi = frame >= secToFrame(29.5 - base);
  const showTrap = frame >= secToFrame(39.65 - base);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.amber}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
            {showKrishi ? "CASE STUDY // KRISHICLOUD AGRI-SAAS" : "INCOME STATEMENT (P&L)"}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            {showKrishi ? "Year 1 Loss → Year 3 NPR 6.2M Profit" : "Revenue − COGS − OpEx = Net Profit"}
          </div>
        </div>
        <Img
          src={staticFile(showKrishi ? "shared_assets/clipart/factory.svg" : "shared_assets/clipart/bar_chart.svg")}
          style={{ width: 64, height: 64 }}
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
        {!showKrishi ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, justifyContent: "center" }}>
            {[
              { row: "(+) Gross Revenue", note: "Subscriptions + 4% Commission", c: IEFE.emerald },
              { row: "(−) Cost of Goods Sold (COGS)", note: "Payment Gateway + Cloud API", c: IEFE.red },
              { row: "(=) Gross Profit", note: "Contribution before fixed OpEx", c: IEFE.cyan },
              { row: "(−) Operating Expenses (OpEx)", note: "Salaries, Rent, Marketing", c: IEFE.red },
              { row: "(=) Net Profit / (Loss)", note: "Quarterly or Annual Bottom Line", c: IEFE.amber },
            ].map((r, i) => {
              const on = frame >= i * 32;
              return (
                <div
                  key={r.row}
                  style={{
                    backgroundColor: IEFE.obsidian,
                    border: `2px solid ${on ? r.c : IEFE.border}`,
                    borderRadius: 16,
                    padding: "14px 18px",
                    opacity: on ? 1 : 0.2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: r.c }}>{r.row}</span>
                  <span style={{ fontFamily: mono, fontSize: 15, color: IEFE.grey }}>{r.note}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
            {/* 3-Year Animated SVG Bar Chart */}
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", height: 270, paddingTop: 20 }}>
              {KRISHI_YEARS.map((y, i) => {
                const grow = interpolate(frame - secToFrame(29.5 - base), [i * 20, i * 20 + 35], [0.1, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <div key={y.yr} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: y.color }}>{y.val}</span>
                    <div
                      style={{
                        width: 120,
                        height: y.h * grow,
                        backgroundColor: y.color,
                        borderRadius: "14px 14px 6px 6px",
                        opacity: 0.9,
                      }}
                    />
                    <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>{y.yr}</span>
                    <span style={{ fontFamily: jakarta, fontSize: 14, color: IEFE.grey }}>{y.label}</span>
                  </div>
                );
              })}
            </div>

            {showTrap && (
              <div
                style={{
                  backgroundColor: "rgba(230,57,70,0.14)",
                  border: `2.5px solid ${IEFE.red}`,
                  borderRadius: 18,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Img src={staticFile("shared_assets/clipart/money_with_wings.svg")} style={{ width: 52, height: 52 }} />
                  <div>
                    <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.red }}>CRITICAL TRAP</div>
                    <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk }}>
                      Paper Profit != Cash in the Bank!
                    </div>
                  </div>
                </div>
                <Img
                  src={staticFile("shared_assets/sticker_trap.png")}
                  style={{ width: 62, height: 62, objectFit: "contain" }}
                />
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Img src={staticFile("shared_assets/clipart/memo.svg")} style={{ width: 40, height: 40 }} />
                <span style={{ fontFamily: jakarta, fontSize: 18, fontWeight: 700, color: IEFE.chalk }}>
                  Pair Budget + P&amp;L for 5/10-Mark Answers
                </span>
              </div>
              <Img
                src={staticFile("shared_assets/gifs_extra/react_44.gif")}
                style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 12 }}
              />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel51Comp: React.FC = () => {
  const s2 = secToFrame(18.275);
  const s3 = secToFrame(50.95);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.3" archetypeTag="FINANCE LAB #51" accent={IEFE.emerald} />
      <Audio src={staticFile("reel51/vo_reel51.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(29.5)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(39.65)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1FuelBudget />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2PnLWaterfall />
      </Sequence>
      <Sequence from={s3} durationInFrames={1650 - s3}>
        <IefeOutroCard takeaway="Startup Budget (CapEx+OpEx) + P&L (Rev - COGS - OpEx) != Bank Cash" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
