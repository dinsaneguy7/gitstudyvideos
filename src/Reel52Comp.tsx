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
import cues from "../public/reel52/cues_reel52.json";

const Scene1Autopsy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const showWhy = frame >= secToFrame(9.863);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${IEFE.red}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: pop,
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>
            CASE AUTOPSY // KATHMANDU IT FIRM
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            NPR 2M Contract → Missed Feb Payroll?!
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/alarm_clock.svg")} style={{ width: 64, height: 64 }} />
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
        {/* Timeline: Jan -> Feb -> Mar */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.emerald}`,
              borderRadius: 18,
              padding: "18px 14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>JANUARY</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
              +NPR 2.0M
            </div>
            <div style={{ fontFamily: mono, fontSize: 13, color: IEFE.grey, marginTop: 4 }}>Invoice Signed</div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(230,57,70,0.16)",
              border: `2.5px solid ${IEFE.red}`,
              borderRadius: 18,
              padding: "18px 14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>FEBRUARY</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.red, marginTop: 6 }}>
              CASH CRUNCH!
            </div>
            <div style={{ fontFamily: mono, fontSize: 13, color: IEFE.chalk, marginTop: 4 }}>Dev Salaries Due</div>
          </div>

          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.cyan}`,
              borderRadius: 18,
              padding: "18px 14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>MARCH (DAY 60)</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
              Cash Arrives
            </div>
            <div style={{ fontFamily: mono, fontSize: 13, color: IEFE.grey, marginTop: 4 }}>Too Late for Feb!</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            backgroundColor: IEFE.obsidian,
            border: `2px solid ${showWhy ? IEFE.amber : IEFE.border}`,
            borderRadius: 20,
            padding: "20px",
          }}
        >
          <Img
            src={staticFile("shared_assets/gifs_extra/react_20.gif")}
            style={{ width: 130, height: 130, objectFit: "cover", borderRadius: 16 }}
          />
          <div style={{ maxWidth: 480 }}>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
              {showWhy ? "60-DAY RECEIVABLE LAG" : "ACCRUAL ILLUSION"}
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
              {showWhy
                ? "Client pays in 60 days, but engineers need cash every month-end!"
                : "Profitable on P&L != Cash in Bank"}
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/money_with_wings.svg")} style={{ width: 84, height: 84 }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <BrandBadge label="GitHub" color={IEFE.cyan} sub="Dev Team" />
          <BrandBadge label="Slack" color={IEFE.violet} sub="Ops Payroll" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Statements: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 17.45;
  const showBalance = frame >= secToFrame(31.6 - base);
  const showChecklist = frame >= secToFrame(42.362 - base);
  const tilt = interpolate(frame - secToFrame(31.6 - base), [0, 30], [-10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${showBalance ? IEFE.violet : IEFE.cyan}`,
          borderRadius: 20,
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: showBalance ? IEFE.violet : IEFE.cyan }}>
            {showBalance ? "STATEMENT 3 // YEAR-END SNAPSHOT" : "STATEMENT 2 // REAL BANK TIMING"}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            {showBalance ? "Balance Sheet: Assets = Liabilities + Equity" : "Cash Flow Tracks Monthly In & Out"}
          </div>
        </div>
        <Img
          src={staticFile(showBalance ? "shared_assets/clipart/balance_scale.svg" : "shared_assets/clipart/credit_card.svg")}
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
        {/* Cash Flow vs Balance Sheet */}
        {!showBalance ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, justifyContent: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", height: 220 }}>
              {[
                { m: "JAN", inH: 40, outH: 130 },
                { m: "FEB", inH: 30, outH: 140 },
                { m: "MAR", inH: 200, outH: 130 },
              ].map((b) => (
                <div key={b.m} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                    <div style={{ width: 42, height: b.inH, backgroundColor: IEFE.emerald, borderRadius: "8px 8px 0 0" }} />
                    <div style={{ width: 42, height: b.outH, backgroundColor: IEFE.red, borderRadius: "8px 8px 0 0" }} />
                  </div>
                  <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.chalk }}>{b.m}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
              <span style={{ fontFamily: mono, fontSize: 16, color: IEFE.emerald }}>■ CASH IN</span>
              <span style={{ fontFamily: mono, fontSize: 16, color: IEFE.red }}>■ PAYROLL OUT</span>
              <Img src={staticFile("shared_assets/clipart/stopwatch.svg")} style={{ width: 34, height: 34 }} />
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Animated Accounting Equation */}
            <div
              style={{
                backgroundColor: IEFE.obsidian,
                border: `2px solid ${IEFE.violet}`,
                borderRadius: 18,
                padding: "18px",
                transform: `rotate(${tilt}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.cyan, fontWeight: 700 }}>ASSETS</div>
                <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Cash + AR + IP</div>
              </div>
              <div style={{ fontFamily: mono, fontSize: 34, fontWeight: 700, color: IEFE.amber }}>=</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.violet, fontWeight: 700 }}>
                  LIABILITIES + EQUITY
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
                  Loans + Investor Cap
                </div>
              </div>
              <Img src={staticFile("shared_assets/clipart/locked.svg")} style={{ width: 48, height: 48 }} />
            </div>

            {showChecklist && (
              <div
                style={{
                  backgroundColor: "rgba(16,185,129,0.12)",
                  border: `2px solid ${IEFE.emerald}`,
                  borderRadius: 18,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.emerald }}>
                    10-MARK 4-TOOL CHECKLIST
                  </div>
                  <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                    1. P&amp;L · 2. Cash Flow · 3. Balance Sheet · 4. BEP
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 44, height: 44 }} />
                  <Img
                    src={staticFile("shared_assets/sticker_shock.png")}
                    style={{ width: 58, height: 58, objectFit: "contain" }}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel52Comp: React.FC = () => {
  const s2 = secToFrame(17.45);
  const s3 = secToFrame(54.925);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 3.3" archetypeTag="CASE AUTOPSY #52" accent={IEFE.violet} />
      <Audio src={staticFile("reel52/vo_reel52.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={40}>
        <Audio
          src={staticFile("shared_assets/sfx_extra/COMType_Typewriter_Space_Key_Typewriter_05_344_Audio_Antiques_-_Typewriter.wav")}
          volume={0.45}
        />
      </Sequence>
      <Sequence from={secToFrame(9.863)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={secToFrame(31.6)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1Autopsy />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Statements />
      </Sequence>
      <Sequence from={s3} durationInFrames={1770 - s3}>
        <IefeOutroCard takeaway="Cash Flow (Timing) + Balance Sheet (Assets = L + E) + P&L + BEP" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
