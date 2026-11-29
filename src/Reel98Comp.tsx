import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IEFE, IefeGridBg, IefeOutroCard, IefeOwlBug, IefeProgressBar, IefeSafeCaptions, secToFrame } from "./IefeChrome";
import { ClipartMatrixStage, HeroVisualHookStage, MetricBarsStage } from "./IefeStagePrimitives";
import cues from "../public/reel98/cues_reel98.json";

export const Reel98Comp: React.FC = () => {
  const s1 = 0;
  const s2 = secToFrame(13.8);
  const s3 = secToFrame(44.7);
  const sOutro = secToFrame(52.075);
  const total = 1680;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 6.1" archetypeTag="LEADERSHIP STYLES #98" accent={IEFE.amber} />
      <Audio src={staticFile("reel98/vo_reel98.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

      <Sequence from={s1} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Cartoon_Pops_Random_Sequence_Reverb.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={s3} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={sOutro} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Ting_Coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={s1} durationInFrames={s2 - s1}>
        <HeroVisualHookStage
          badge="CLASSIC LEADERSHIP STYLES"
          headline="Military General vs. Intern Democracy!"
          subline="Which leadership style actually works for a startup?"
          accent={IEFE.amber}
          heroClipart="shared_assets/clipart/megaphone.svg"
          secondaryClipart="shared_assets/clipart/handshake.svg"
          gifSrc="shared_assets/gifs_extra/react_18.gif"
          brands={[
            { label: "Autocratic", color: IEFE.red },
            { label: "Democratic", color: IEFE.emerald },
            { label: "Laissez-Faire", color: IEFE.cyan },
          ]}
          trapText="Match the style to urgency & team maturity!"
          trapDelaySec={3.5}
        />
      </Sequence>

      <Sequence from={s2} durationInFrames={s3 - s2}>
        <ClipartMatrixStage
          badge="3 CLASSIC STYLES (5 MARKS)"
          title="Autocratic, Democratic & Laissez-Faire"
          accent={IEFE.amber}
          tiles={[
            {
              src: "shared_assets/clipart/alarm_clock.svg",
              label: "1. Autocratic",
              sub: "Fast unilateral calls; great in server outage or cash crisis",
              color: IEFE.red,
              delaySec: 0.0,
            },
            {
              src: "shared_assets/clipart/balance_scale.svg",
              label: "2. Democratic",
              sub: "Team co-creates & votes; boosts product ownership & morale",
              color: IEFE.emerald,
              delaySec: 11.5,
            },
            {
              src: "shared_assets/clipart/rocket.svg",
              label: "3. Laissez-Faire",
              sub: "Hands-off autonomy; senior devs only, fails junior interns",
              color: IEFE.cyan,
              delaySec: 21.5,
            },
            {
              src: "shared_assets/clipart/check_mark_button.svg",
              label: "Exam Rule",
              sub: "No single style fits every day — adapt to context!",
              color: IEFE.amber,
              delaySec: 27.0,
            },
          ]}
          gifSrc="shared_assets/gifs_extra/react_37.gif"
          footerText="Crisis = Autocratic | Product = Democratic | Senior = Laissez-Faire"
          brands={[
            { label: "Outage -> Autocratic", color: IEFE.red },
            { label: "Sprint -> Democratic", color: IEFE.emerald },
          ]}
        />
      </Sequence>

      <Sequence from={s3} durationInFrames={sOutro - s3}>
        <MetricBarsStage
          badge="SITUATIONAL FIT"
          title="Pick Style by Urgency & Team Maturity"
          accent={IEFE.amber}
          bars={[
            {
              label: "Server Outage / Cash Crisis",
              valueLabel: "Autocratic",
              pct: 95,
              color: IEFE.red,
              clipart: "shared_assets/clipart/warning.svg",
              delaySec: 0.0,
            },
            {
              label: "Product Ownership & Morale",
              valueLabel: "Democratic",
              pct: 90,
              color: IEFE.emerald,
              clipart: "shared_assets/clipart/trophy.svg",
              delaySec: 1.5,
            },
            {
              label: "Senior Self-Driven Engineers",
              valueLabel: "Laissez-Faire",
              pct: 85,
              color: IEFE.cyan,
              clipart: "shared_assets/clipart/laptop.svg",
              delaySec: 3.0,
            },
          ]}
          formula="Best Leadership = f(Urgency, Team Maturity)"
          gifSrc="shared_assets/gifs_extra/react_44.gif"
          brands={[]}
        />
      </Sequence>

      <Sequence from={sOutro} durationInFrames={total - sOutro}>
        <IefeOutroCard takeaway="Autocratic (Crisis), Democratic (Ownership), Laissez-Faire (Seniors)" />
      </Sequence>
      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
