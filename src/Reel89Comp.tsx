import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel89/cues_reel89.json";

export const Reel89Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(21.6);
  const sOutro = secToFrame(39.775);
  const total = 1320;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 5.3" archetypeTag="B2B CONSULTATIVE #89" accent={IEFE.amber} />
      <Audio src={staticFile("reel89/vo_reel89.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="B2B CONSULTATIVE SALES // HIGH TICKET"
          headline="Selling a 5-Lakh Hospital ERP Isn't 1-Click!"
          subline="Diagnose buyer pain before pitching a single feature."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/briefcase.svg"
          secondaryClipart="shared_assets/clipart/handshake.svg"
          gifSrc="shared_assets/gifs_extra/react_08.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="5-STAGE B2B SALES PIPELINE"
          title="High Contract Value, Longer Cycle"
          accent={IEFE.amber}
          steps={[{ label: "Lead & Discovery Call", sub: "Quantify hours/money wasted weekly", clipart: "shared_assets/clipart/magnifying_glass_tilted_left.svg", color: IEFE.cyan, delaySec: 0.0 }, { label: "Tailored Live Demo", sub: "Show exact workflow solving their pain", clipart: "shared_assets/clipart/laptop.svg", color: IEFE.amber, delaySec: 4.04 }, { label: "Proposal & Negotiation", sub: "ROI case + SLA terms", clipart: "shared_assets/clipart/memo.svg", color: IEFE.violet, delaySec: 8.08 }, { label: "Close & Account Onboard", sub: "Dedicated manager ensures adoption", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 12.12 }]}
          gifSrc="shared_assets/gifs_extra/react_51.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="B2B Sales: Lead -> Discovery -> Live Demo -> Proposal -> Close & Onboard" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
