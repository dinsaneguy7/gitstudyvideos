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
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";
import {
  Building2,
  Cpu,
  Globe,
  HardHat,
  Layers,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: spaceMono } = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const COLORS = {
  obsidian: "#0A0E17",
  slate: "#131B2E",
  chalk: "#F5F5F3",
  grey: "#8C96A6",
  red: "#E63946",
  amber: "#FFB800",
  grid: "#1D2842",
  traceDim: "#2A3958",
};

export const REEL4_DURATION = 2040;

type WaypointData = {
  index: number;
  start: number;
  duration: number;
  code: string;
  title: string;
  traditional: string;
  it: string;
  analogy: string;
  caption: string;
  sfx: "key_tap.wav" | "ui_ping.wav" | "sub_thud.wav";
  sticker?: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
};

const WAYPOINTS: WaypointData[] = [
  {
    index: 1,
    start: 533,
    duration: 157,
    code: "WP-01",
    title: "CORE PRODUCT",
    traditional: "Physical goods & brick-and-mortar services",
    it: "Software, AI, cloud & digital platforms",
    analogy: "You can't download a momo—unless it's a delivery app.",
    caption: "01. Core Product: Physical goods vs Code & Cloud",
    sfx: "key_tap.wav",
    icon: Layers,
  },
  {
    index: 2,
    start: 690,
    duration: 135,
    code: "WP-02",
    title: "CAPITAL NEEDED",
    traditional: "High CapEx: showroom rent, stock & machinery",
    it: "Low initial capital: laptop, cloud credits & code",
    analogy: "No prime-chowk rent—just Wi-Fi and caffeine.",
    caption: "02. Capital: Heavy rent & stock vs Laptop & Wi-Fi",
    sfx: "ui_ping.wav",
    icon: Building2,
  },
  {
    index: 3,
    start: 825,
    duration: 176,
    code: "WP-03",
    title: "MARGINAL COST OF SCALING",
    traditional: "High per-unit cost (materials + labor per item)",
    it: "Near-zero marginal cost to replicate software",
    analogy: "1,000 cakes need 1,000 ovens; 1,000 users need 1 server.",
    caption: "03. Marginal Cost: Flour per cake vs Near-zero per user",
    sfx: "sub_thud.wav",
    sticker: "reel4/sticker_awe.png",
    icon: Zap,
  },
  {
    index: 4,
    start: 1001,
    duration: 150,
    code: "WP-04",
    title: "SPEED & REACH",
    traditional: "Linear growth via local foot traffic",
    it: "Exponential growth & instant nationwide scale",
    analogy: "A corner shop serves one ward; eSewa serves Nepal.",
    caption: "04. Speed & Reach: Street-by-street vs Nationwide overnight",
    sfx: "key_tap.wav",
    icon: TrendingUp,
  },
  {
    index: 5,
    start: 1151,
    duration: 162,
    code: "WP-05",
    title: "GEOGRAPHY",
    traditional: "Location-bound; tied to physical storefront",
    it: "Location-independent; build anywhere, sell globally",
    analogy: "Fusemachines & Leapfrog export AI from Kathmandu.",
    caption: "05. Geography: Local foot traffic vs Global from Kathmandu",
    sfx: "ui_ping.wav",
    icon: Globe,
  },
  {
    index: 6,
    start: 1313,
    duration: 162,
    code: "WP-06",
    title: "KEY RESOURCES",
    traditional: "Land, raw materials & manual labor",
    it: "Intellectual property (IP), code, data & engineers",
    analogy: "Your warehouse is a GitHub repository.",
    caption: "06. Resources: Land & labor vs IP, Data & Engineers",
    sfx: "key_tap.wav",
    icon: HardHat,
  },
  {
    index: 7,
    start: 1475,
    duration: 173,
    code: "WP-07",
    title: "RISK NATURE",
    traditional: "Inventory spoilage, supply-chain & fixed rent",
    it: "Tech obsolescence, cyber-risk & rapid disruption",
    analogy: "Milk expires in 3 days; an unpatched API in 3 minutes.",
    caption: "07. Risk: Spoiling inventory vs Unpatched APIs",
    sfx: "sub_thud.wav",
    icon: ShieldAlert,
  },
  {
    index: 8,
    start: 1648,
    duration: 164,
    code: "WP-08",
    title: "EXIT & VALUATION",
    traditional: "Asset-based multiples & steady cashflow",
    it: "High-multiple equity, M&A or IPO on ARR & users",
    analogy: "Shops sell for their shelves; startups for their future.",
    caption: "08. Valuation: Physical assets vs User growth & ARR",
    sfx: "ui_ping.wav",
    icon: Cpu,
  },
];

