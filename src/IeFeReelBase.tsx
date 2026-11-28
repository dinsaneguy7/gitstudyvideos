import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/SpaceMono";
import { Circle, Rect, Star } from "@remotion/shapes";
import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Swords,
  Target,
  Zap,
} from "lucide-react";

export const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: mono } = loadMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const IEFE_COLORS = {
  obsidian: "#0A0E17",
  slate: "#131B2E",
  slateLight: "#1A2540",
  chalk: "#F5F5F3",
  grey: "#8C96A6",
  red: "#E63946",
  amber: "#FFB800",
  cyan: "#38BDF8",
  emerald: "#10B981",
  border: "#23304C",
  traceDim: "#2A3958",
};

export type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
}>;

export interface CaptionCue {
  start: number;
  end: number;
  text: string;
}

export interface SfxCue {
  atSec: number;
  sfx: string;
  volume?: number;
}

export interface RichExamPoint {
  text: string;
  revealSec?: number; // seconds relative to slide start
  icon?: IconComponent;
  highlight?: boolean;
}

export type ExamPoint = string | RichExamPoint;

export interface ReelSlide {
  badge: string;
  title: string;
  examPoints: ExamPoint[];
  wittyNote: string;
  accent?: string;
  startSec: number;
  endSec: number;
  sfx?: string;
  sticker?: string;
  stickerDelaySec?: number; // seconds relative to slide start
  icon?: IconComponent;
  layout?: "cards" | "grid2" | "steps" | "vs";
  callout?: string;
}

interface IeFeReelBaseProps {
  reelNumber: number;
  topicTag: string;
  headerTitle: string;
  examTip: string;
  slides: ReelSlide[];
  bgm?: "bgm_iefe.mp3" | "bgm_synth.mp3" | "bgm_tactical.mp3" | "bgm_arena.mp3";
  cues?: CaptionCue[];
  sfxCues?: SfxCue[];
}

const IefeMonogram: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg viewBox="-15 -15 130 130" width={size} height={size} role="img" aria-label="IEFE Monogram">
    <rect
      x="-15"
      y="-15"
      width="130"
      height="130"
      rx="18"
      fill={IEFE_COLORS.obsidian}
      stroke={IEFE_COLORS.traceDim}
      strokeWidth="3"
    />
    <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={IEFE_COLORS.amber} />
    <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={IEFE_COLORS.chalk} />
    <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={IEFE_COLORS.chalk} />
    <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={IEFE_COLORS.chalk} />
    <polygon points="32,34.5 37,38.5 32,39.2" fill={IEFE_COLORS.amber} />
    <polygon points="50,34.5 45,38.5 50,39.2" fill={IEFE_COLORS.amber} />
    <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={IEFE_COLORS.amber} />
  </svg>
);

