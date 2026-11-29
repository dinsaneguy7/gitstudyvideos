import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel96/cues_reel96.json";

export const Reel96Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(9.775);
  const sOutro = secToFrame(30.712);
  const total = 1050;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 5.4" archetypeTag="CASE: MAKEMYTRIP 2 #96" accent={IEFE.emerald} />
      <Audio src={staticFile("reel96/vo_reel96.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CASE PART 2 // GROWTH ENGINE"
          headline="How MakeMyTrip Beat Brick-and-Mortar Agents"
          subline="Mobile-first UX, route SEO & bundled cross-selling."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/mobile_phone.svg"
          secondaryClipart="shared_assets/clipart/chart_increasing.svg"
          gifSrc="shared_assets/gifs_extra/react_37.gif"
          brands={[]}
          
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={sOutro - s2}>
        <PipelineFlowStage
          badge="4 GROWTH LEVERS"
          title="SEO → Cashback → App → CRM Repeat"
          accent={IEFE.emerald}
          steps={[{ label: "Route SEO", sub: "Rank #1 for every flight & hotel search", clipart: "shared_assets/clipart/magnifying_glass_tilted_left.svg", color: IEFE.cyan, delaySec: 0.0 }, { label: "Festive Cashback", sub: "Penetration offers to shift cash buyers online", clipart: "shared_assets/clipart/coin.svg", color: IEFE.amber, delaySec: 4.65 }, { label: "Flight + Hotel + Cab", sub: "Bundling raises Average Order Value", clipart: "shared_assets/clipart/shopping_cart.svg", color: IEFE.emerald, delaySec: 9.31 }, { label: "CRM Push Alerts", sub: "Repeat bookings without paying ad networks twice", clipart: "shared_assets/clipart/megaphone.svg", color: IEFE.violet, delaySec: 13.96 }]}
          gifSrc="shared_assets/gifs_extra/react_58.gif"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="MakeMyTrip Growth: Route SEO + Festive Cashback + Mobile App Bundling" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
