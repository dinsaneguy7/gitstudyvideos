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
import {
  AlertTriangle,
  Banknote,
  Building2,
  CheckCircle2,
  Flame,
  Landmark,
  Network,
  Scale,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  BrandBadge,
  IEFE,
  IefeGridBg,
  IefeOutroCard,
  IefeOwlBug,
  IefeProgressBar,
  IefeSafeCaptions,
  jakarta,
  mono,
  secToFrame,
} from "./IefeChrome";
import cues from "../public/reel11/cues_reel11.json";

const DOMAIN_NODES = [
  { label: "1. POLICY", angle: -90, active: true, color: IEFE.amber },
  { label: "2. FINANCE", angle: -30, active: true, color: IEFE.emerald },
  { label: "3. CULTURE", angle: 30, active: true, color: IEFE.cyan },
  { label: "4. SUPPORTS", angle: 90, active: false, color: IEFE.grey },
  { label: "5. TALENT", angle: 150, active: false, color: IEFE.grey },
  { label: "6. MARKETS", angle: 210, active: false, color: IEFE.grey },
];

const Scene1HookAndWeb: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mythPop = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const stampSlam = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 10, stiffness: 220 } });
  const webStart = secToFrame(5.85);
  const webPop = spring({ frame: Math.max(0, frame - webStart), fps, config: { damping: 14, stiffness: 130 } });
  const defStart = secToFrame(10.512);
  const defPop = spring({ frame: Math.max(0, frame - defStart), fps, config: { damping: 14, stiffness: 120 } });
  const focusStart = secToFrame(19.2);
  const focusGlow = frame >= focusStart ? 1 : 0;

  return (
    <AbsoluteFill style={{ padding: "185px 56px 500px 56px" }}>
      {/* Myth-Buster Header */}
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2px solid ${frame > 42 ? IEFE.red : IEFE.amber}`,
          borderRadius: 20,
          padding: "20px 24px",
          transform: `scale(${0.92 + 0.08 * mythPop})`,
          opacity: mythPop,
          position: "relative",
        }}
      >
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red, letterSpacing: "0.1em" }}>
          MYTH-BUSTER // EXAM TRAP
        </div>
        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 6, lineHeight: 1.2 }}>
          Isenberg's 6 Domains = Separate Chapter?
        </div>
        {frame > 42 && (
          <div
            style={{
              position: "absolute",
              right: 22,
              top: 18,
              border: `3px solid ${IEFE.red}`,
              color: IEFE.red,
              fontFamily: mono,
              fontSize: 22,
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: 8,
              transform: `rotate(-8deg) scale(${stampSlam})`,
              backgroundColor: "rgba(230, 57, 70, 0.14)",
            }}
          >
            WRONG!
          </div>
        )}
      </div>

      {/* Radial Node Network Web */}
      {frame >= webStart && (
        <div
          style={{
            marginTop: 22,
            backgroundColor: IEFE.slate,
            border: `2px solid ${IEFE.border}`,
            borderRadius: 22,
            padding: "20px",
            opacity: webPop,
            transform: `scale(${0.92 + 0.08 * webPop})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <svg width={500} height={370} viewBox="0 0 500 370">
            {/* Connection lines */}
            {DOMAIN_NODES.map((n, i) => {
              const rad = (n.angle * Math.PI) / 180;
              const nx = 250 + Math.cos(rad) * 145;
              const ny = 185 + Math.sin(rad) * 125;
              const nodeDelay = defStart + i * 16;
              const lineP = interpolate(frame, [nodeDelay, nodeDelay + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <g key={n.label}>
                  <line
                    x1={250}
                    y1={185}
                    x2={250 + (nx - 250) * lineP}
                    y2={185 + (ny - 185) * lineP}
                    stroke={n.active && focusGlow ? n.color : IEFE.border}
                    strokeWidth={n.active && focusGlow ? 3.5 : 2}
                    strokeDasharray={n.active ? undefined : "5 5"}
                  />
                  <g transform={`translate(${nx}, ${ny})`} opacity={0.35 + 0.65 * lineP}>
                    <rect
                      x={-68}
                      y={-22}
                      width={136}
                      height={44}
                      rx={12}
                      fill={IEFE.obsidian}
                      stroke={n.active ? n.color : IEFE.grey}
                      strokeWidth={n.active && focusGlow ? 3 : 1.8}
                    />
                    <text
                      x={0}
                      y={6}
                      textAnchor="middle"
                      fill={n.active ? IEFE.chalk : IEFE.grey}
                      fontFamily={mono}
                      fontSize={14}
                      fontWeight={700}
                    >
                      {n.label}
                    </text>
                  </g>
                </g>
              );
            })}
            {/* Center Hub */}
            <circle cx={250} cy={185} r={56} fill={IEFE.obsidian} stroke={IEFE.amber} strokeWidth={3.5} />
            <text x={250} y={180} textAnchor="middle" fill={IEFE.amber} fontFamily={mono} fontSize={13} fontWeight={700}>
              STARTUP
            </text>
            <text x={250} y={200} textAnchor="middle" fill={IEFE.chalk} fontFamily={jakarta} fontSize={16} fontWeight={800}>
              ECOSYSTEM
            </text>
          </svg>

          {frame >= defStart && (
            <div
              style={{
                marginTop: 8,
                backgroundColor: IEFE.obsidian,
                border: `1.5px solid ${IEFE.amber}`,
                borderRadius: 14,
                padding: "12px 18px",
                opacity: defPop,
                width: "100%",
              }}
            >
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber, fontWeight: 700 }}>
                2-MARK DEFINITION // 6 DOMAINS = 1 NETWORK
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk, marginTop: 4, lineHeight: 1.3 }}>
                Interconnected web of policy, finance, culture, supports, talent & markets.
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

