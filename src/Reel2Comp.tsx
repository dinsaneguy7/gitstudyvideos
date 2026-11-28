import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import {
  AlertTriangle,
  BadgeCheck,
  Banknote,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Cog,
  Coins,
  Compass,
  Cpu,
  Gem,
  Globe,
  GraduationCap,
  Handshake,
  Laptop,
  Lightbulb,
  PackageCheck,
  Puzzle,
  Receipt,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import { Background } from "./Background";

const { fontFamily: montserrat } = loadMontserrat();
const { fontFamily: inter } = loadInter();

type SceneItem = {
  part: number;
  start: number;
  duration: number;
  title: string;
  accent: string;
  icons: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>[];
  sfx: string;
  note: string;
  bullets: string[];
};

const SCENES: SceneItem[] = [
  {
    part: 1,
    start: 0,
    duration: 86,
    title: "4 PILLARS & 5 PHASES",
    accent: "#06B6D4",
    icons: [GraduationCap, Compass, Rocket, Lightbulb],
    sfx: "thud",
    note: "IT248 • Unit 1 High-Yield Topic",
    bullets: [
      "4 Core Pillars = Core Elements / Components",
      "5 Sequential Phases = Entrepreneurial Process",
    ],
  },
  {
    part: 2,
    start: 86,
    duration: 158,
    title: "PILLARS = ELEMENTS = COMPONENTS",
    accent: "#F59E0B",
    icons: [BadgeCheck, CheckCircle2, Lightbulb, Target],
    sfx: "pop",
    note: "Exam Terminology Alert!",
    bullets: [
      "Questions may ask for Pillars, Elements, or Components",
      "All 3 refer to the exact same 4 core pillars",
      "Note: Characteristics/Traits are covered in Topic 1.2",
    ],
  },
  {
    part: 3,
    start: 244,
    duration: 136,
    title: "PILLAR 1: OPPORTUNITY RECOGNITION",
    accent: "#10B981",
    icons: [Search, Target, UsersRound, Gem],
    sfx: "pop",
    note: "Core Element 1",
    bullets: [
      "Spot unmet customer pain points early",
      "Example: e-Sewa spotted long cash utility queues",
    ],
  },
  {
    part: 4,
    start: 380,
    duration: 147,
    title: "PILLAR 2: INNOVATION",
    accent: "#06B6D4",
    icons: [Lightbulb, Sparkles, Cpu, Rocket],
    sfx: "chime",
    note: "Core Element 2",
    bullets: [
      "Create a better product, process, or business model",
      "Value must be noticeably better than old alternatives",
    ],
  },
  {
    part: 5,
    start: 527,
    duration: 175,
    title: "PILLAR 3: RESOURCE MOBILIZATION",
    accent: "#06B6D4",
    icons: [Banknote, UsersRound, Laptop, Cog],
    sfx: "whoosh",
    note: "Core Element 3",
    bullets: [
      "Combine capital, skilled talent, tech & tools",
      "Get maximum output even with limited initial funds",
    ],
  },
  {
    part: 6,
    start: 702,
    duration: 157,
    title: "PILLAR 4: CALCULATED RISK-TAKING",
    accent: "#F59E0B",
    icons: [Scale, ShieldCheck, AlertTriangle, CircleDollarSign],
    sfx: "pop",
    note: "Core Element 4",
    bullets: [
      "Managed uncertainty backed by market data",
      "Not blind gambling — test small with MVPs first",
    ],
  },
  {
    part: 7,
    start: 859,
    duration: 145,
    title: "5 PHASES OF ENTREPRENEURSHIP",
    accent: "#10B981",
    icons: [Compass, TrendingUp, CheckCircle2, Rocket],
    sfx: "whoosh",
    note: "The Entrepreneurial Process (In Order)",
    bullets: [
      "1. Idea  →  2. Evaluation  →  3. Planning",
      "4. Resource Mobilization  →  5. Launch & Growth",
    ],
  },
  {
    part: 8,
    start: 1004,
    duration: 131,
    title: "PHASE 1: IDEA GENERATION",
    accent: "#F59E0B",
    icons: [Lightbulb, BrainCircuit, Puzzle, UserRoundCheck],
    sfx: "pop",
    note: "Step 1 of Process",
    bullets: [
      "Brainstorm solutions to everyday friction",
      "Identify who faces the problem & how often",
    ],
  },
  {
    part: 9,
    start: 1135,
    duration: 143,
    title: "PHASE 2: OPPORTUNITY EVALUATION",
    accent: "#10B981",
    icons: [Search, Scale, Target, CheckCircle2],
    sfx: "chime",
    note: "Step 2 of Process",
    bullets: [
      "Test market demand, competition & feasibility",
      "Validate willingness to pay before building big",
    ],
  },
  {
    part: 10,
    start: 1278,
    duration: 137,
    title: "PHASE 3: BUSINESS PLANNING",
    accent: "#06B6D4",
    icons: [Receipt, TrendingUp, BriefcaseBusiness, Coins],
    sfx: "whoosh",
    note: "Step 3 of Process",
    bullets: [
      "Define value proposition, revenue & cost model",
      "Build roadmap for operations & go-to-market",
    ],
  },
  {
    part: 11,
    start: 1415,
    duration: 147,
    title: "PHASE 4: RESOURCE MOBILIZATION",
    accent: "#06B6D4",
    icons: [Banknote, Handshake, UsersRound, Laptop],
    sfx: "whoosh",
    note: "Step 4 of Process",
    bullets: [
      "Secure seed capital, co-founders & tech stack",
      "Assemble legal, cloud & supplier infrastructure",
    ],
  },
  {
    part: 12,
    start: 1562,
    duration: 122,
    title: "PHASE 5: LAUNCH & GROWTH",
    accent: "#10B981",
    icons: [Rocket, Globe, TrendingUp, PackageCheck],
    sfx: "chime",
    note: "Step 5 of Process",
    bullets: [
      "Enter market, acquire customers & gather feedback",
      "Reinvest profits to scale sustainably",
    ],
  },
  {
    part: 13,
    start: 1684,
    duration: 176,
    title: "FULL-MARKS EXAM FORMULA",
    accent: "#F59E0B",
    icons: [GraduationCap, Trophy, Sparkles, CheckCircle2],
    sfx: "thud",
    note: "IT248 Exam Answer Structure",
    bullets: [
      "Pillars: Opportunity, Innovation, Resources, Risk",
      "Phases: Idea → Evaluate → Plan → Mobilize → Scale",
      "Add 1 Nepali example (e.g., e-Sewa) for full marks!",
    ],
  },
];

const BeatScene: React.FC<{ scene: SceneItem }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ fps, frame, config: { damping: 11, stiffness: 190, mass: 0.75 } });
  const slamScale = interpolate(frame, [0, 10], [1.65, 1.0], { extrapolateRight: "clamp" });
  const slamBlur = interpolate(frame, [0, 10], [8, 0], { extrapolateRight: "clamp" });
  const exitScale = interpolate(frame, [scene.duration - 10, scene.duration], [1, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity =
    scene.part === 13
      ? 1
      : interpolate(frame, [scene.duration - 8, scene.duration], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const floatY = Math.sin(frame / 14) * 8;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 56px",
        opacity: exitOpacity,
        transform: `scale(${exitScale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 90,
          padding: "10px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: `2px solid ${scene.accent}`,
          color: scene.accent,
          fontFamily: inter,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 2,
        }}
      >
        PART {scene.part} / 13 • IT248 EXAM NOTES
      </div>

      <div
        style={{
          fontFamily: montserrat,
          fontWeight: 800,
          fontSize: 56,
          lineHeight: 1.08,
          textAlign: "center",
          color: "#F8FAFC",
          textTransform: "uppercase",
          letterSpacing: -1,
          marginBottom: 42,
          marginTop: 40,
          transform: `scale(${slamScale})`,
          filter: `blur(${slamBlur}px)`,
          textShadow: `0 0 40px ${scene.accent}55`,
        }}
      >
        {scene.title}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: 26,
          maxWidth: 860,
          marginBottom: 44,
          transform: `translateY(${floatY}px)`,
        }}
      >
        {scene.icons.map((Icon, idx) => {
          const itemPop = spring({
            fps,
            frame: Math.max(0, frame - idx * 5),
            config: { damping: 11, stiffness: 190, mass: 0.75 },
          });
          const isAvatar = Icon === UserRoundCheck || Icon === UsersRound;
          const shakeX =
            scene.part === 6 && Icon === AlertTriangle ? Math.sin(frame * 1.5) * 6 : 0;
          const handshakeY =
            scene.part === 11 && Icon === Handshake ? Math.sin(frame * 0.7) * 6 : 0;

          return (
            <div
              key={idx}
              style={{
                width: idx === 0 ? 185 : 145,
                height: idx === 0 ? 185 : 145,
                borderRadius: isAvatar ? "50%" : 32,
                backgroundColor: "rgba(15, 23, 42, 0.82)",
                border: `2.5px solid ${idx === 0 ? scene.accent : "rgba(148, 163, 184, 0.25)"}`,
                boxShadow:
                  idx === 0
                    ? `0 0 50px ${scene.accent}44`
                    : "0 12px 30px rgba(0,0,0,0.4)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transformOrigin: "center",
                transform: `scale(${itemPop}) translate(${shakeX}px, ${handshakeY}px)`,
              }}
            >
              <Icon
                size={idx === 0 ? 86 : 66}
                color={idx === 0 ? scene.accent : "#F8FAFC"}
                strokeWidth={2.2}
              />
            </div>
          );
        })}
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: 920,
          padding: "28px 34px",
          borderRadius: 28,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: `2px solid ${scene.accent}88`,
          boxShadow: "0 18px 45px rgba(0,0,0,0.45)",
          transform: `scale(${pop})`,
        }}
      >
        <div
          style={{
            fontFamily: montserrat,
            fontWeight: 800,
            fontSize: 24,
            color: scene.accent,
            letterSpacing: 1.2,
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          {scene.note}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {scene.bullets.map((bullet, bIdx) => {
            const bPop = spring({
              fps,
              frame: Math.max(0, frame - 8 - bIdx * 6),
              config: { damping: 14, stiffness: 180, mass: 0.7 },
            });
            return (
              <div
                key={bIdx}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  opacity: bPop,
                  transform: `translateY(${(1 - bPop) * 14}px)`,
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: scene.accent,
                    marginTop: 11,
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    fontFamily: inter,
                    fontWeight: 600,
                    fontSize: 29,
                    lineHeight: 1.32,
                    color: "#F8FAFC",
                  }}
                >
                  {bullet}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 70,
          width: 820,
          height: 10,
          borderRadius: 999,
          backgroundColor: "rgba(148, 163, 184, 0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(scene.part / 13) * 100}%`,
            height: "100%",
            backgroundColor: scene.accent,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Reel2Comp: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Audio src={staticFile("vo_reel2.mp3")} volume={1.0} />
      {SCENES.map((scene) => (
        <Sequence
          key={scene.part}
          from={scene.start}
          durationInFrames={scene.duration}
        >
          <Audio src={staticFile(`sfx/${scene.sfx}.wav`)} volume={0.28} />
          <BeatScene scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
