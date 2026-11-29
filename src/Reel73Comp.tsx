import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel73/cues_reel73.json";

export const Reel73Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(24.275);
  const sOutro = secToFrame(56.837);
  const total = 1830;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 UNIT 4" archetypeTag="UNIT 4 MASTER MAP #73" accent={IEFE.amber} />
      <Audio src={staticFile("reel73/vo_reel73.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="UNIT 4 REVISION // 60-SECOND CHEAT SHEET"
          headline="5 Nepali Acts for 10/10 Exam Marks!"
          subline="Lock in every Act name, year, authority, and case study."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/trophy.svg"
          secondaryClipart="shared_assets/clipart/balance_scale.svg"
          gifSrc="shared_assets/gifs_extra/react_43.gif"
          brands={[{ label: "Pathao", color: IEFE.red }, { label: "eSewa", color: IEFE.emerald }]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="THE 5 EXAM-VERIFIED ACTS"
          title="Unit 4 Master Blueprint"
          accent={IEFE.amber}
          tiles={[{ src: "shared_assets/clipart/bank.svg", label: "Company Act 2063", sub: "OCR incorporation & liability", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/laptop.svg", label: "ETA 2063", sub: "E-contracts & cybercrime", color: IEFE.cyan, delaySec: 5.01 }, { src: "shared_assets/clipart/shield.svg", label: "PDTA 2022 & 2059", sub: "Patent, Design, TM & Code", color: IEFE.violet, delaySec: 10.02 }, { src: "shared_assets/clipart/coin.svg", label: "PAN / VAT / TDS", sub: "IRD Day 1 + 13% + Withholding", color: IEFE.emerald, delaySec: 15.03 }, { src: "shared_assets/clipart/handshake.svg", label: "Labor Act 2074", sub: "Contracts, 6m prob, 31% SSF", color: IEFE.red, delaySec: 20.04 }, { src: "shared_assets/clipart/bus.svg", label: "Nepal Cases", sub: "Pathao (2049) & eSewa (NRB)", color: IEFE.amber, delaySec: 25.05 }]}
          gifSrc="shared_assets/gifs_extra/react_45.gif"
          footerText="Cite exact Act + Year + Nepal Case = 10/10!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="5 Acts: Company 2063, ETA 2063, PDTA 2022 + Copyright 2059, Tax, Labor 2074" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
