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
import { CheckCircle2, FlaskConical, Handshake, Layers, ShieldAlert, TrendingUp } from "lucide-react";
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
import cues from "../public/reel14/cues_reel14.json";

const Scene1DebateHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const trapPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 11, stiffness: 190 } });
  const upStart = secToFrame(6.3);
  const upPop = spring({ frame: Math.max(0, frame - upStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "24px", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.red }}>FORENSIC AUDIT // ICT RISKS</div>
        <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>
          Borderless Tech vs. Local Fragility
        </div>

        <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 16, padding: "16px" }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.emerald, fontWeight: 700 }}>UPSIDE</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>Global Exports</div>
          </div>
          <div style={{ backgroundColor: "rgba(230,57,70,0.14)", border: `2px solid ${IEFE.red}`, borderRadius: 16, padding: "16px", transform: `scale(${0.92 + 0.08 * trapPop})` }}>
            <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.red, fontWeight: 700 }}>THREAT</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 6 }}>OTP Scams & Blackouts</div>
          </div>
        </div>

        {frame >= upStart && (
          <div style={{ marginTop: 18, backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.amber}`, borderRadius: 16, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: upPop }}>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, maxWidth: "74%" }}>
              Roles 5–7 + Critical Audit = 5M → 10M Upgrade
            </div>
            <Img src={staticFile("shared_assets/sticker_trap.png")} style={{ width: 84, height: 84, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene2Roles5And6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop5 = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const r6Start = secToFrame(21.887 - 12.488);
  const pop6 = spring({ frame: Math.max(0, frame - r6Start), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.cyan}`, borderRadius: 22, padding: "22px", opacity: pop5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Layers size={28} color={IEFE.cyan} />
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>ROLE 05 // DIGITAL MODELS</div>
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
            Multi-Sided Platforms, SaaS & Wallets
          </div>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 600, color: IEFE.grey, marginTop: 6 }}>
            Scale globally without owning physical taxis or retail shops.
          </div>
        </div>

        {frame >= r6Start && (
          <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px", opacity: pop6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <FlaskConical size={28} color={IEFE.amber} />
              <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>ROLE 06 // FASTER PMF</div>
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>
              Live A/B Testing in Hours
            </div>
            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.border}`, borderRadius: 12, padding: "12px", textAlign: "center", fontFamily: mono, fontSize: 16, color: IEFE.grey }}>
                CHECKOUT A: 32%
              </div>
              <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 12, padding: "12px", textAlign: "center", fontFamily: mono, fontSize: 16, color: IEFE.emerald, fontWeight: 700 }}>
                CHECKOUT B: 68% ✓
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene3VirtualFunding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const deckStart = secToFrame(33.55 - 30.8);
  const deckPop = spring({ frame: Math.max(0, frame - deckStart), fps, config: { damping: 14, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.amber}`, borderRadius: 22, padding: "26px", opacity: pop }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: `${IEFE.amber}22`, border: `2px solid ${IEFE.amber}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Handshake size={30} color={IEFE.amber} />
          </div>
          <div>
            <div style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.amber }}>ROLE 07 // VIRTUAL FUNDING</div>
            <div style={{ fontFamily: jakarta, fontSize: 32, fontWeight: 800, color: IEFE.chalk }}>Cloud Pitch & Data Rooms</div>
          </div>
        </div>

        {frame >= deckStart && (
          <div style={{ marginTop: 22, backgroundColor: IEFE.obsidian, border: `1.5px solid ${IEFE.cyan}`, borderRadius: 18, padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: deckPop }}>
            <div style={{ maxWidth: "74%" }}>
              <div style={{ fontFamily: jakarta, fontSize: 23, fontWeight: 800, color: IEFE.chalk }}>
                Nepali founders pitch diaspora angels over video calls.
              </div>
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                <BrandBadge label="Cloud Deck" color={IEFE.cyan} />
                <BrandBadge label="Data Room" color={IEFE.amber} />
              </div>
            </div>
            <Img src={staticFile("shared_assets/sticker_chef.png")} style={{ width: 88, height: 88, objectFit: "contain" }} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Scene4CriticalAudit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prosPop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const consStart = secToFrame(43.85 - 39.675);
  const consPop = spring({ frame: Math.max(0, frame - consStart), fps, config: { damping: 14, stiffness: 140 } });
  const verdStart = secToFrame(49.225 - 39.675);
  const verdPop = spring({ frame: Math.max(0, frame - verdStart), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ padding: "190px 56px 500px 56px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.emerald}`, borderRadius: 18, padding: "18px 20px", opacity: prosPop, display: "flex", alignItems: "center", gap: 12 }}>
          <CheckCircle2 size={28} color={IEFE.emerald} />
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.emerald }}>PROS</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Slashes CapEx & boosts global exports</div>
          </div>
        </div>

        {frame >= consStart && (
          <div style={{ backgroundColor: "rgba(230,57,70,0.12)", border: `2px solid ${IEFE.red}`, borderRadius: 18, padding: "18px 20px", opacity: consPop, display: "flex", alignItems: "center", gap: 12 }}>
            <ShieldAlert size={28} color={IEFE.red} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.red }}>CONS</div>
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>Cyber/OTP scams, rural divide & global rivals</div>
            </div>
          </div>
        )}

        {frame >= verdStart && (
          <div style={{ backgroundColor: IEFE.obsidian, border: `2.5px solid ${IEFE.amber}`, borderRadius: 18, padding: "18px 20px", opacity: verdPop, display: "flex", alignItems: "center", gap: 12 }}>
            <TrendingUp size={28} color={IEFE.amber} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.amber }}>10-MARK CRITICAL CONCLUSION</div>
              <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
                ICT beats geography, but needs collateral-free finance & agile policy.
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Reel14Comp: React.FC = () => {
  const s2 = secToFrame(12.488);
  const s3 = secToFrame(30.8);
  const s4 = secToFrame(39.675);
  const s5 = secToFrame(56.175);
  const total = 1815;

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.red} />
      <IefeOwlBug topicTag="IEFE // IT248 1.3" archetypeTag="FORENSIC AUDIT #14" accent={IEFE.red} />

      <Audio src={staticFile("reel14/vo_reel14.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.08} loop />

      {[0, s2, s3, s4, s5].map((f) => (
        <Sequence key={`thud-${f}`} from={f} durationInFrames={40}>
          <Audio src={staticFile("shared_assets/sfx_sub_thud.wav")} volume={0.4} />
        </Sequence>
      ))}
      <Sequence from={secToFrame(43.85)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_deny.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}>
        <Scene1DebateHook />
      </Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}>
        <Scene2Roles5And6 />
      </Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}>
        <Scene3VirtualFunding />
      </Sequence>
      <Sequence from={s4} durationInFrames={s5 - s4}>
        <Scene4CriticalAudit />
      </Sequence>
      <Sequence from={s5} durationInFrames={total - s5}>
        <IefeOutroCard takeaway="5M -> 10M Formula: Pros + Cons + Critical Conclusion" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.amber} />
      <IefeProgressBar accent={IEFE.red} />
    </AbsoluteFill>
  );
};
