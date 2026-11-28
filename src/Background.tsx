import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 137) % 1000) + 40,
  yStart: ((i * 251) % 1920),
  size: 6 + (i % 4) * 4,
  speed: 1.1 + (i % 5) * 0.35,
  opacity: 0.12 + (i % 3) * 0.06,
}));

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #0F172A 0%, #05080F 100%)", overflow: "hidden" }}>
      {/* Layer 2: Animated perspective dot-grid shifting diagonally at 1px/frame */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: "radial-gradient(rgba(56, 189, 248, 0.16) 2px, transparent 2px)",
          backgroundSize: "44px 44px",
          backgroundPosition: `${frame}px ${frame}px`,
        }}
      />

      {/* Layer 3: Two slow-drifting ambient blur orbs */}
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%)",
          left: 80 + Math.sin(frame / 60) * 60,
          top: 260 + Math.cos(frame / 70) * 80,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, transparent 70%)",
          right: 60 + Math.cos(frame / 55) * 60,
          bottom: 240 + Math.sin(frame / 65) * 80,
          filter: "blur(40px)",
        }}
      />

      {/* Layer 4: 18 subtle floating bokeh particles */}
      {PARTICLES.map((p, idx) => {
        const y = ((p.yStart - frame * p.speed) % 1980 + 1980) % 1980 - 30;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: idx % 2 === 0 ? "#10B981" : "#38BDF8",
              opacity: p.opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
