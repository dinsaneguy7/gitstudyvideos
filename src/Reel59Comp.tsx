import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel59/cues_reel59.json";

export const Reel59Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(22.3);
  const s3 = secToFrame(43.675);
  const sOutro = secToFrame(75.625);
  const total = 2370;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 4.1" archetypeTag="INCORPORATION DUEL #59" accent={IEFE.amber} />
      <Audio src={staticFile("reel59/vo_reel59.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="COMPANY ACT 2063 // OCR TRIPURESHWOR"
          headline="Startup Without OCR = Bike Without Plates!"
          subline="Every Nepali startup registers at Office of Company Registrar first."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/bank.svg"
          secondaryClipart="shared_assets/clipart/clipboard.svg"
          gifSrc="shared_assets/gifs_extra/react_04.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }, { label: "Pathao", color: IEFE.red }]}
          trapText="Exam Trap: OCR creates the entity BEFORE IRD issues PAN!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <SplitArenaStage
          badge="PVT. LTD. VS. PUBLIC LTD."
          title="Choose Your Legal Structure"
          leftTitle="PRIVATE LTD."
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/shield.svg"
          leftPoints={["1\u2013101 shareholders", "No public shares", "Limited liability jacket"]}
          rightTitle="PUBLIC LTD."
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/factory.svg"
          rightPoints={["7+ founders", "NPR 1 Crore+ capital", "Can launch IPO"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_08.gif"
          bottomTip="99% of tech startups pick Pvt. Ltd. for limited liability!"
          brands={[{ label: "Ncell", color: IEFE.violet }, { label: "Khalti", color: IEFE.cyan }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <PipelineFlowStage
          badge="4-STEP OCR INCORPORATION FLOW"
          title="From Name Check to Certificate"
          accent={IEFE.amber}
          steps={[{ label: "Reserve Name Online", sub: "Check uniqueness on OCR portal", clipart: "shared_assets/clipart/magnifying_glass_tilted_left.svg", color: IEFE.amber, delaySec: 0.0 }, { label: "Submit MOA & AOA", sub: "Memorandum & Articles of Association", clipart: "shared_assets/clipart/memo.svg", color: IEFE.cyan, delaySec: 7.1 }, { label: "Pay Capital Fees", sub: "Fee scales with authorized capital", clipart: "shared_assets/clipart/coin.svg", color: IEFE.violet, delaySec: 14.2 }, { label: "Get Certificate", sub: "Official Certificate of Incorporation", clipart: "shared_assets/clipart/check_mark_button.svg", color: IEFE.emerald, delaySec: 21.3 }]}
          gifSrc="shared_assets/gifs_extra/react_14.gif"
          brands={[{ label: "WorldLink", color: IEFE.cyan }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Company Act 2063 (OCR): Pvt Ltd vs Public Ltd + 4-Step Flow" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