const IefeMonogram: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg
    viewBox="-15 -15 130 130"
    width={size}
    height={size}
    role="img"
    aria-label="IEFE Monogram"
  >
    <rect x="-15" y="-15" width="130" height="130" rx="18" fill={COLORS.obsidian} stroke={COLORS.traceDim} strokeWidth="3" />
    <polygon points="12,10 31,10 31,21.5 21,16.5 26,28 22.5,44.5 31,53 31,90 12,90" fill={COLORS.amber} />
    <polygon points="41.5,10 88,10 88,30 55.5,30 61.5,16.5 50.5,23.5 41.5,22" fill={COLORS.chalk} />
    <polygon points="58,41 84.5,41 84.5,60.5 59,60.5 59,54.5 54.5,48.5" fill={COLORS.chalk} />
    <polygon points="56,71.5 88,71.5 88,90 41.5,90" fill={COLORS.chalk} />
    <polygon points="32,34.5 37,38.5 32,39.2" fill={COLORS.amber} />
    <polygon points="50,34.5 45,38.5 50,39.2" fill={COLORS.amber} />
    <polygon points="38,39.8 41,43.2 44,39.8 41,49.5" fill={COLORS.amber} />
  </svg>
);

const BlueprintCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.6) % 60;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: `
            linear-gradient(to right, ${COLORS.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${COLORS.grid} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `${drift}px ${drift}px`,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -60,
          backgroundImage: `radial-gradient(${COLORS.amber}22 1.5px, transparent 1.5px)`,
          backgroundSize: "180px 180px",
          backgroundPosition: `${drift}px ${drift}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.amber}14 0%, transparent 70%)`,
          left: 190 + Math.sin(frame / 55) * 40,
          top: 320 + Math.cos(frame / 65) * 50,
          filter: "blur(36px)",
        }}
      />
    </AbsoluteFill>
  );
};

const ShopTableVaseSvg: React.FC = () => (
  <svg viewBox="0 0 220 180" width="210" height="170">
    {/* Wooden shop table */}
    <rect x="20" y="108" width="180" height="16" rx="4" fill="#8B5A2B" stroke={COLORS.chalk} strokeWidth="2" />
    <rect x="34" y="124" width="14" height="44" rx="2" fill="#6E4420" />
    <rect x="172" y="124" width="14" height="44" rx="2" fill="#6E4420" />
    <line x1="28" y1="114" x2="192" y2="114" stroke="#B67E46" strokeWidth="2" opacity="0.6" />
    {/* Ceramic Vase */}
    <path
      d="M92,108 C80,92 80,68 96,54 L94,38 L126,38 L124,54 C140,68 140,92 128,108 Z"
      fill="#2A3958"
      stroke={COLORS.chalk}
      strokeWidth="2.5"
    />
    <ellipse cx="110" cy="38" rx="16" ry="5" fill={COLORS.slate} stroke={COLORS.chalk} strokeWidth="2" />
    <path d="M90,82 Q110,90 130,82" fill="none" stroke={COLORS.red} strokeWidth="3" />
    {/* Price tag */}
    <rect x="142" y="72" width="44" height="22" rx="4" fill={COLORS.slate} stroke={COLORS.grey} strokeWidth="1.5" />
    <text x="164" y="87" fill={COLORS.chalk} fontSize="11" fontFamily={spaceMono} textAnchor="middle">
      NPR 500
    </text>
  </svg>
);

const TechStackSvg: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 0.55 + Math.sin(frame / 6) * 0.45;
  return (
    <svg viewBox="0 0 240 180" width="230" height="170">
      {/* Cell Tower */}
      <line x1="184" y1="42" x2="164" y2="150" stroke={COLORS.chalk} strokeWidth="3" />
      <line x1="184" y1="42" x2="204" y2="150" stroke={COLORS.chalk} strokeWidth="3" />
      <line x1="170" y1="115" x2="198" y2="115" stroke={COLORS.amber} strokeWidth="2" />
      <line x1="175" y1="82" x2="193" y2="82" stroke={COLORS.amber} strokeWidth="2" />
      <circle cx="184" cy="38" r="6" fill={COLORS.amber} />
      <path d="M164,28 A26,26 0 0,1 204,28" fill="none" stroke={COLORS.amber} strokeWidth="2.5" opacity={pulse} />
      <path d="M154,18 A38,38 0 0,1 214,18" fill="none" stroke={COLORS.amber} strokeWidth="2" opacity={pulse * 0.7} />

      {/* Glowing Keyboard */}
      <rect x="14" y="106" width="126" height="46" rx="8" fill={COLORS.slate} stroke={COLORS.amber} strokeWidth="2.5" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect key={k} x={24 + k * 18} y="116" width="13" height="10" rx="2" fill={COLORS.amber} opacity={0.85} />
      ))}
      <rect x="34" y="132" width="84" height="10" rx="3" fill={COLORS.chalk} opacity="0.8" />

      {/* Smartphone */}
      <rect x="92" y="24" width="52" height="86" rx="10" fill={COLORS.obsidian} stroke={COLORS.amber} strokeWidth="2.5" />
      <rect x="99" y="34" width="38" height="62" rx="4" fill={COLORS.slate} />
      <text x="118" y="62" fill={COLORS.amber} fontSize="12" fontWeight="700" fontFamily={spaceMono} textAnchor="middle">
        {"</>"}
      </text>
      <text x="118" y="78" fill={COLORS.chalk} fontSize="9" fontFamily={spaceMono} textAnchor="middle">
        API
      </text>
    </svg>
  );
};

const BrandBadge: React.FC<{ name: string; tag: string; color: string }> = ({ name, tag, color }) => (
  <div
    style={{
      padding: "12px 18px",
      borderRadius: 14,
      backgroundColor: COLORS.slate,
      border: `2px solid ${color}`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minWidth: 185,
      boxShadow: `0 0 24px ${color}22`,
    }}
  >
    <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 24, color: COLORS.chalk }}>{name}</div>
    <div style={{ fontFamily: spaceMono, fontSize: 15, color }}>{tag}</div>
  </div>
);

const CaptionBar: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      right: 60,
      top: 1275,
      minHeight: 110,
      padding: "18px 28px",
      borderRadius: 18,
      backgroundColor: "rgba(19, 27, 46, 0.94)",
      border: `2px solid ${COLORS.amber}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      boxShadow: "0 14px 35px rgba(0,0,0,0.5)",
    }}
  >
    <span style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 30, lineHeight: 1.28, color: COLORS.chalk }}>
      {text}
    </span>
  </div>
);

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });
  const punchline = frame >= 153; // ~5.1s
  const traceProgress = interpolate(frame, [10, 90], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 205 }}>
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 20,
            color: COLORS.amber,
            letterSpacing: 2,
            marginBottom: 10,
          }}
        >
          BLUEPRINT // TRADITIONAL VS IT ENTREPRENEURSHIP
        </div>
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 48, lineHeight: 1.14, color: COLORS.chalk }}>
          SAME HUSTLE.{" "}
          <span style={{ color: COLORS.amber }}>DIFFERENT ENGINE.</span>
        </div>
      </div>

      {/* Node Network Visual Metaphor */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 390,
          height: 540,
          borderRadius: 28,
          backgroundColor: `${COLORS.slate}EE`,
          border: `2px solid ${COLORS.traceDim}`,
          padding: 30,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `scale(${0.92 + pop * 0.08})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "44%" }}>
            <div style={{ fontFamily: spaceMono, fontSize: 18, color: COLORS.red, marginBottom: 8 }}>
              NODE A // PHYSICAL
            </div>
            <ShopTableVaseSvg />
            <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 24, color: COLORS.chalk, marginTop: 8 }}>
              Table & Vase
            </div>
          </div>

          <div style={{ width: "12%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 999,
                backgroundColor: COLORS.amber,
                color: COLORS.obsidian,
                fontFamily: spaceMono,
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              VS
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "44%" }}>
            <div style={{ fontFamily: spaceMono, fontSize: 18, color: COLORS.amber, marginBottom: 8 }}>
              NODE B // DIGITAL
            </div>
            <TechStackSvg frame={frame} />
            <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 24, color: COLORS.chalk, marginTop: 8 }}>
              Keyboard, Phone & Tower
            </div>
          </div>
        </div>

        {/* Animated Blueprint Trace */}
        <svg viewBox="0 0 880 56" width="100%" height="56">
          <line x1="40" y1="28" x2="840" y2="28" stroke={COLORS.traceDim} strokeWidth="4" strokeDasharray="10 10" />
          <line
            x1="40"
            y1="28"
            x2={40 + 800 * traceProgress}
            y2="28"
            stroke={COLORS.amber}
            strokeWidth="5"
          />
          <circle cx="40" cy="28" r="10" fill={COLORS.red} />
          <circle cx={40 + 800 * traceProgress} cy="28" r="10" fill={COLORS.amber} />
        </svg>

        <div
          style={{
            padding: "18px 22px",
            borderRadius: 16,
            backgroundColor: COLORS.obsidian,
            border: `1.5px solid ${punchline ? COLORS.amber : COLORS.traceDim}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 26, color: COLORS.chalk }}>
              Both spot a need & take calculated risk.
            </div>
            <div style={{ fontFamily: spaceMono, fontSize: 20, color: COLORS.amber, marginTop: 6 }}>
              So why does one scale to millions overnight?
            </div>
          </div>
          {punchline && (
            <Img
              src={staticFile("reel4/sticker_think.png")}
              style={{ width: 112, height: 112, objectFit: "contain" }}
            />
          )}
        </div>
      </div>

      <CaptionBar
        text={
          punchline
            ? "Both are businesses—so what's the real difference?"
            : "Shop table & vase VS glowing keyboard, phone & cell tower"
        }
      />
    </AbsoluteFill>
  );
};

const DefinitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, right: 60, top: 205 }}>
        <div style={{ fontFamily: spaceMono, fontSize: 20, color: COLORS.amber, letterSpacing: 2 }}>
          TU BIM // TECHNOPRENEURSHIP
        </div>
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 46, color: COLORS.chalk, marginTop: 8 }}>
          WHAT IS AN <span style={{ color: COLORS.amber }}>IT ENTREPRENEUR?</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 345,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `2px solid ${COLORS.amber}`,
          padding: 32,
          transform: `scale(${0.94 + pop * 0.06})`,
        }}
      >
        <div style={{ fontFamily: spaceMono, fontSize: 18, color: COLORS.amber, marginBottom: 10 }}>
          FORMAL TU DEFINITION
        </div>
        <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 31, lineHeight: 1.35, color: COLORS.chalk }}>
          A Technopreneur uses <span style={{ color: COLORS.amber }}>software, AI, cloud, or digital platforms</span> as the core product—not just social media ads.
        </div>

        <div
          style={{
            marginTop: 22,
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: COLORS.obsidian,
            borderLeft: `5px solid ${COLORS.amber}`,
            fontFamily: spaceMono,
            fontSize: 20,
            lineHeight: 1.4,
            color: COLORS.amber,
          }}
        >
          Selling momos on Facebook = shopkeeper. Building the delivery algorithm = technopreneur.
        </div>

        <div style={{ marginTop: 26, fontFamily: spaceMono, fontSize: 18, color: COLORS.grey, marginBottom: 14 }}>
          BENCHMARK EXAMPLES (CITE IN EXAM)
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
          <BrandBadge name="eSewa / F1Soft" tag="FINTECH PLATFORM" color="#22C55E" />
          <BrandBadge name="Pathao" tag="MOBILITY APP" color={COLORS.red} />
          <BrandBadge name="Fusemachines" tag="AI EDUCATION & SaaS" color={COLORS.amber} />
          <BrandBadge name="Leapfrog" tag="GLOBAL TECH EXPORT" color="#38BDF8" />
        </div>
      </div>

      <CaptionBar text="Technopreneur: software, AI & cloud as the core product (eSewa, Pathao, Fusemachines, Leapfrog)" />
    </AbsoluteFill>
  );
};

