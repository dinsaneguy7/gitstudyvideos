import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel97/cues_reel97.json";

export const Reel97Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(8.363);
  const sOutro = secToFrame(34.425);
  const total = 1155;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 UNIT 5" archetypeTag="UNIT 5 MASTER MAP #97" accent={IEFE.amber} />
      <Audio src={staticFile("reel97/vo_reel97.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Arp_Reveal_Down_Long.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE PART 3 & UNIT 5 BLUEPRINT"
          headline="Connect MakeMyTrip to Every Unit 5 Pillar!"
          subline="Acquired Goibibo & RedBus to dominate supply & cut CAC."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/trophy.svg"
          secondaryClipart="shared_assets/clipart/bar_chart.svg"
          gifSrc="shared_assets/gifs_extra/react_41.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <ClipartMatrixStage
          badge="10-MARK UNIT 5 MASTER MAP"
          title="Finance + Marketing + CRM Connected"
          accent={IEFE.amber}
          tiles={[{ src: "shared_assets/clipart/bank.svg", label: "VC & Runway", sub: "Funding ladder + ZBB + Cash", color: IEFE.emerald, delaySec: 0.0 }, { src: "shared_assets/clipart/abacus.svg", label: "3 Statements", sub: "P&L, Balance Sheet, Cash Flow", color: IEFE.cyan, delaySec: 5.79 }, { src: "shared_assets/clipart/megaphone.svg", label: "STP + 7Ps + SEO", sub: "Organic + Paid ROAS + PLG", color: IEFE.amber, delaySec: 11.58 }, { src: "shared_assets/clipart/handshake.svg", label: "CRM & Brand", sub: "NPS, Churn & Brand Equity", color: IEFE.violet, delaySec: 17.37 }]}
          gifSrc="shared_assets/gifs_extra/react_59.gif"
          footerText="Cite MakeMyTrip + Formulas for 10/10!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="MakeMyTrip (Goibibo/RedBus) + Unit 5 Blueprint: Finance + STP/7Ps + CRM" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