const Scene2PolicyDomain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const lawsStart = secToFrame(26.637 - 22.562);
  const lawsPop = spring({ frame: Math.max(0, frame - lawsStart), fps, config: { damping: 14, stiffness: 140 } });
  const codeStart = secToFrame(35.65 - 22.562);
  const codeBar = interpolate(frame, [codeStart, codeStart + 24], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div
        style={{
          backgroundColor: IEFE.slate,
          border: `2.5px solid ${IEFE.amber}`,
          borderRadius: 22,
          padding: "26px",
          opacity: headerPop,
          transform: `translateY(${(1 - headerPop) * 30}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.amber}22`, border: `2px solid ${IEFE.amber}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Scale size={30} color={IEFE.amber} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>DOMAIN 01 // NODE ACTIVE</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Policy & Regulatory</div>
          </div>
        </div>

        {frame >= lawsStart && (
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14, opacity: lawsPop }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <BrandBadge label="Company Act 2063" sub="OCR" color={IEFE.amber} />
              <BrandBadge label="ETA 2063" sub="Digital" color={IEFE.cyan} />
              <BrandBadge label="NRB" sub="Fintech License" color={IEFE.emerald} />
            </div>
            <div style={{ backgroundColor: IEFE.obsidian, borderRadius: 14, padding: "16px 18px", border: `1.5px solid ${IEFE.border}`, display: "flex", alignItems: "center", gap: 12 }}>
              <Landmark size={24} color={IEFE.amber} />
              <span style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 700, color: IEFE.chalk }}>
                OCR registration + NRB licensing = legal startup rails.
              </span>
            </div>
          </div>
        )}

        {frame >= codeStart && (
          <div style={{ marginTop: 22, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "18px", border: `1.5px solid ${IEFE.emerald}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: mono, fontSize: 15, color: IEFE.emerald, fontWeight: 700 }}>
              <span>SHIPPING CODE</span>
              <span>VS. PAPERWORK</span>
            </div>
            <div style={{ height: 14, borderRadius: 99, backgroundColor: IEFE.slate, marginTop: 10, overflow: "hidden" }}>
              <div style={{ width: `${codeBar}%`, height: "100%", backgroundColor: IEFE.emerald }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 700, color: IEFE.chalk, marginTop: 10 }}>
              Clear rules let founders build instead of fighting red tape.
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene3FinanceTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const trapStart = secToFrame(43.125 - 39.987);
  const trapPop = spring({ frame: Math.max(0, frame - trapStart), fps, config: { damping: 11, stiffness: 190 } });
  const unlockStart = secToFrame(47.825 - 39.987);
  const unlockPop = spring({ frame: Math.max(0, frame - unlockStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "26px", opacity: headPop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.emerald}22`, border: `2px solid ${IEFE.emerald}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Banknote size={30} color={IEFE.emerald} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.emerald }}>DOMAIN 02 // CAPITAL ACCESS</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Finance & Capital</div>
          </div>
        </div>

        {frame >= trapStart && (
          <div
            style={{
              marginTop: 22,
              backgroundColor: "rgba(230, 57, 70, 0.12)",
              border: `2px solid ${IEFE.red}`,
              borderRadius: 18,
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${0.92 + 0.08 * trapPop})`,
              opacity: trapPop,
            }}
          >
            <div style={{ maxWidth: "74%" }}>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>BANK COLLATERAL TRAP</div>
              <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                No land title? Traditional banks say NO.
              </div>
            </div>
            <Img src={staticFile("shared_assets/sticker_shock.png")} style={{ width: 96, height: 96, objectFit: "contain" }} />
          </div>
        )}

        {frame >= unlockStart && (
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12, opacity: unlockPop }}>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.amber, fontWeight: 700 }}>STARTUP FUNDING STACK</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {["Bootstrapping", "Angel Investors", "Venture Capital"].map((item) => (
                <div
                  key={item}
                  style={{
                    backgroundColor: IEFE.obsidian,
                    border: `2px solid ${IEFE.emerald}`,
                    borderRadius: 14,
                    padding: "16px 10px",
                    textAlign: "center",
                    fontFamily: jakarta,
                    fontSize: 20,
                    fontWeight: 800,
                    color: IEFE.chalk,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene4CultureAndTip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const curveStart = secToFrame(56.062 - 52.837);
  const curveP = interpolate(frame, [curveStart, curveStart + 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tipStart = secToFrame(62.575 - 52.837);
  const tipPop = spring({ frame: Math.max(0, frame - tipStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "26px", opacity: headPop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.cyan}22`, border: `2px solid ${IEFE.cyan}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Flame size={30} color={IEFE.cyan} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>DOMAIN 03 // MINDSET</div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk }}>Entrepreneurial Culture</div>
          </div>
        </div>

        {/* Failure -> Data SVG Chart */}
        {frame >= curveStart && (
          <div style={{ marginTop: 20, backgroundColor: IEFE.obsidian, borderRadius: 16, padding: "16px 20px", border: `1.5px solid ${IEFE.border}` }}>
            <svg width={840} height={150} viewBox="0 0 840 150">
              <path
                d="M 30 110 Q 180 140 310 95 T 580 55 T 800 22"
                fill="none"
                stroke={IEFE.emerald}
                strokeWidth={5}
                strokeDasharray={900}
                strokeDashoffset={900 * (1 - curveP)}
              />
              <circle cx={210} cy={120} r={10} fill={IEFE.red} opacity={curveP} />
              <text x={210} y={96} textAnchor="middle" fill={IEFE.red} fontFamily={mono} fontSize={14} fontWeight={700}>
                FAILURE = DATA
              </text>
              <circle cx={780} cy={26} r={10} fill={IEFE.emerald} opacity={curveP} />
              <text x={720} y={54} textAnchor="middle" fill={IEFE.emerald} fontFamily={mono} fontSize={14} fontWeight={700}>
                BIM STARTUP
              </text>
            </svg>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 700, color: IEFE.chalk }}>
              Honest failure = learning data, not shame.
            </div>
          </div>
        )}

        {frame >= tipStart && (
          <div
            style={{
              marginTop: 18,
              backgroundColor: `${IEFE.amber}18`,
              border: `2px solid ${IEFE.amber}`,
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: tipPop,
            }}
          >
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>EXAM HACK // 5-10 MARKS</div>
              <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                1. Exact Definition → 2. Cite Nepal Laws
              </div>
            </div>
            <Img src={staticFile("shared_assets/sticker_boss.png")} style={{ width: 88, height: 88, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel11Comp: React.FC = () => {
  const s2 = secToFrame(22.562);
  const s3 = secToFrame(39.987);
  const s4 = secToFrame(52.837);
  const s5 = secToFrame(67.95);
  const total = 2160;

  const thuds = [0, s2, s3, s4, s5];
  const clicks = [secToFrame(5.85), secToFrame(10.512), secToFrame(26.637), secToFrame(47.825), secToFrame(56.062)];

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 1.3" archetypeTag="NODE NETWORK #11" accent={IEFE.amber} />

      <Audio src={staticFile("reel11/vo_reel11.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_iefe.mp3")} volume={0.08} loop />

      {thuds.map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={40}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      {clicks.map((f) => (
        <Sequence key={`click-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("shared_assets/sfx_click.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(43.125)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_trap_deny.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1HookAndWeb />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2PolicyDomain />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3FinanceTrap />
      </Sequence>
      <Sequence from={s4} durationInFrames={s5 - s4}>
        <Scene4CultureAndTip />
      </Sequence>
      <Sequence from={s5} durationInFrames={total - s5}>
        <IefeOutroCard takeaway="Definition First -> Isenberg Domains 1-3 + Nepal Laws" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
