import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel62/cues_reel62.json";

export const Reel62Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(14.062);
  const s3 = secToFrame(30.538);
  const sOutro = secToFrame(58.05);
  const total = 1860;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.violet} />
      <IefeOwlBug topicTag="IEFE // IT248 4.2" archetypeTag="BRAND VS CODE #62" accent={IEFE.violet} />
      <Audio src={staticFile("reel62/vo_reel62.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="TRADEMARK VS. COPYRIGHT"
          headline="Logo vs. Source Code: Two Different Laws!"
          subline="Pathao's logo and Pathao's code use separate Nepali acts."
          accent={IEFE.violet}
          heroClipart="shared_assets/clipart/pushpin.svg"
          secondaryClipart="shared_assets/clipart/laptop.svg"
          gifSrc="shared_assets/gifs_extra/react_27.gif"
          brands={[{ label: "Pathao", color: IEFE.red }, { label: "eSewa", color: IEFE.emerald }]}
          trapText="Never mix up PDTA 2022 (Trademark) with Copyright Act 2059!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="SIDE-BY-SIDE IP PROTECTION"
          title="Brand Identity vs. Creative Code"
          leftTitle="TRADEMARK (PDTA 2022)"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/trophy.svg"
          leftPoints={["Names, logos, slogans", "7 yrs (renewable forever!)", "eSewa / Khalti badges"]}
          rightTitle="COPYRIGHT (ACT 2059)"
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/file_folder.svg"
          rightPoints={["Source code, UI, docs", "Automatic on creation", "Life + 50 years"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_33.gif"
          bottomTip="Optional Copyright Registrar filing gives strong court proof."
          brands={[{ label: "Khalti", color: IEFE.violet }, { label: "GitHub", color: IEFE.chalk }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <ClipartMatrixStage
          badge="QUICK EXAM MAPPING"
          title="Match the Asset to the Right Law"
          accent={IEFE.violet}
          tiles={[{ src: "shared_assets/clipart/megaphone.svg", label: "Brand Name", sub: "Trademark (PDTA 2022)", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/laptop.svg", label: "App Code", sub: "Copyright Act 2059", color: IEFE.cyan, delaySec: 6.11 }, { src: "shared_assets/clipart/gear.svg", label: "Invention", sub: "Patent (PDTA 2022)", color: IEFE.emerald, delaySec: 12.23 }, { src: "shared_assets/clipart/mobile_phone.svg", label: "Device Shape", sub: "Design (PDTA 2022)", color: IEFE.violet, delaySec: 18.34 }]}
          gifSrc="shared_assets/gifs_extra/react_36.gif"
          footerText="Cite exact act + duration for full 5/5 marks!"
          brands={[{ label: "Daraz", color: IEFE.amber }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Trademark (PDTA 2022) = Brand/Logo | Copyright Act 2059 = Code/UI" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.violet} />
      <IefeProgressBar accent={IEFE.violet} />
    </AbsoluteFill>
  );
};