const BentoCanvas: React.FC<{ activeAccent: string }> = ({ activeAccent }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.4) % 48;
  return (
    <AbsoluteFill style={{ backgroundColor: IEFE_COLORS.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -48,
          backgroundImage: `radial-gradient(${IEFE_COLORS.traceDim} 1.5px, transparent 1.5px)`,
          backgroundSize: "48px 48px",
          backgroundPosition: `${drift}px ${drift}px`,
          opacity: 0.72,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${activeAccent}18 0%, transparent 70%)`,
          left: 190 + Math.sin(frame / 55) * 45,
          top: 300 + Math.cos(frame / 65) * 35,
          filter: "blur(44px)",
        }}
      />
    </AbsoluteFill>
  );
};

export const IeFeReelBase: React.FC<IeFeReelBaseProps> = ({
  reelNumber,
  topicTag,
  headerTitle,
  examTip,
  slides,
  bgm = "bgm_iefe.mp3",
  cues,
  sfxCues = [],
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const outroFrames = 45;
  const mainEnd = durationInFrames - outroFrames;
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: "clamp",
  });

  const currentSec = frame / fps;
  const activeSlide = slides.find((s) => currentSec >= s.startSec && currentSec < s.endSec);
  const activeAccent = activeSlide?.accent || IEFE_COLORS.amber;
  const activeCue = cues?.find((c) => currentSec >= c.start && currentSec < c.end);
  const captionText = activeCue?.text || activeSlide?.wittyNote || "";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: IEFE_COLORS.obsidian,
        fontFamily: jakarta,
        color: IEFE_COLORS.chalk,
      }}
    >
      <BentoCanvas activeAccent={activeAccent} />

      {/* Voiceover + Ducked BGM (-22dB) */}
      <Audio src={staticFile(`reel${reelNumber}/vo_reel${reelNumber}.mp3`)} volume={1.0} />
      <Audio src={staticFile(`shared_assets/${bgm}`)} volume={0.08} loop />

      {/* Beat-Synced Global SFX Cues */}
      {sfxCues.map((cue, i) => {
        const atFrame = Math.max(0, Math.round(cue.atSec * fps));
        if (atFrame >= mainEnd) return null;
        return (
          <Sequence key={`sfx-${i}`} from={atFrame} durationInFrames={28}>
            <Audio src={staticFile(`shared_assets/${cue.sfx}`)} volume={cue.volume ?? 0.22} endAt={26} />
          </Sequence>
        );
      })}

      {/* Top-left IEFE Monogram at (60, 60) */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 60,
          display: "flex",
          alignItems: "center",
          gap: 16,
          zIndex: 20,
        }}
      >
        <IefeMonogram size={62} />
        <div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 16,
              color: IEFE_COLORS.amber,
              fontWeight: 700,
              letterSpacing: 1.2,
            }}
          >
            {topicTag} · REEL #{reelNumber}
          </div>
          <div style={{ fontSize: 20, color: IEFE_COLORS.chalk, fontWeight: 700 }}>
            {headerTitle}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 144,
          left: 60,
          right: 60,
          height: 6,
          backgroundColor: IEFE_COLORS.border,
          borderRadius: 4,
          overflow: "hidden",
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: activeAccent,
          }}
        />
      </div>

      {/* Main Content Safe Zone: y = 180..1245px */}
      <Sequence from={0} durationInFrames={mainEnd}>
        <AbsoluteFill style={{ top: 180, height: 1065, padding: "0 60px" }}>
          {slides.map((s, idx) => {
            const from = Math.round(s.startSec * fps);
            const dur = Math.max(30, Math.round((s.endSec - s.startSec) * fps));
            const accent = s.accent || IEFE_COLORS.amber;
            const entrySfx = s.sfx || (idx === 0 ? undefined : "sfx_whoosh.wav");
            return (
              <Sequence key={idx} from={from} durationInFrames={dur}>
                {entrySfx && (
                  <Audio src={staticFile(`shared_assets/${entrySfx}`)} volume={0.16} endAt={22} />
                )}
                <SlideCard slide={s} accent={accent} index={idx} durFrames={dur} />
              </Sequence>
            );
          })}
        </AbsoluteFill>
      </Sequence>

      {/* Bottom Live Synced Caption Bar inside Shorts safe zone */}
      {frame < mainEnd && captionText && (
        <div
          style={{
            position: "absolute",
            left: 60,
            right: 60,
            top: 1260,
            minHeight: 124,
            padding: "16px 26px",
            borderRadius: 18,
            backgroundColor: "rgba(19, 27, 46, 0.96)",
            border: `2px solid ${activeAccent}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            textAlign: "center",
            boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
            zIndex: 40,
          }}
        >
          {activeSlide && (
            <span
              style={{
                fontFamily: mono,
                fontSize: 15,
                fontWeight: 700,
                color: activeAccent,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              {activeSlide.badge}
            </span>
          )}
          <span style={{ fontSize: 26, fontWeight: 700, color: IEFE_COLORS.chalk, lineHeight: 1.28 }}>
            {captionText}
          </span>
        </div>
      )}

      {/* 1.5s IEFE Outro + Exam Marks Tip */}
      <Sequence from={mainEnd} durationInFrames={outroFrames}>
        <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.28} endAt={26} />
        <AbsoluteFill
          style={{
            backgroundColor: IEFE_COLORS.obsidian,
            justifyContent: "center",
            alignItems: "center",
            padding: "0 72px",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: 18 }}>
            <Rect width={120} height={4} cornerRadius={2} fill={IEFE_COLORS.amber} />
          </div>
          <IefeMonogram size={96} />
          <div
            style={{
              fontFamily: mono,
              fontSize: 24,
              color: IEFE_COLORS.amber,
              marginTop: 22,
              marginBottom: 16,
              fontWeight: 700,
            }}
          >
            EXAM MARKS TIP
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.35,
              color: IEFE_COLORS.chalk,
              marginBottom: 34,
            }}
          >
            {examTip}
          </div>
          <div
            style={{
              padding: "14px 28px",
              borderRadius: 12,
              backgroundColor: IEFE_COLORS.slate,
              border: `2px solid ${IEFE_COLORS.amber}`,
              fontFamily: mono,
              fontSize: 22,
              color: IEFE_COLORS.amber,
              fontWeight: 700,
            }}
          >
            IEFE × TU BIM 8TH SEM · IT248
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const DEFAULT_ICONS: IconComponent[] = [BookOpen, Target, Zap, Lightbulb, Sparkles];

