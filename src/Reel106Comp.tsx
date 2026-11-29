import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel106/cues_reel106.json";

export const Reel106Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.363);
  const s3 = secToFrame(26.512);
  const sOutro = secToFrame(41.0);
  const total = 1350;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 6.2" archetypeTag="NETWORKING MATRIX #106" accent={IEFE.cyan} />
      <Audio src={staticFile("reel106/vo_reel106.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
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
          badge="STARTUP NETWORKING // TOPIC 6.2"
          headline="Cold Resumes Lose. Networks Win!"
          subline="Your co-founder, first angel check, or B2B client comes from your network."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/handshake.svg"
          secondaryClipart="shared_assets/clipart/rocket.svg"
          gifSrc="shared_assets/gifs_extra/react_18.gif"
          brands={[
            { label: "GitHub", color: IEFE.cyan },
            { label: "Idea Studio", color: IEFE.amber },
            { label: "King's College", color: IEFE.emerald },
          ]}
          trapText="Don't just cold-apply online—build warm bridges!"
          trapDelaySec={4.2}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="STRATEGIES 1 TO 3 // SHOW UP & BUILD"
          title="Where Founders Meet Allies"
          accent={IEFE.cyan}
          tiles={[
            {
              src: "shared_assets/clipart/light_bulb.svg",
              label: "1. Incubators",
              sub: "Idea Studio & King's College hubs",
              color: IEFE.amber,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/trophy.svg",
              label: "2. Hackathons",
              sub: "Demo days & local tech meetups",
              color: IEFE.cyan,
              delaySec: 8.4,
            },
            {
              src: "shared_assets/clipart/laptop.svg",
              label: "3. Build in Public",
              sub: "Ship updates on LinkedIn & GitHub",
              color: IEFE.emerald,
              delaySec: 13.3,
            },
            {
              src: "shared_assets/clipart/globe_showing_asia_australia.svg",
              label: "Ecosystem Reach",
              sub: "Turn code into visible proof",
              color: IEFE.violet,
              delaySec: 14.5,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_44.gif"
          footerText="Visibility attracts mentors, talent, and early adopters."
          brands={[
            { label: "GitHub", color: IEFE.cyan },
            { label: "Vercel", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="STRATEGIES 4 TO 6 // CONVERT TIES"
          title="Turn Acquaintances Into Champions"
          accent={IEFE.emerald}
          steps={[
            {
              label: "4. Leverage Weak Ties",
              sub: "Acquaintances bridge you to new industries",
              clipart: "shared_assets/clipart/bus.svg",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              label: "5. Give Value First",
              sub: "Share intros or feedback before asking favors",
              clipart: "shared_assets/clipart/package.svg",
              color: IEFE.amber,
              delaySec: 5.7,
            },
            {
              label: "6. 24-Hour Follow-Up",
              sub: "Send a crisp summary while memory is fresh",
              clipart: "shared_assets/clipart/alarm_clock.svg",
              color: IEFE.emerald,
              delaySec: 9.75,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_52.gif"
          brands={[
            { label: "Slack", color: IEFE.violet },
            { label: "eSewa", color: IEFE.emerald },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="6 Networking Moves: Incubators, Hackathons, Build Public, Weak Ties, Give First, 24h Follow-Up"
          topicTag="IEFE // IT248 UNIT 6.2"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
