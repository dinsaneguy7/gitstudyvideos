import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel64/cues_reel64.json";

export const Reel64Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.387);
  const s3 = secToFrame(26.8);
  const sOutro = secToFrame(49.175);
  const total = 1605;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 4.3" archetypeTag="PERMIT LADDER #64" accent={IEFE.amber} />
      <Audio src={staticFile("reel64/vo_reel64.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="LICENSING & PERMITS // NO CHAMPAGNE YET"
          headline="OCR Alone Won't Let You Rent an Office!"
          subline="Startups need central, local, and industrial/FDI permits."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/clipboard.svg"
          secondaryClipart="shared_assets/clipart/bank.svg"
          gifSrc="shared_assets/gifs_extra/react_06.gif"
          brands={[{ label: "Foodmandu", color: IEFE.red }]}
          trapText="Ward Office registration is required for leases & bank accounts!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="3-TIER PERMIT LADDER"
          title="Central → Local → Industrial/FDI"
          accent={IEFE.amber}
          steps={[{ label: "OCR Company Registration", sub: "Legal birth of Pvt. Ltd. under Act 2063", clipart: "shared_assets/clipart/bank.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Ward Office Permit", sub: "Local municipality business registration", clipart: "shared_assets/clipart/pushpin.svg", color: IEFE.cyan, delaySec: 4.98 }, { label: "DOI / CSI / FITTA 2075", sub: "Hardware manufacturing & Foreign Direct Investment", clipart: "shared_assets/clipart/factory.svg", color: IEFE.emerald, delaySec: 9.95 }]}
          gifSrc="shared_assets/gifs_extra/react_20.gif"
          brands={[{ label: "Daraz", color: IEFE.amber }, { label: "Pathao", color: IEFE.emerald }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <ClipartMatrixStage
          badge="AUTHORITY CHEAT SHEET"
          title="Which Office Approves What?"
          accent={IEFE.amber}
          tiles={[{ src: "shared_assets/clipart/briefcase.svg", label: "OCR", sub: "Company Incorporation", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/globe_showing_asia_australia.svg", label: "Ward Office", sub: "Local Operating Permit", color: IEFE.cyan, delaySec: 4.97 }, { src: "shared_assets/clipart/factory.svg", label: "DOI / CSI", sub: "Industry & FITTA FDI", color: IEFE.emerald, delaySec: 9.94 }, { src: "shared_assets/clipart/coin.svg", label: "IRD", sub: "PAN & VAT Tax ID", color: IEFE.violet, delaySec: 14.92 }]}
          gifSrc="shared_assets/gifs_extra/react_24.gif"
          footerText="Pair OCR + Ward + DOI/FITTA for 5/5 marks!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="OCR (Central) -> Ward Office (Local) -> DOI / FITTA 2075 (FDI)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
