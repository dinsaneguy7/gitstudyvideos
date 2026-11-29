import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage } from "./IefeStagePrimitives";
import cues from "../public/reel111/cues_reel111.json";

export const Reel111Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.137);
  const s3 = secToFrame(26.1);
  const sOutro = secToFrame(36.312);
  const total = 1200;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 6.4" archetypeTag="TATA CSR CASE #111" accent={IEFE.violet} />
      <Audio src={staticFile("reel111/vo_reel111.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Foley_Coin_Flip_Single_Fast.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE STUDY PART 1 // TATA GROUP CSR"
          headline="Jamsetji Tata Built a City Around Welfare!"
          subline="Schools, hospitals, and 8-hour workdays long before CSR became a buzzword."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/factory.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_15.gif"
          brands={[
            { label: "Tata Trusts", color: IEFE.violet, sub: "~66% Equity" },
            { label: "Tata Sons", color: IEFE.cyan },
          ]}
          trapText="Jamshedpur Model: People First, Century-Long!"
          trapDelaySec={4.2}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <MetricBarsStage
          badge="OWNERSHIP STRUCTURE // TATA TRUSTS"
          title="Profits Flow Directly to Society"
          accent={IEFE.violet}
          bars={[
            {
              label: "Philanthropic Tata Trusts",
              valueLabel: "~66% (2/3 Equity)",
              pct: 66,
              color: IEFE.violet,
              clipart: "shared_assets/clipart/bank.svg",
              delaySec: 3.45,
            },
            {
              label: "Scholarships & IISc Research",
              valueLabel: "Auto-Funded",
              pct: 85,
              color: IEFE.cyan,
              clipart: "shared_assets/clipart/light_bulb.svg",
              delaySec: 7.0,
            },
            {
              label: "Cancer Hospitals & Rural Water",
              valueLabel: "Core Impact",
              pct: 92,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/money_bag.svg",
              delaySec: 10.5,
            },
          ]}
          formula="OWNERSHIP = 2/3 Tata Sons Equity -> Philanthropic Trusts"
          gifSrc="shared_assets/gifs_extra/react_63.gif"
          brands={[{ label: "Tata Trusts", color: IEFE.violet }]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <ClipartMatrixStage
          badge="CRISIS & DAILY OPERATIONS"
          title="Long-Term Nation Building"
          accent={IEFE.amber}
          tiles={[
            {
              src: "shared_assets/clipart/handshake.svg",
              label: "Community Welfare",
              sub: "Support towns in crises & peace",
              color: IEFE.emerald,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/check_mark_button.svg",
              label: "Employee Safety",
              sub: "8-hour workdays & worker care",
              color: IEFE.cyan,
              delaySec: 2.0,
            },
            {
              src: "shared_assets/clipart/trophy.svg",
              label: "Nation Building",
              sub: "Institutes like IISc & hospitals",
              color: IEFE.amber,
              delaySec: 4.0,
            },
            {
              src: "shared_assets/clipart/chart_increasing.svg",
              label: "Beyond Hype",
              sub: "Beats short-term quarterly optics",
              color: IEFE.violet,
              delaySec: 6.0,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_26.gif"
          footerText="Embedded governance turns profit into permanent public good."
          brands={[
            { label: "Tata Group", color: IEFE.violet },
            { label: "NRB", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="Tata CSR Model: ~2/3 Equity Owned by Philanthropic Tata Trusts"
          topicTag="IEFE // IT248 UNIT 6.4"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
