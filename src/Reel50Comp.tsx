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
import cues from "../public/reel50/cues_reel50.json";

const FOUR_PS = [
  { p: "PRODUCT", d: "Localized Cloud HR + SSF Compliance", icon: "shared_assets/clipart/package.svg", c: IEFE.cyan },
  { p: "PRICE", d: "Tiered NPR 4,000/mo Subscription", icon: "shared_assets/clipart/coin.svg", c: IEFE.amber },
  { p: "PLACE", d: "Web Portal + App + B2B Field Reps", icon: "shared_assets/clipart/shopping_cart.svg", c: IEFE.emerald },
  { p: "PROMOTION", d: "Free Payroll Audit + LinkedIn Demos", icon: "shared_assets/clipart/mobile_phone.svg", c: IEFE.violet },
];

const Scene1SiloTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const showBridge = frame >= secToFrame(7.475);

  return (
    <AbsoluteFill style={{ padding: "170px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${showBridge ? IEFE.cyan : IEFE.red}`,
          borderRadius: 20,
          padding: "18px 24px",
          opacity: pop,
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: showBridge ? IEFE.cyan : IEFE.red }}>
          {showBridge ? "UNIT 3 → UNIT 5 STRATEGIC BRIDGE" : "BUILD-IN-ISOLATION TRAP"}
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
          {showBridge ? "Strategy Formulated → Execution Unlocked" : "Great Code Fails Without Acquisition"}
        </div>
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
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ position: "relative" }}>
            <Img src={staticFile("shared_assets/clipart/laptop.svg")} style={{ width: 150, height: 150 }} />
            {!showBridge && (
              <Img
                src={staticFile("shared_assets/clipart/cross_mark.svg")}
                style={{ position: "absolute", right: -12, top: -12, width: 64, height: 64 }}
              />
            )}
          </div>
          <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: IEFE.cyan }}>→</div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_28.gif")}
            style={{
              width: 155,
              height: 155,
              objectFit: "cover",
              borderRadius: 20,
              border: `2.5px solid ${IEFE.emerald}`,
            }}
          />
        </div>

        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.cyan}`,
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>STEP 1 // STP</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              WHO &amp; WHY
            </div>
          </div>
          <div
            style={{
              backgroundColor: IEFE.obsidian,
              border: `2px solid ${IEFE.emerald}`,
              borderRadius: 16,
              padding: "16px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>STEP 2 // 4Ps</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              WHAT &amp; WHERE
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2STPFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const s1 = interpolate(frame, [0, 25], [0.4, 1], { extrapolateRight: "clamp" });
  const s2 = interpolate(frame, [35, 65], [0.4, 1], { extrapolateRight: "clamp" });
  const s3 = interpolate(frame, [70, 100], [0.4, 1], { extrapolateRight: "clamp" });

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
        }}
      >
        <div>
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>
            STEP 1 // STRATEGIC TARGETING
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            STP: Segment → Target → Position
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/megaphone.svg")} style={{ width: 64, height: 64 }} />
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
          justifyContent: "space-around",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,212,255,0.12)",
            border: `2px solid ${IEFE.cyan}`,
            borderRadius: 18,
            padding: "18px 24px",
            transform: `scale(${s1})`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>S // SEGMENTATION</div>
          <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Slice broad B2B market by size, sector &amp; pain
          </div>
        </div>

        <div
          style={{
            width: "86%",
            alignSelf: "center",
            backgroundColor: "rgba(16,185,129,0.14)",
            border: `2px solid ${IEFE.emerald}`,
            borderRadius: 18,
            padding: "18px 24px",
            transform: `scale(${s2})`,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>T // TARGET BEACHHEAD</div>
          <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            Kathmandu IT Firms (20–100 Staff, SSF Payroll Pain)
          </div>
        </div>

        <div
          style={{
            width: "74%",
            alignSelf: "center",
            backgroundColor: "rgba(255,184,0,0.14)",
            border: `2.5px solid ${IEFE.amber}`,
            borderRadius: 18,
            padding: "18px 24px",
            transform: `scale(${s3})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>P // POSITIONING</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Zero-Error Nepal Payroll Promise
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 48, height: 48 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3FourPsAndBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 26.125;
  const showBridge = frame >= secToFrame(34.388 - base);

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
            {showBridge ? "EXAM KEY: UNIT 3 → UNIT 5" : "STEP 2 // 4Ps MARKETING MIX"}
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 29, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
            {showBridge ? "Plan WHO/WHAT → Execute HOW" : "Product · Price · Place · Promotion"}
          </div>
        </div>
        <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 62, height: 62 }} />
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {FOUR_PS.map((item, i) => {
            const on = frame >= i * 24;
            return (
              <div
                key={item.p}
                style={{
                  backgroundColor: IEFE.obsidian,
                  border: `2px solid ${on ? item.c : IEFE.border}`,
                  borderRadius: 18,
                  padding: "16px",
                  opacity: on ? 1 : 0.25,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: item.c }}>{item.p}</span>
                  <Img src={staticFile(item.icon)} style={{ width: 42, height: 42 }} />
                </div>
                <div style={{ fontFamily: jakarta, fontSize: 19, fontWeight: 800, color: IEFE.chalk }}>{item.d}</div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <BrandBadge label="Khalti" color={IEFE.violet} sub="NPR Checkout" />
          <BrandBadge label="Google" color={IEFE.cyan} sub="Unit 5 SEO/SEM" />
        </div>

        {showBridge && (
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
            <div>
              <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.emerald }}>
                5-MARK EXAM BRIDGE
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 20, fontWeight: 800, color: IEFE.chalk, marginTop: 3 }}>
                Unit 3 (STP + 4Ps) → Unit 5 (SEO, Funnel, CRM)
              </div>
            </div>
            <Img
              src={staticFile("shared_assets/gifs_extra/react_18.gif")}
              style={{ width: 76, height: 76, objectFit: "cover", borderRadius: 14 }}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel50Comp: React.FC = () => {
  const s2 = secToFrame(15.05);
  const s3 = secToFrame(26.125);
  const s4 = secToFrame(47.775);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 3.3" archetypeTag="STRATEGY BRIDGE #50" accent={IEFE.cyan} />
      <Audio src={staticFile("reel50/vo_reel50.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={40}>
        <Audio
          src={staticFile(
            "shared_assets/sfx_extra/WINDDsgn_Wind_Rush_Whoosh_Long_x5_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav"
          )}
          volume={0.4}
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s3} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1SiloTrap />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2STPFunnel />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3FourPsAndBridge />
      </Sequence>
      <Sequence from={s4} durationInFrames={1560 - s4}>
        <IefeOutroCard takeaway="Unit 3 STP + 4Ps (Who & What) → Unit 5 SEO, Funnel & CRM (How)" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
