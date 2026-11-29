import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage, PipelineFlowStage, SplitArenaStage } from "./IefeStagePrimitives";
import cues from "../public/reel60/cues_reel60.json";

export const Reel60Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(16.488);
  const s3 = secToFrame(39.225);
  const sOutro = secToFrame(72.638);
  const total = 2310;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 4.1" archetypeTag="CYBER LAW AUDIT #60" accent={IEFE.cyan} />
      <Audio src={staticFile("reel60/vo_reel60.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />
      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/UIClick_UI_Button_Analog_Vintage_Double_Click_Neutral_Dry_Press_11_ESM_BG.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="ELECTRONIC TRANSACTIONS ACT 2063"
          headline="Why Email Contracts Hold Up in Court"
          subline="ETA 2063 gives digital records & signatures full legal validity."
          accent={IEFE.cyan}
          heroClipart="shared_assets/clipart/laptop.svg"
          secondaryClipart="shared_assets/clipart/balance_scale.svg"
          gifSrc="shared_assets/gifs_extra/react_19.gif"
          brands={[{ label: "eSewa", color: IEFE.emerald }, { label: "Daraz", color: IEFE.amber }]}
          trapText="Digital click = wet ink signature under ETA 2063!"
        />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="4 PILLARS OF ETA 2063"
          title="What ETA 2063 Actually Covers"
          accent={IEFE.cyan}
          tiles={[{ src: "shared_assets/clipart/check_mark_button.svg", label: "E-Contracts", sub: "Legal digital invoices & T&Cs", color: IEFE.emerald, delaySec: 0.0 }, { src: "shared_assets/clipart/locked.svg", label: "Certifying Body", sub: "Controller of Certification licenses", color: IEFE.cyan, delaySec: 5.05 }, { src: "shared_assets/clipart/warning.svg", label: "Cybercrimes", sub: "Hacking, phishing & data theft", color: IEFE.red, delaySec: 10.11 }, { src: "shared_assets/clipart/shield.svg", label: "Penalties", sub: "Fines & prison for cyber offenses", color: IEFE.amber, delaySec: 15.16 }]}
          gifSrc="shared_assets/gifs_extra/react_22.gif"
          footerText="Powers e-commerce & fintech trust across Nepal!"
          brands={[{ label: "Khalti", color: IEFE.violet }, { label: "Fonepay", color: IEFE.red }]}
        />
      </Sequence>
      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <SplitArenaStage
          badge="10-MARK EXAM CONTRAST"
          title="Company Act vs. ETA 2063"
          leftTitle="COMPANY ACT 2063"
          leftColor={IEFE.amber}
          leftClipart="shared_assets/clipart/briefcase.svg"
          leftPoints={["Forms the legal company", "Administered by OCR", "Shareholders & liability"]}
          rightTitle="ETA 2063"
          rightColor={IEFE.cyan}
          rightClipart="shared_assets/clipart/mobile_phone.svg"
          rightPoints={["Governs digital transactions", "Digital signatures & records", "Punishes cybercrime"]}
          rightDelaySec={2.5}
          gifSrc="shared_assets/gifs_extra/react_25.gif"
          bottomTip="Cite BOTH acts together in 10-mark IT legal answers!"
          brands={[{ label: "NRB", color: IEFE.cyan }]}
        />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="ETA 2063 = Legal E-Contracts, Digital Signatures & Cybercrime Law" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
