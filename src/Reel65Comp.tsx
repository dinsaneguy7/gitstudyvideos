import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel65/cues_reel65.json";

export const Reel65Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(10.488);
  const s3 = secToFrame(33.1);
  const sOutro = secToFrame(54.8);
  const total = 1770;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 4.3" archetypeTag="SECTOR REGULATORS #65" accent={IEFE.cyan} />
      <Audio src={staticFile("reel65/vo_reel65.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_synth.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="SECTORAL LICENSES // PRIOR APPROVAL"
          headline="Fintech & Telecom Need Regulator Approval First!"
          subline="Cannot collect a single rupee in fintech without NRB license."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/locked.svg"
          secondaryClipart="shared_assets/clipart/shield.svg"
          gifSrc="shared_assets/gifs_extra/react_29.gif"
          brands={[{ label: "NRB", color: IEFE.cyan }, { label: "eSewa", color: IEFE.emerald }]}
          trapText="General e-commerce != regulated fintech/ISP licensing!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="NEPAL SECTOR REGULATORS"
          title="Match Sector to Regulator"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/credit_card.svg", label: "NRB (PSP/PSO)", sub: "eSewa, Khalti & Fonepay", color: IEFE.emerald, delaySec: 0.0 }, { src: "shared_assets/clipart/globe_showing_asia_australia.svg", label: "NTA", sub: "WorldLink & Ncell ISPs", color: IEFE.cyan, delaySec: 5.02 }, { src: "shared_assets/clipart/shield.svg", label: "Privacy Act 2075", sub: "HealthTech & EdTech consent", color: IEFE.violet, delaySec: 10.05 }, { src: "shared_assets/clipart/check_mark_button.svg", label: "ETA 2063", sub: "Digital records & security", color: IEFE.amber, delaySec: 15.07 }]}
          gifSrc="shared_assets/gifs_extra/react_31.gif"
          footerText="Always cite NRB PSP vs PSO distinction!"
          brands={[{ label: "Khalti", color: IEFE.violet }, { label: "Fonepay", color: IEFE.red }, { label: "WorldLink", color: IEFE.cyan }, { label: "Ncell", color: IEFE.amber }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="NRB FINTECH LICENSES"
          title="PSP vs. PSO in Nepal"
          leftTitle="PSP (WALLETS)"
          leftColor={IEFE.emerald}
          leftClipart="shared_assets/clipart/mobile_phone.svg"
          leftPoints={["Payment Service Provider", "Consumer digital wallets", "eSewa & Khalti"]}
          rightTitle="PSO (SWITCHES)"
          rightColor={IEFE.red}
          rightClipart="shared_assets/clipart/gear.svg"
          rightPoints={["Payment System Operator", "Interbank QR & rails", "Fonepay / NCHL"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_35.gif"
          bottomTip="Prior NRB approval is mandatory before launch!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Regulated Sectors Need Prior Approval: NRB (Fintech), NTA (ISP)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
