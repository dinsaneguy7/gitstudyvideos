import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { HeroVisualHookStage, MetricBarsStage, PipelineFlowStage } from "./IefeStagePrimitives";
import cues from "../public/reel107/cues_reel107.json";

export const Reel107Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(7.175);
  const s3 = secToFrame(27.125);
  const sOutro = secToFrame(40.038);
  const total = 1305;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 6.3" archetypeTag="CARROLL PYRAMID #107" accent={IEFE.amber} />
      <Audio src={staticFile("reel107/vo_reel107.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CORPORATE SOCIAL RESPONSIBILITY // TOPIC 6.3"
          headline="Profit Only, or Give Back Too?"
          subline="Archie Carroll's CSR Pyramid proves profit and purpose stack together."
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/money_bag.svg"
          secondaryClipart="shared_assets/clipart/balance_scale.svg"
          gifSrc="shared_assets/gifs_extra/react_54.gif"
          brands={[
            { label: "Ncell", color: IEFE.violet },
            { label: "WorldLink", color: IEFE.cyan },
          ]}
          trapText="Enter Corporate Social Responsibility (CSR)!"
          trapDelaySec={3.75}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <PipelineFlowStage
          badge="CARROLL'S 4-TIER CSR PYRAMID"
          title="Stacking From Base to Top"
          accent={IEFE.amber}
          steps={[
            {
              label: "Tier 1 (Base): Economic",
              sub: "Be profitable & sustainable so jobs survive",
              clipart: "shared_assets/clipart/chart_increasing.svg",
              color: IEFE.amber,
              delaySec: 0.0,
            },
            {
              label: "Tier 2: Legal",
              sub: "Obey Nepal's tax, labor & cyber laws",
              clipart: "shared_assets/clipart/shield.svg",
              color: IEFE.cyan,
              delaySec: 9.58,
            },
            {
              label: "Tier 3: Ethical",
              sub: "Be fair & transparent even when laws are silent",
              clipart: "shared_assets/clipart/handshake.svg",
              color: IEFE.violet,
              delaySec: 14.58,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_02.gif"
          brands={[{ label: "NRB", color: IEFE.amber, sub: "Compliance" }]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="TIER 4 + EXAM TIP"
          title="Philanthropic Peak & Pyramid Rule"
          accent={IEFE.emerald}
          bars={[
            {
              label: "4. Philanthropic (Top)",
              valueLabel: "Voluntary Uplift",
              pct: 62,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/trophy.svg",
              delaySec: 0.0,
            },
            {
              label: "3. Ethical Responsibility",
              valueLabel: "Fair & Transparent",
              pct: 75,
              color: IEFE.violet,
              clipart: "shared_assets/clipart/check_mark_button.svg",
              delaySec: 1.5,
            },
            {
              label: "2. Legal Compliance",
              valueLabel: "Tax, Labor, Cyber",
              pct: 88,
              color: IEFE.cyan,
              clipart: "shared_assets/clipart/memo.svg",
              delaySec: 3.0,
            },
            {
              label: "1. Economic Foundation",
              valueLabel: "Profitable Base",
              pct: 100,
              color: IEFE.amber,
              clipart: "shared_assets/clipart/coin.svg",
              delaySec: 4.5,
            },
          ]}
          formula="EXAM TIP: Profit is the foundation, NOT the enemy of CSR!"
          gifSrc="shared_assets/gifs_extra/react_67.gif"
          brands={[
            { label: "eSewa", color: IEFE.emerald },
            { label: "Daraz", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="Carroll's CSR Pyramid: Economic -> Legal -> Ethical -> Philanthropic"
          topicTag="IEFE // IT248 UNIT 6.3"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
