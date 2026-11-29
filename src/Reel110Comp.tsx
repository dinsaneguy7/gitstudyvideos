import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel110/cues_reel110.json";

export const Reel110Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.625);
  const s3 = secToFrame(36.1);
  const sOutro = secToFrame(42.9);
  const total = 1410;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 6.3" archetypeTag="DARK PATTERNS #110" accent={IEFE.red} />
      <Audio src={staticFile("reel110/vo_reel110.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/GAMECas_Pick_Up_Multiple_Cards_At_Once_5_344_Audio_Casino_Cards_Vol_1.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="DARK PATTERNS VS ETHICAL UX // TOPIC 6.3"
          headline="Short-Term Clicks, Long-Term Churn!"
          subline="Pre-ticked add-ons, fake timers, and hidden cancel buttons destroy trust."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/cross_mark.svg"
          secondaryClipart="shared_assets/clipart/stopwatch.svg"
          gifSrc="shared_assets/gifs_extra/react_35.gif"
          brands={[
            { label: "Daraz", color: IEFE.amber },
            { label: "Airbnb", color: IEFE.red },
          ]}
          trapText="Dark Patterns = Short Clicks, Zero Retention!"
          trapDelaySec={4.5}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="4 PILLARS OF ETHICAL MARKETING"
          title="Non-Negotiables for Trust"
          accent={IEFE.emerald}
          tiles={[
            {
              src: "shared_assets/clipart/credit_card.svg",
              label: "1. Transparent Pricing",
              sub: "Zero hidden checkout surprises",
              color: IEFE.emerald,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/megaphone.svg",
              label: "2. Honest Claims",
              sub: "No fake 5-star reviews or ROI hype",
              color: IEFE.amber,
              delaySec: 7.97,
            },
            {
              src: "shared_assets/clipart/locked.svg",
              label: "3. Data Consent",
              sub: "Respect ETA 2063; never sell numbers",
              color: IEFE.cyan,
              delaySec: 13.46,
            },
            {
              src: "shared_assets/clipart/check_mark_button.svg",
              label: "4. Inclusive UX",
              sub: "Accessible campaigns for everyone",
              color: IEFE.violet,
              delaySec: 21.77,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_62.gif"
          footerText="Consent under ETA 2063 protects users and your brand."
          brands={[
            { label: "eSewa", color: IEFE.emerald },
            { label: "Figma", color: IEFE.violet },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="EXAM TAKEAWAY // TRUST VS BACKLASH"
          title="Why Ethical Marketing Wins"
          leftTitle="DARK PATTERNS"
          leftColor={IEFE.red}
          leftClipart="shared_assets/clipart/warning.svg"
          leftPoints={["Hidden fees", "Fake scarcity", "Regulatory backlash"]}
          rightTitle="ETHICAL BRAND"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/shopping_cart.svg"
          rightPoints={["Lifetime trust", "Repeat referrals", "Legal safety"]}
          rightDelaySec={1.5}
          gifSrc="shared_assets/gifs_extra/react_72.gif"
          bottomTip="Lifetime Trust > One-Time Trick Clicks!"
          brands={[{ label: "Fonepay", color: IEFE.red }]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="4 Ethical Marketing Rules: Transparent Pricing, Honest Claims, Data Consent, Inclusive UX"
          topicTag="IEFE // IT248 UNIT 6.3"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