const WaypointScene: React.FC<{ wp: WaypointData }> = ({ wp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 170 } });
  const Icon = wp.icon;

  return (
    <AbsoluteFill>
      {/* Blueprint Waypoint Progress Rail */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 205,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {WAYPOINTS.map((item, idx) => {
          const active = item.index === wp.index;
          const done = item.index < wp.index;
          return (
            <React.Fragment key={item.code}>
              <div
                style={{
                  width: active ? 54 : 40,
                  height: active ? 54 : 40,
                  borderRadius: "50%",
                  backgroundColor: active ? COLORS.amber : done ? "#2A3958" : COLORS.slate,
                  border: `2px solid ${active || done ? COLORS.amber : COLORS.traceDim}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: spaceMono,
                  fontWeight: 700,
                  fontSize: active ? 22 : 17,
                  color: active ? COLORS.obsidian : COLORS.chalk,
                  boxShadow: active ? `0 0 22px ${COLORS.amber}66` : "none",
                }}
              >
                0{item.index}
              </div>
              {idx < WAYPOINTS.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 3,
                    backgroundColor: done ? COLORS.amber : COLORS.traceDim,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Waypoint Header */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 288, display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            backgroundColor: COLORS.slate,
            border: `2px solid ${COLORS.amber}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={38} color={COLORS.amber} strokeWidth={2.2} />
        </div>
        <div>
          <div style={{ fontFamily: spaceMono, fontSize: 19, color: COLORS.amber }}>
            {wp.code} // 8-POINT COMPARISON
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 42, color: COLORS.chalk }}>
            {wp.title}
          </div>
        </div>
      </div>

      {/* Node-to-Node Blueprint Comparison Card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 405,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          transform: `translateY(${(1 - pop) * 24}px)`,
          opacity: pop,
        }}
      >
        {/* Traditional Node */}
        <div
          style={{
            padding: "26px 30px",
            borderRadius: 24,
            backgroundColor: COLORS.slate,
            border: `2px solid ${COLORS.red}88`,
          }}
        >
          <div style={{ fontFamily: spaceMono, fontSize: 18, color: COLORS.red, marginBottom: 8 }}>
            TRADITIONAL ENTREPRENEURSHIP
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 32, lineHeight: 1.3, color: COLORS.chalk }}>
            {wp.traditional}
          </div>
        </div>

        {/* Connector Trace */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 22 }}>
          <div style={{ width: 4, height: 22, backgroundColor: COLORS.amber }} />
        </div>

        {/* IT Entrepreneurship Node */}
        <div
          style={{
            padding: "26px 30px",
            borderRadius: 24,
            backgroundColor: COLORS.slate,
            border: `2.5px solid ${COLORS.amber}`,
            boxShadow: `0 0 36px ${COLORS.amber}1F`,
          }}
        >
          <div style={{ fontFamily: spaceMono, fontSize: 18, color: COLORS.amber, marginBottom: 8 }}>
            IT ENTREPRENEURSHIP (TECHNOPRENEUR)
          </div>
          <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 33, lineHeight: 1.3, color: COLORS.chalk }}>
            {wp.it}
          </div>
        </div>

        {/* Witty Analogy + Optional Punchline Sticker */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 20,
            backgroundColor: COLORS.obsidian,
            border: `1.5px solid ${COLORS.traceDim}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: spaceMono, fontSize: 16, color: COLORS.grey, marginBottom: 6 }}>
              REALITY CHECK // ANALOGY
            </div>
            <div style={{ fontFamily: jakarta, fontWeight: 700, fontSize: 27, lineHeight: 1.35, color: COLORS.amber }}>
              "{wp.analogy}"
            </div>
          </div>
          {wp.sticker && (
            <Img
              src={staticFile(wp.sticker)}
              style={{ width: 118, height: 118, objectFit: "contain", flexShrink: 0 }}
            />
          )}
        </div>
      </div>

      <CaptionBar text={wp.caption} />
    </AbsoluteFill>
  );
};

const ExamTipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 14, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 300,
          padding: 36,
          borderRadius: 28,
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          transform: `scale(${0.92 + pop * 0.08})`,
          boxShadow: `0 0 48px ${COLORS.amber}26`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <Sparkles size={36} color={COLORS.amber} />
          <div style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.amber, fontWeight: 700 }}>
            TU BIM 5-MARK EXAM CHEAT CODE
          </div>
        </div>

        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 40, lineHeight: 1.25, color: COLORS.chalk }}>
          Draw the 8-row comparison table & cite{" "}
          <span style={{ color: COLORS.amber }}>eSewa, Pathao, or Fusemachines</span>.
        </div>

        <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {[
            "Core Product",
            "Capital",
            "Marginal Cost",
            "Speed/Reach",
            "Geography",
            "Resources",
            "Risk",
            "Valuation",
          ].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 16px",
                borderRadius: 12,
                backgroundColor: COLORS.obsidian,
                border: `1.5px solid ${COLORS.amber}88`,
                fontFamily: spaceMono,
                fontSize: 20,
                color: COLORS.chalk,
              }}
            >
              ✓ {tag}
            </div>
          ))}
        </div>
      </div>

      <CaptionBar text="Exam tip: draw this 8-point table and cite eSewa or Fusemachines!" />
    </AbsoluteFill>
  );
};

const BrandOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ fps, frame, config: { damping: 12, stiffness: 180 } });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 380,
          padding: "56px 36px",
          borderRadius: 32,
          backgroundColor: COLORS.slate,
          border: `3px solid ${COLORS.amber}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 28,
          transform: `scale(${0.86 + pop * 0.14})`,
          boxShadow: `0 0 70px ${COLORS.amber}33`,
        }}
      >
        <IefeMonogram size={170} />
        <div
          style={{
            fontFamily: jakarta,
            fontWeight: 800,
            fontSize: 52,
            lineHeight: 1.15,
            color: COLORS.chalk,
            letterSpacing: 1.5,
          }}
        >
          I EXPLAINED FOR{" "}
          <span style={{ color: COLORS.amber }}>YOUR EASE</span>
        </div>
        <div style={{ fontFamily: spaceMono, fontSize: 22, color: COLORS.grey }}>
          IT248 // UNIT 1 • ENTREPRENEURSHIP
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel4Comp: React.FC = () => {
  return (
    <AbsoluteFill>
      <BlueprintCanvas />

      {/* Audio: VO + BGM (-22dB / 0.08) */}
      <Audio src={staticFile("reel4/vo_reel4.mp3")} volume={1.0} />
      <Audio src={staticFile("reel4/bgm_reel4.mp3")} volume={0.08} loop />

      {/* Persistent Top-Left IEFE Monogram Bug (60, 60) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 60,
          display: "flex",
          alignItems: "center",
          gap: 14,
          zIndex: 50,
        }}
      >
        <IefeMonogram size={68} />
        <div style={{ fontFamily: jakarta, fontWeight: 800, fontSize: 26, color: COLORS.chalk, letterSpacing: 1 }}>
          IEFE
        </div>
      </div>

      {/* Top-Right Subject Tag inside Safe Header */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 72,
          padding: "8px 16px",
          borderRadius: 10,
          backgroundColor: COLORS.slate,
          border: `1.5px solid ${COLORS.amber}`,
          fontFamily: spaceMono,
          fontSize: 18,
          color: COLORS.amber,
          zIndex: 50,
        }}
      >
        IT248 // REEL 04
      </div>

      {/* Scene 1: 0s Visual Object Metaphor Hook */}
      <Sequence from={0} durationInFrames={242}>
        <Audio src={staticFile("reel4/sub_thud.wav")} volume={0.18} endAt={24} />
        <HookScene />
      </Sequence>

      {/* Scene 2: Technopreneur Definition & Nepali Examples */}
      <Sequence from={242} durationInFrames={291}>
        <Audio src={staticFile("reel4/ui_ping.wav")} volume={0.16} endAt={20} />
        <DefinitionScene />
      </Sequence>

      {/* Scenes 3-10: 8-Point Blueprint Waypoints */}
      {WAYPOINTS.map((wp) => (
        <Sequence key={wp.code} from={wp.start} durationInFrames={wp.duration}>
          <Audio src={staticFile(`reel4/${wp.sfx}`)} volume={0.18} endAt={22} />
          <WaypointScene wp={wp} />
        </Sequence>
      ))}

      {/* Scene 11: Exam Tip */}
      <Sequence from={1812} durationInFrames={140}>
        <Audio src={staticFile("reel4/key_tap.wav")} volume={0.18} endAt={15} />
        <ExamTipScene />
      </Sequence>

      {/* Scene 12: Brand Outro */}
      <Sequence from={1952} durationInFrames={88}>
        <Audio src={staticFile("reel4/sub_thud.wav")} volume={0.18} endAt={24} />
        <BrandOutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
