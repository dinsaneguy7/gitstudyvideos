import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage } from "./IefeStagePrimitives";
import cues from "../public/reel108/cues_reel108.json";

export const Reel108Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(6.825);
  const s3 = secToFrame(22.538);
  const sOutro = secToFrame(47.362);
  const total = 1545;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 6.3" archetypeTag="NEPAL 1% CSR LAW #108" accent={IEFE.emerald} />
      <Audio src={staticFile("reel108/vo_reel108.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.075} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/A4_Printing_Paper_Rattle_Page_Turn_Tail.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.4} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="INDUSTRIAL ENTERPRISES ACT 2076 // NEPAL"
          headline="CSR in Nepal Is Literally the Law!"
          subline="Not optional good karma—large industries face a mandatory statutory rule."
          accent={IEFE.emerald}
          heroClipart="shared_assets/clipart/bank.svg"
          secondaryClipart="shared_assets/clipart/memo.svg"
          gifSrc="shared_assets/gifs_extra/react_10.gif"
          brands={[
            { label: "NRB", color: IEFE.amber },
            { label: "Ncell", color: IEFE.violet },
          ]}
          trapText="Mandatory 1% of Annual Net Profit!"
          trapDelaySec={3.0}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <MetricBarsStage
          badge="STATUTORY RULE // IEA 2076"
          title="Who Must Allocate 1% CSR?"
          accent={IEFE.emerald}
          bars={[
            {
              label: "Annual Turnover Threshold",
              valueLabel: "> NPR 15 Crore",
              pct: 90,
              color: IEFE.amber,
              clipart: "shared_assets/clipart/bar_chart.svg",
              delaySec: 0.0,
            },
            {
              label: "Medium & Large Industries",
              valueLabel: "Mandatory Tier",
              pct: 78,
              color: IEFE.cyan,
              clipart: "shared_assets/clipart/factory.svg",
              delaySec: 4.5,
            },
            {
              label: "Minimum CSR Allocation",
              valueLabel: "1% Net Profit / Yr",
              pct: 100,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/coin.svg",
              delaySec: 9.0,
            },
          ]}
          formula="RULE: Industrial Enterprises Act 2076 -> >= 1% Net Profit"
          gifSrc="shared_assets/gifs_extra/react_30.gif"
          brands={[
            { label: "WorldLink", color: IEFE.cyan },
            { label: "Daraz", color: IEFE.amber },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <ClipartMatrixStage
          badge="PERMITTED CSR AREAS + STARTUP GOODWILL"
          title="Where 1% CSR Funds Go"
          accent={IEFE.cyan}
          tiles={[
            {
              src: "shared_assets/clipart/laptop.svg",
              label: "Rural E-Literacy",
              sub: "Free coding bootcamps & digital skills",
              color: IEFE.cyan,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/shield.svg",
              label: "Disaster Relief",
              sub: "Emergency community resilience",
              color: IEFE.red,
              delaySec: 2.5,
            },
            {
              src: "shared_assets/clipart/globe_showing_asia_australia.svg",
              label: "Environment",
              sub: "Conservation & clean energy drives",
              color: IEFE.emerald,
              delaySec: 5.0,
            },
            {
              src: "shared_assets/clipart/check_mark_button.svg",
              label: "Health & Education",
              sub: "Community schools & clinics",
              color: IEFE.amber,
              delaySec: 9.7,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_49.gif"
          footerText="Exam Gold: Cite IEA 2076 + >NPR 15 Cr + 1% Net Profit!"
          brands={[
            { label: "eSewa", color: IEFE.emerald },
            { label: "Khalti", color: IEFE.violet },
          ]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard
          takeaway="IEA 2076: Medium/Large/>NPR 15 Cr Firms -> 1% Net Profit to CSR"
          topicTag="IEFE // IT248 UNIT 6.3"
        />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
