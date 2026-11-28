import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Award, Code2, Network, QrCode, Swords, TrendingUp } from "lucide-react";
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
import cues from "../public/reel16/cues_reel16.json";

const Scene1RivalryIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });
  const danhofStart = secToFrame(4.875);
  const danhofPop = spring({ frame: Math.max(0, frame - danhofStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "195px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>FINTECH DUEL // 8-YEAR GAP</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          How Did Khalti Win Youth Share?
        </div>

        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, alignItems: "center" }}>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "18px", textAlign: "center" }}>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.emerald }}>eSewa</div>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.grey, marginTop: 4 }}>2009 PIONEER</div>
          </div>
          <div style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, color: IEFE.amber }}>VS</div>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.cyan}`, borderRadius: 16, padding: "18px", textAlign: "center" }}>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.cyan }}>Khalti</div>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.grey, marginTop: 4 }}>2017 CHALLENGER</div>
          </div>
        </div>

        {frame >= danhofStart && (
          <div style={{ marginTop: 20, backgroundColor: `${IEFE.amber}18`, border: `1.5px solid ${IEFE.amber}`, borderRadius: 14, padding: "14px 18px", opacity: danhofPop }}>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, textAlign: "center" }}>
              5-Mark Secret: Map Both to Danhof's Types!
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2EsewaCorner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const typeStart = secToFrame(14.088 - 9.375);
  const typePop = spring({ frame: Math.max(0, frame - typeStart), fps, config: { damping: 14, stiffness: 140 } });
  const weapStart = secToFrame(19.1 - 9.375);
  const weapPop = spring({ frame: Math.max(0, frame - weapStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "195px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.emerald}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Award size={32} color={IEFE.emerald} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>LEFT CORNER // F1SOFT (2009)</div>
              <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>eSewa</div>
            </div>
          </div>
          {frame >= typeStart && (
            <Img src={staticFile("shared_assets/sticker_pirate.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
          )}
        </div>

        {frame >= typeStart && (
          <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 14, padding: "14px 18px", opacity: typePop }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>DANHOF CLASSIFICATION</div>
            <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Innovative Entrepreneur (First-Mover)
            </div>
          </div>
        )}

        {frame >= weapStart && (
          <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10, opacity: weapPop }}>
            <BrandBadge label="Agent Network" color={IEFE.emerald} />
            <BrandBadge label="Fonepay QR" color={IEFE.red} />
            <BrandBadge label="Deep Utilities" color={IEFE.amber} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene3KhaltiCorner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const typeStart = secToFrame(31.825 - 26.962);
  const typePop = spring({ frame: Math.max(0, frame - typeStart), fps, config: { damping: 14, stiffness: 140 } });
  const weapStart = secToFrame(36.938 - 26.962);
  const weapPop = spring({ frame: Math.max(0, frame - weapStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "195px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Swords size={32} color={IEFE.cyan} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>RIGHT CORNER // SPARROW PAY (2017)</div>
              <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>Khalti</div>
            </div>
          </div>
          {frame >= weapStart && (
            <Img src={staticFile("shared_assets/sticker_smirk.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
          )}
        </div>

        {frame >= typeStart && (
          <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.cyan}`, borderRadius: 14, padding: "14px 18px", opacity: typePop }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.cyan, fontWeight: 700 }}>DANHOF CLASSIFICATION</div>
            <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              Imitative-Adaptive Entrepreneur
            </div>
          </div>
        )}

        {frame >= weapStart && (
          <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10, opacity: weapPop }}>
            <BrandBadge label="Youth UX" color={IEFE.cyan} />
            <BrandBadge label="Instant KYC" color={IEFE.emerald} />
            <BrandBadge label="Clean Dev APIs" color={IEFE.violet} />
            <BrandBadge label="Ticketing" color={IEFE.amber} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene4Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const takeStart = secToFrame(48.562 - 43.125);
  const takePop = spring({ frame: Math.max(0, frame - takeStart), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "195px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>SHARED REVENUE MODEL</div>
        <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 10 }}>
          <BrandBadge label="Merchant Commissions" color={IEFE.emerald} />
          <BrandBadge label="Utility Fees" color={IEFE.amber} />
          <BrandBadge label="B2B APIs" color={IEFE.cyan} />
        </div>

        {frame >= takeStart && (
          <div style={{ marginTop: 22, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 18, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: takePop }}>
            <div style={{ maxWidth: "74%" }}>
              <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.amber, fontWeight: 700 }}>5-MARK VERDICT</div>
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                eSewa: Pain → Trust. Khalti: UX & APIs → Market Share.
              </div>
            </div>
            <Img src={staticFile("shared_assets/sticker_win.png")} style={{ width: 86, height: 86, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel16Comp: React.FC = () => {
  const s2 = secToFrame(9.375);
  const s3 = secToFrame(26.962);
  const s4 = secToFrame(43.125);
  const s5 = secToFrame(56.05);
  const total = 1800;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.amber} />
      <IefeOwlBug topicTag="IEFE // IT248 1.4" archetypeTag="SPLIT DUEL #16" accent={IEFE.amber} />

      <Audio src={staticFile("reel16/vo_reel16.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_arena.mp3")} volume={0.08} loop />

      <Sequence from={0} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_versus_hit.wav")} volume={0.45} />
      </Sequence>
      {[s2, s3, s4, s5].map((f) => (
        <Sequence key={`hit-${f}`} from={f} durationInFrames={35}>
          <Audio src={staticFile("shared_assets/sfx_arena_hit.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={s4} durationInFrames={25}>
        <Audio src={staticFile("shared_assets/sfx_coins.wav")} volume={0.38} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1RivalryIntro />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2EsewaCorner />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3KhaltiCorner />
      </Sequence>
      <Sequence from={s4} durationInFrames={s5 - s4}>
        <Scene4Verdict />
      </Sequence>
      <Sequence from={s5} durationInFrames={total - s5}>
        <IefeOutroCard takeaway="eSewa = Innovative | Khalti = Imitative-Adaptive" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.amber} />
    </AbsoluteFill>
  );
};
