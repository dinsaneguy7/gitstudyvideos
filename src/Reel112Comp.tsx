import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel112/cues_reel112.json";

export const Reel112Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(7.7);
  const s3 = secToFrame(17.45);
  const sOutro = secToFrame(33.15);
  const total = 1125;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 6.4" archetypeTag="UNIT 6 MASTER MAP #112" accent={IEFE.amber} />
      <Audio src={staticFile("reel112/vo_reel112.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/GAMECas_Pick_Up_Multiple_Cards_At_Once_5_344_Audio_Casino_Cards_Vol_1.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="TATA LESSONS + UNIT 6 BLUEPRINT // TOPIC 6.4"
          headline="Ace Unit 6 for 10 Full Exam Marks!"
          subline="What a 10-person Nepali IT startup learns from Tata's century of CSR."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/trophy.svg"
          secondaryClipart="shared_assets/clipart/rocket.svg"
          gifSrc="shared_assets/gifs_extra/react_32.gif"
          brands={[
            { label: "eSewa", color: IEFE.emerald },
            { label: "Pathao", color: IEFE.red },
            { label: "Tata Trusts", color: IEFE.violet },
          ]}
          trapText="Unit 6 Complete: Leadership + Team + Ethics + CSR"
          trapDelaySec={3.5}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="TATA LESSON FOR NEPALI STARTUPS"
          title="Governance, Not a PR Bandage"
          accent={IEFE.violet}
          steps={[
            {
              label: "Embed Into Governance",
              sub: "CSR works when baked into core values from day one",
              clipart: "shared_assets/clipart/gear.svg",
              color: IEFE.violet,
              delaySec: 0.0,
            },
            {
              label: "Generational Loyalty",
              sub: "Customers & engineers stay with ethical founders",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.emerald,
              delaySec: 3.5,
            },
            {
              label: "Scale With Purpose",
              sub: "From 10-person IT team to national institution",
              clipart: "shared_assets/clipart/chart_increasing.svg",
              color: IEFE.amber,
              delaySec: 6.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_76.gif"
          brands={[{ label: "Khalti", color: IEFE.violet }]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <ClipartMatrixStage
          badge="UNIT 6 // 10-MARK EXAM MAP"
          title="6 Frameworks to Pair in Answers"
          accent={IEFE.amber}
          tiles={[
            {
              src: "shared_assets/clipart/briefcase.svg",
              label: "Leadership & Tuckman",
              sub: "Styles + 5 team stages",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/balance_scale.svg",
              label: "Thomas-Kilmann",
              sub: "5 conflict resolution modes",
              color: IEFE.red,
              delaySec: 3.2,
            },
            {
              src: "shared_assets/clipart/coin.svg",
              label: "Herzberg + ESOPs",
              sub: "Hygiene, motivators & equity",
              color: IEFE.amber,
              delaySec: 6.0,
            },
            {
              src: "shared_assets/clipart/shield.svg",
              label: "Carroll CSR Pyramid",
              sub: "Econ -> Legal -> Ethic -> Phil",
              color: IEFE.emerald,
              delaySec: 8.8,
            },
            {
              src: "shared_assets/clipart/bank.svg",
              label: "IEA 2076 (1% CSR)",
              sub: "Nepal mandatory CSR rule",
              color: IEFE.cyan,
              delaySec: 11.2,
            },
            {
              src: "shared_assets/clipart/trophy.svg",
              label: "Tata Trust Model",
              sub: "2/3 equity for community",
              color: IEFE.violet,
              delaySec: 13.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_67.gif"
          footerText="Link all 6 frameworks + Nepal context for 10/10 marks!"
          brands={[
            { label: "WorldLink", color: IEFE.cyan },
            { label: "Daraz", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="Unit 6 Master Map: Leadership + Tuckman + TKI + Herzberg/ESOP + Carroll + IEA 2076 + Tata"
          topicTag="IEFE // IT248 UNIT 6 COMPLETE"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
