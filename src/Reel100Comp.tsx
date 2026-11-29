import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel100/cues_reel100.json";

export const Reel100Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(7.987);
  const s3 = secToFrame(23.475);
  const sOutro = secToFrame(39.1);
  const total = 1290;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="THE 3Hs TEAM #100" accent={IEFE.emerald} />
      <Audio src={staticFile("reel100/vo_reel100.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="EFFECTIVE STARTUP TEAM (3Hs)"
          headline="3 Backend Friends = Great API, Zero Customers!"
          subline="Never build a clone team — pair builders with operators."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/laptop.svg"
          secondaryClipart="shared_assets/clipart/cross_mark.svg"
          gifSrc="shared_assets/gifs_extra/react_30.gif"
          brands={[
            { label: "Hacker", color: IEFE.cyan },
            { label: "Hustler", color: IEFE.amber },
            { label: "Hipster", color: IEFE.violet },
          ]}
          trapText="3 identical coders = zero sales, zero UX!"
          trapDelaySec={2.8}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="COMPLEMENTARY SKILL MATRIX"
          title="The 3Hs: Hacker, Hustler, Hipster"
          accent={IEFE.emerald}
          tiles={[
            {
              src: "shared_assets/clipart/laptop.svg",
              label: "Hacker (Tech)",
              sub: "Builds scalable code, APIs & cloud infra",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/briefcase.svg",
              label: "Hustler (Biz)",
              sub: "Drives sales, partnerships & fundraising",
              color: IEFE.amber,
              delaySec: 4.0,
            },
            {
              src: "shared_assets/clipart/mobile_phone.svg",
              label: "Hipster (Design)",
              sub: "Crafts UX, brand & customer empathy",
              color: IEFE.violet,
              delaySec: 8.5,
            },
            {
              src: "shared_assets/clipart/locked.svg",
              label: "4-Yr Vesting",
              sub: "1-year cliff + clear role ownership",
              color: IEFE.emerald,
              delaySec: 12.0,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_49.gif"
          footerText="Complementary skills + vesting protect the cap table!"
          brands={[
            { label: "4-Yr Vesting", color: IEFE.emerald },
            { label: "1-Yr Cliff", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="DAY-ONE FOUNDER CHECKLIST"
          title="Lock Roles, Equity & Values Early"
          accent={IEFE.emerald}
          steps={[
            {
              label: "Clear Role Ownership",
              sub: "Separate tech, sales & UX decision owners",
              clipart: "shared_assets/clipart/memo.svg",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              label: "Co-Founder Equity Vesting",
              sub: "4-year schedule with a 1-year cliff",
              clipart: "shared_assets/clipart/bank.svg",
              color: IEFE.amber,
              delaySec: 3.0,
            },
            {
              label: "Shared Core Values",
              sub: "Pair tech builders with business operators",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.emerald,
              delaySec: 6.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_62.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="3Hs Team (Hacker + Hustler + Hipster) + 4-Yr Vesting (1-Yr Cliff)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
