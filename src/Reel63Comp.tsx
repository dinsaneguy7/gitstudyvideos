import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel63/cues_reel63.json";

export const Reel63Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(13.8);
  const s3 = secToFrame(38.188);
  const sOutro = secToFrame(54.925);
  const total = 1755;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 4.2" archetypeTag="LICENSE AUDIT #63" accent={IEFE.red} />
      <Audio src={staticFile("reel63/vo_reel63.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/COMType_Typewriter_Space_Key_Typewriter_05_344_Audio_Antiques_-_Typewriter.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="SOFTWARE LICENSING // LEGAL BOMB"
          headline="One Wrong GitHub Package Can Force Open-Source!"
          subline="Audit open-source dependencies before shipping commercial SaaS."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/warning.svg"
          secondaryClipart="shared_assets/clipart/locked.svg"
          gifSrc="shared_assets/gifs_extra/react_05.gif"
          brands={[{ label: "GitHub", color: IEFE.chalk }, { label: "Vercel", color: IEFE.cyan }]}
          trapText="GPL is viral: ship GPL code → must open-source your edits!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="OPEN SOURCE VS. PROPRIETARY"
          title="Permissive vs. Copyleft Licenses"
          leftTitle="PERMISSIVE (MIT / APACHE)"
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/check_mark_button.svg"
          leftPoints={["Use & sell in closed SaaS", "Just keep copyright notice", "Startup-friendly default"]}
          rightTitle="COPYLEFT (GPL)"
          rightColor={IEFE.red}
          rightClipart="shared_assets/clipart/cross_mark.svg"
          rightPoints={["Viral share-alike rule", "Must publish modified code", "Risky for closed SaaS"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_10.gif"
          bottomTip="Proprietary (Windows/Adobe) = Closed code + paid seats."
          brands={[{ label: "AWS", color: IEFE.amber }, { label: "Azure", color: IEFE.cyan }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="STARTUP LICENSE HYGIENE"
          title="3-Step Dependency Audit"
          accent={IEFE.red}
          steps={[{ label: "Pick MIT / Apache 2.0", sub: "Safe for commercial closed-source apps", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 0.0 }, { label: "Flag GPL Packages", sub: "Isolate or replace viral copyleft libraries", clipart: "shared_assets/clipart/warning.svg", color: IEFE.red, delaySec: 4.78 }, { label: "Keep Attribution File", sub: "Include NOTICE / LICENSE in app about page", clipart: "shared_assets/clipart/clipboard.svg", color: IEFE.cyan, delaySec: 9.56 }]}
          gifSrc="shared_assets/gifs_extra/react_15.gif"
          brands={[{ label: "Slack", color: IEFE.violet }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Permissive (MIT/Apache) = Safe for SaaS | Copyleft (GPL) = Viral" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
