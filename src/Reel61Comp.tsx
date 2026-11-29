import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel61/cues_reel61.json";

export const Reel61Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(19.275);
  const s3 = secToFrame(47.875);
  const sOutro = secToFrame(60.962);
  const total = 1950;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 4.2" archetypeTag="IPR SHIELD #61" accent={IEFE.emerald} />
      <Audio src={staticFile("reel61/vo_reel61.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="PATENT, DESIGN & TRADEMARK ACT 2022"
          headline="Protect Your Tech Before Rivals Clone It!"
          subline="Administered by Nepal's Department of Industry (DOI)."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/light_bulb.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_11.gif"
          brands={[{ label: "Apple", color: IEFE.chalk }, { label: "Tesla", color: IEFE.red }]}
          trapText="Raw ideas or math formulas CANNOT be patented!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="PDTA 2022 // 5-MARK COMPARISON"
          title="Patent vs. Industrial Design"
          leftTitle="PATENT (TECH)"
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/gear.svg"
          leftPoints={["New technical invention", "7 yrs + 2 renewals = 21 yrs", "Must be industrially applicable"]}
          rightTitle="DESIGN (LOOK)"
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/mobile_phone.svg"
          rightPoints={["Visual shape / appearance", "5 yrs + 2 renewals = 15 yrs", "POS terminal / hardware body"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_16.gif"
          bottomTip="Patent = How it works | Design = How it looks!"
          brands={[{ label: "Figma", color: IEFE.red }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="MAX PROTECTION TIMELINE (YEARS)"
          title="Exclusive IP Monopoly Duration"
          accent={IEFE.emerald}
          bars={[{ label: "Patent (7y × 3)", valueLabel: "21 Years Max", pct: 100, color: IEFE.emerald, clipart: "shared_assets/clipart/gear.svg", delaySec: 0.0 }, { label: "Industrial Design (5y × 3)", valueLabel: "15 Years Max", pct: 71, color: IEFE.cyan, clipart: "shared_assets/clipart/laptop.svg", delaySec: 1.4 }, { label: "Unregistered Idea", valueLabel: "0 Years (Zero)", pct: 5, color: IEFE.red, clipart: "shared_assets/clipart/warning.svg", delaySec: 2.8 }]}
          formula="DOI Registration = Legal Monopoly Against Copycats"
          gifSrc="shared_assets/gifs_extra/react_30.gif"
          brands={[{ label: "Google", color: IEFE.cyan }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="PDTA 2022: Patent (How It Works, 21y) vs Design (How It Looks, 15y)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
