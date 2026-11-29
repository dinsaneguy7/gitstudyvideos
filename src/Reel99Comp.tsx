import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel99/cues_reel99.json";

export const Reel99Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(8.475);
  const s3 = secToFrame(26.075);
  const sOutro = secToFrame(40.0);
  const total = 1305;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="MODERN LEADERSHIP #99" accent={IEFE.cyan} />
      <Audio src={staticFile("reel99/vo_reel99.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="TRANSFORMATIONAL VS. SERVANT"
          headline="All-Nighters Out of Passion vs. Clocking Out at 5!"
          subline="Modern startup leaders inspire mission and clear blockers."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/rocket.svg"
          secondaryClipart="shared_assets/clipart/gear.svg"
          gifSrc="shared_assets/gifs_extra/react_15.gif"
          brands={[
            { label: "Transformational", color: IEFE.violet },
            { label: "Servant", color: IEFE.emerald },
            { label: "Situational", color: IEFE.cyan },
          ]}
          trapText="Vision + Blocker Removal = High-Passion Startup Culture"
          trapDelaySec={2.5}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="MODERN STARTUP LEADERSHIP"
          title="Transformational vs. Servant Leadership"
          leftTitle="TRANSFORMATIONAL"
          leftColor={IEFE.violet}
          leftClipart="shared_assets/clipart/globe_showing_asia_australia.svg"
          leftPoints={[
            "Inspires bold, meaningful mission",
            "Routine code -> Nepal impact",
            "Ignites intrinsic passion",
          ]}
          rightTitle="SERVANT LEADER"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/shield.svg"
          rightPoints={[
            "Flips org chart upside down",
            "Clears dev blockers fast",
            "Protects focus & coaches",
          ]}
          rightDelaySec={7.9}
          gifSrc="shared_assets/gifs_extra/react_52.gif"
          bottomTip="Cite Transformational (vision) & Servant (blocker-removal)!"
          brands={[
            { label: "eSewa", color: IEFE.emerald },
            { label: "Pathao", color: IEFE.red },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="SITUATIONAL LEADERSHIP"
          title="Blend All Styles as Your Team Grows"
          accent={IEFE.cyan}
          steps={[
            {
              label: "Directing Newcomers",
              sub: "Clear instructions & close guidance on day one",
              clipart: "shared_assets/clipart/pushpin.svg",
              color: IEFE.amber,
              delaySec: 0.0,
            },
            {
              label: "Coaching Learners",
              sub: "Two-way feedback & removing technical blockers",
              clipart: "shared_assets/clipart/clipboard.svg",
              color: IEFE.cyan,
              delaySec: 2.2,
            },
            {
              label: "Delegating to Experts",
              sub: "Full autonomy on architecture & shipping",
              clipart: "shared_assets/clipart/check_mark_button.svg",
              color: IEFE.emerald,
              delaySec: 4.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_56.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Transformational (Vision) + Servant (Blocker-Removal) + Situational Fit" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