function normalizePoint(pt: ExamPoint): RichExamPoint {
  return typeof pt === "string" ? { text: pt } : pt;
}

const SlideCard: React.FC<{
  slide: ReelSlide;
  accent: string;
  index: number;
  durFrames: number;
}> = ({ slide, accent, index, durFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const exitOpacity = interpolate(frame, [Math.max(0, durFrames - 8), durFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enter, [0, 1], [32, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]) * exitOpacity;

  const Icon = slide.icon || DEFAULT_ICONS[index % DEFAULT_ICONS.length];
  const layout = slide.layout || "cards";

  // Selective, beat-timed sticker only when slide.sticker is explicitly set
  const stickerStartFrame = Math.round((slide.stickerDelaySec ?? 0.5) * fps);
  const showSticker = Boolean(slide.sticker) && frame >= stickerStartFrame;
  const stickerScale = spring({
    frame: Math.max(0, frame - stickerStartFrame),
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const stickerBob = Math.sin(Math.max(0, frame - stickerStartFrame) / 10) * 4;

  const points = slide.examPoints.map(normalizePoint);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        paddingTop: 14,
        position: "relative",
      }}
    >
      {/* Badge + Selective Beat-Synced Sticker */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 88 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 20px",
            borderRadius: 12,
            backgroundColor: IEFE_COLORS.slate,
            border: `2px solid ${accent}`,
            fontFamily: mono,
            fontSize: 20,
            fontWeight: 700,
            color: accent,
            boxShadow: `0 0 22px ${accent}22`,
          }}
        >
          <Circle radius={5} fill={accent} />
          <Icon size={24} color={accent} strokeWidth={2.5} />
          <span>{slide.badge}</span>
        </div>

        {showSticker && slide.sticker && (
          <Img
            src={staticFile(`shared_assets/${slide.sticker}`)}
            style={{
              width: 116,
              height: 116,
              objectFit: "contain",
              transform: `scale(${stickerScale}) translateY(${stickerBob}px) rotate(-5deg)`,
              filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.5))",
            }}
          />
        )}
      </div>

      {/* Main Title */}
      <div
        style={{
          fontSize: 47,
          fontWeight: 800,
          lineHeight: 1.15,
          color: IEFE_COLORS.chalk,
          letterSpacing: -0.5,
        }}
      >
        {slide.title}
      </div>

      {/* Body Layout Variants with Per-Point Beat Reveals */}
      {layout === "steps" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {points.map((pt, i) => {
            const revealFrame = Math.round((pt.revealSec ?? i * 0.27) * fps);
            const itemSpring = spring({
              frame: Math.max(0, frame - revealFrame),
              fps,
              config: { damping: 15, stiffness: 160 },
            });
            const visible = frame >= revealFrame;
            const PtIcon = pt.icon;
            return (
              <React.Fragment key={i}>
                <div
                  style={{
                    opacity: visible ? itemSpring : 0.14,
                    transform: `translateX(${visible ? interpolate(itemSpring, [0, 1], [24, 0]) : 12}px)`,
                    backgroundColor: "rgba(19, 27, 46, 0.94)",
                    borderRadius: 18,
                    padding: "19px 24px",
                    border: `1.5px solid ${visible ? accent : IEFE_COLORS.border}`,
                    borderLeft: `7px solid ${accent}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    boxShadow: "0 12px 28px rgba(0,0,0,0.38)",
                  }}
                >
                  <div
                    style={{
                      minWidth: 42,
                      height: 42,
                      borderRadius: 10,
                      backgroundColor: `${accent}22`,
                      border: `1.5px solid ${accent}`,
                      color: accent,
                      fontFamily: mono,
                      fontSize: 20,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {PtIcon ? <PtIcon size={22} color={accent} /> : i + 1}
                  </div>
                  <div style={{ fontSize: 28, lineHeight: 1.3, fontWeight: 600, color: IEFE_COLORS.chalk }}>
                    {pt.text}
                  </div>
                </div>
                {i < points.length - 1 && (
                  <div style={{ display: "flex", justifyContent: "center", opacity: visible ? 0.85 : 0.2 }}>
                    <ArrowDown size={22} color={accent} strokeWidth={2.5} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      ) : layout === "grid2" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {points.map((pt, i) => {
            const revealFrame = Math.round((pt.revealSec ?? i * 0.27) * fps);
            const itemSpring = spring({
              frame: Math.max(0, frame - revealFrame),
              fps,
              config: { damping: 15, stiffness: 160 },
            });
            const visible = frame >= revealFrame;
            const PtIcon = pt.icon || CheckCircle2;
            return (
              <div
                key={i}
                style={{
                  opacity: visible ? itemSpring : 0.16,
                  transform: `scale(${visible ? interpolate(itemSpring, [0, 1], [0.92, 1]) : 0.96})`,
                  backgroundColor: "rgba(19, 27, 46, 0.94)",
                  borderRadius: 20,
                  padding: "24px 24px",
                  border: `1.5px solid ${visible ? accent : IEFE_COLORS.border}`,
                  borderTop: `5px solid ${accent}`,
                  boxShadow: "0 14px 32px rgba(0,0,0,0.42)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <PtIcon size={22} color={accent} />
                  <span style={{ fontFamily: mono, fontSize: 16, color: accent, fontWeight: 700 }}>
                    POINT 0{i + 1}
                  </span>
                </div>
                <div style={{ fontSize: 27, lineHeight: 1.34, fontWeight: 600, color: IEFE_COLORS.chalk }}>
                  {pt.text}
                </div>
              </div>
            );
          })}
        </div>
      ) : layout === "vs" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {points.map((pt, i) => {
            const revealFrame = Math.round((pt.revealSec ?? i * 0.3) * fps);
            const itemSpring = spring({
              frame: Math.max(0, frame - revealFrame),
              fps,
              config: { damping: 14, stiffness: 160 },
            });
            const visible = frame >= revealFrame;
            const cardAccent = i === 0 ? IEFE_COLORS.emerald : i === 1 ? IEFE_COLORS.red : IEFE_COLORS.amber;
            const PtIcon = pt.icon || Swords;
            return (
              <div
                key={i}
                style={{
                  opacity: visible ? itemSpring : 0.16,
                  transform: `translateY(${visible ? interpolate(itemSpring, [0, 1], [20, 0]) : 10}px)`,
                  backgroundColor: "rgba(19, 27, 46, 0.94)",
                  borderRadius: 20,
                  padding: "23px 26px",
                  border: `1.5px solid ${visible ? `${cardAccent}88` : IEFE_COLORS.border}`,
                  borderLeft: `8px solid ${cardAccent}`,
                  boxShadow: "0 14px 32px rgba(0,0,0,0.42)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <PtIcon size={26} color={cardAccent} />
                <div style={{ fontSize: 28, lineHeight: 1.34, fontWeight: 600, color: IEFE_COLORS.chalk }}>
                  {pt.text}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {points.map((pt, i) => {
            const revealFrame = Math.round((pt.revealSec ?? i * 0.27) * fps);
            const itemSpring = spring({
              frame: Math.max(0, frame - revealFrame),
              fps,
              config: { damping: 15, stiffness: 160 },
            });
            const visible = frame >= revealFrame;
            const PtIcon = pt.icon || CheckCircle2;
            return (
              <div
                key={i}
                style={{
                  opacity: visible ? itemSpring : 0.16,
                  transform: `translateY(${visible ? interpolate(itemSpring, [0, 1], [18, 0]) : 10}px)`,
                  backgroundColor: "rgba(19, 27, 46, 0.93)",
                  borderRadius: 20,
                  padding: "24px 28px",
                  border: `1.5px solid ${visible && pt.highlight ? accent : IEFE_COLORS.border}`,
                  borderLeft: `7px solid ${accent}`,
                  boxShadow: "0 16px 36px rgba(0,0,0,0.42)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <PtIcon size={26} color={accent} />
                <div
                  style={{
                    fontSize: 29,
                    lineHeight: 1.35,
                    fontWeight: 600,
                    color: IEFE_COLORS.chalk,
                  }}
                >
                  {pt.text}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Optional Purposeful Vector Callout Pill */}
      {slide.callout && (
        <div
          style={{
            marginTop: 4,
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 18px",
            borderRadius: 12,
            backgroundColor: `${accent}18`,
            border: `1.5px solid ${accent}66`,
            fontFamily: mono,
            fontSize: 18,
            fontWeight: 700,
            color: accent,
          }}
        >
          <Star points={4} innerRadius={6} outerRadius={11} fill={accent} />
          <span>{slide.callout}</span>
        </div>
      )}
    </div>
  );
};
