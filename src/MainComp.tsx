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
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Cloud,
  Code2,
  Coffee,
  Cog,
  Coins,
  Cpu,
  Flame,
  Gem,
  Gift,
  Globe,
  GraduationCap,
  Handshake,
  HeartHandshake,
  HelpCircle,
  Laptop,
  Lightbulb,
  PackageCheck,
  Puzzle,
  Receipt,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  UserRoundCheck,
  UserRoundCog,
  UsersRound,
  Wallet,
  Zap,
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
    duration: 43,
    title: "WHAT IS ENTREPRENEURSHIP?",
    accent: "#06B6D4",
    icons: [GraduationCap, Lightbulb, Rocket, BriefcaseBusiness],
    sfx: "thud",
    note: "IT248 • Unit 1 Exam Definition",
    bullets: [
      "Process of creating & scaling a new venture",
      "Combines innovation, resources & calculated risk",
    ],
  },
  {
    part: 2,
    start: 43,
    duration: 65,
    title: "SPOT A DAILY PROBLEM",
    accent: "#EF4444",
    icons: [UserRound, HelpCircle, AlertTriangle, Puzzle],
    sfx: "pop",
    note: "Step 1: Problem Identification",
    bullets: [
      "Observe unmet customer pain points",
      "Every business begins with a real gap",
    ],
  },
  {
    part: 3,
    start: 108,
    duration: 64,
    title: "FIND A BETTER SOLUTION",
    accent: "#F59E0B",
    icons: [UserRoundCheck, Lightbulb, Sparkles, BrainCircuit],
    sfx: "chime",
    note: "Step 2: Ideation & Value",
    bullets: [
      "Design a faster, cheaper, or smarter fix",
      "Turn raw ideas into testable concepts",
    ],
  },
  {
    part: 4,
    start: 172,
    duration: 65,
    title: "TURN IDEAS INTO A BUSINESS",
    accent: "#06B6D4",
    icons: [Building2, Store, BriefcaseBusiness, BadgeCheck],
    sfx: "whoosh",
    note: "Step 3: Venture Creation",
    bullets: [
      "Build a repeatable business model",
      "Deliver products or services to market",
    ],
  },
  {
    part: 5,
    start: 237,
    duration: 63,
    title: "IDENTIFYING OPPORTUNITIES",
    accent: "#10B981",
    icons: [Search, Target, UsersRound, Gem],
    sfx: "pop",
    note: "Exam Pillar 1: Opportunity Recognition",
    bullets: [
      "Spot market trends & demand early",
      "Validate willingness to pay",
    ],
  },
  {
    part: 6,
    start: 300,
    duration: 52,
    title: "MOBILIZING KEY RESOURCES",
    accent: "#06B6D4",
    icons: [Banknote, UsersRound, Laptop, Cog],
    sfx: "whoosh",
    note: "Exam Pillar 2: Resource Mobilization",
    bullets: [
      "Capital & funding • Skilled human talent",
      "Technology, tools & operations",
    ],
  },
  {
    part: 7,
    start: 352,
    duration: 53,
    title: "TAKING CALCULATED RISKS",
    accent: "#F59E0B",
    icons: [Scale, ShieldCheck, AlertTriangle, CircleDollarSign],
    sfx: "pop",
    note: "Exam Pillar 3: Risk Management",
    bullets: [
      "Not blind gambling — measured uncertainty",
      "Weigh downside vs. expected return",
    ],
  },
  {
    part: 8,
    start: 405,
    duration: 52,
    title: "CREATING REAL VALUE",
    accent: "#10B981",
    icons: [PackageCheck, Gift, HeartHandshake, Star],
    sfx: "chime",
    note: "Exam Pillar 4: Value Creation",
    bullets: [
      "Solve problems better than alternatives",
      "Build lasting customer trust",
    ],
  },
  {
    part: 9,
    start: 457,
    duration: 52,
    title: "FOR PROFIT",
    accent: "#10B981",
    icons: [TrendingUp, Banknote, Coins, Wallet],
    sfx: "chime",
    note: "Financial Sustainability",
    bullets: [
      "Revenue > Costs = Sustainable growth",
      "Reinvest profits to scale impact",
    ],
  },
  {
    part: 10,
    start: 509,
    duration: 51,
    title: "LOCAL COFFEE SHOP",
    accent: "#F59E0B",
    icons: [Coffee, Store, Receipt, CircleDollarSign],
    sfx: "whoosh",
    note: "Example Type 1: Local Small Business",
    bullets: [
      "Neighborhood café, shop, or agency",
      "Serves a local community steadily",
    ],
  },
  {
    part: 11,
    start: 560,
    duration: 51,
    title: "SCALABLE TECH STARTUP",
    accent: "#06B6D4",
    icons: [Smartphone, Globe, Rocket, Cloud, Code2],
    sfx: "whoosh",
    note: "Example Type 2: High-Growth",
    bullets: [
      "Software, apps & global platforms",
      "Rapidly scales to millions of users",
    ],
  },
  {
    part: 12,
    start: 611,
    duration: 51,
    title: "DRIVE INNOVATION",
    accent: "#06B6D4",
    icons: [Cog, Cpu, Zap, Lightbulb],
    sfx: "pop",
    note: "Economic Impact 1",
    bullets: [
      "New products, processes & business models",
      "Boosts industry efficiency & competition",
    ],
  },
  {
    part: 13,
    start: 662,
    duration: 52,
    title: "CREATE JOBS & DEALS",
    accent: "#10B981",
    icons: [UsersRound, Handshake, UserRoundCheck, BriefcaseBusiness],
    sfx: "chime",
    note: "Economic Impact 2",
    bullets: [
      "Generates employment & partnerships",
      "Drives national GDP & wealth",
    ],
  },
  {
    part: 14,
    start: 714,
    duration: 214,
    title: "4 EXAM TERMS NOT TO MISS",
    accent: "#F59E0B",
    icons: [Search, Lightbulb, Cog, Scale],
    sfx: "chime",
    note: "Write These Exact Keywords:",
    bullets: [
      "1. Opportunity Recognition",
      "2. Innovation",
      "3. Resource Mobilization",
      "4. Calculated Risk-Taking",
    ],
  },
  {
    part: 15,
    start: 928,
    duration: 62,
    title: "HOPE THIS HELPS IN YOUR EXAM!",
    accent: "#F59E0B",
    icons: [GraduationCap, Trophy, Sparkles],
    sfx: "thud",
    note: "Quick Exam Answer Formula",
    bullets: [
      "Define + 4 Pillars + 1 Example = Full Marks",
      "Save & revise before your IT248 paper!",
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
    scene.part === 15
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
      {/* Top Part Pill */}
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
        PART {scene.part} / 15 • IT248 EXAM NOTES
      </div>

      {/* Kinetic Title */}
      <div
        style={{
          fontFamily: montserrat,
          fontWeight: 800,
          fontSize: 60,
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

      {/* Composite Icon Choreography */}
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
          const isAvatar =
            Icon === UserRound ||
            Icon === UserRoundCheck ||
            Icon === UserRoundCog ||
            Icon === UsersRound;
          const shakeX =
            scene.part === 2 && Icon === AlertTriangle ? Math.sin(frame * 1.5) * 6 : 0;
          const handshakeY =
            scene.part === 13 && Icon === Handshake ? Math.sin(frame * 0.7) * 6 : 0;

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

      {/* Exam Notes & Bullet Points Card */}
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
                    fontSize: 30,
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

      {/* Progress Bar */}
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
            width: `${(scene.part / 15) * 100}%`,
            height: "100%",
            backgroundColor: scene.accent,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const MainComp: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Audio src={staticFile("vo.mp3")} volume={1.0} />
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
