import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel68/cues_reel68.json";

export const Reel68Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(15.312);
  const s3 = secToFrame(34.587);
  const sOutro = secToFrame(51.975);
  const total = 1680;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 4.4" archetypeTag="LABOR ACT 2074 #68" accent={IEFE.red} />
      <Audio src={staticFile("reel68/vo_reel68.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="LABOR ACT 2074 // NO HEADCOUNT EXEMPTION"
          headline="Handshake Hiring Can Wipe Out Your Seed Round!"
          subline="Labor Act 2074 applies from your very first employee."
          accent={IEFE.red}
          heroClipart="shared_assets/clipart/handshake.svg"
          secondaryClipart="shared_assets/clipart/balance_scale.svg"
          gifSrc="shared_assets/gifs_extra/react_13.gif"
          brands={[]}
          trapText="Exam Trap: Even a 2-person IT startup MUST issue written contracts!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="CORE LABOR ACT 2074 RULES"
          title="4 Non-Negotiables for Startups"
          accent={IEFE.red}
          tiles={[{ src: "shared_assets/clipart/memo.svg", label: "Written Contract", sub: "Role, pay & benefits Day 1", color: IEFE.amber, delaySec: 0.0 }, { src: "shared_assets/clipart/stopwatch.svg", label: "6-Month Max", sub: "Maximum probation period", color: IEFE.red, delaySec: 4.28 }, { src: "shared_assets/clipart/alarm_clock.svg", label: "8h / 48h Week", sub: "1.5× overtime pay rate", color: IEFE.cyan, delaySec: 8.57 }, { src: "shared_assets/clipart/trophy.svg", label: "Paid Leave", sub: "Annual, sick & Dashain bonus", color: IEFE.emerald, delaySec: 12.85 }]}
          gifSrc="shared_assets/gifs_extra/react_23.gif"
          footerText="Cite 6-month probation & 1.5× overtime in exams!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="INFORMAL VS. COMPLIANT"
          title="Why Written Contracts Protect Founders"
          leftTitle="HANDSHAKE HIRING"
          leftColor={IEFE.red}
          leftClipart="shared_assets/clipart/warning.svg"
          leftPoints={["No IP assignment clause", "Labor Office dispute risk", "Fails VC due diligence"]}
          rightTitle="LABOR ACT COMPLIANT"
          rightColor={IEFE.emerald}
          rightClipart="shared_assets/clipart/shield.svg"
          rightPoints={["Clear KPIs & IP ownership", "6-month probation terms", "Investor-ready HR files"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_28.gif"
          bottomTip="Written appointment letters protect BOTH staff and founders!"
          brands={[]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Labor Act 2074 Applies From Employee #1 (6m Probation, 48h/wk, 1.5x OT)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.red} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
