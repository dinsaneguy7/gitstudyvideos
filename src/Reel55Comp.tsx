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
import cues from "../public/reel55/cues_reel55.json";

const Scene1DilemmaHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const assetLightWins = frame >= secToFrame(7.037);

  return (
    <AbsoluteFill style={{ padding: "190px 52px 480px 52px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, height: "100%", justifyContent: "space-between", opacity: pop }}>
        <div style={{ fontFamily: mono, fontSize: 17, fontWeight: 700, color: IEFE.emerald }}>
          STRATEGIC DILEMMA // CAPEX VS ORCHESTRATION
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, flex: 1 }}>
          <div style={{ backgroundColor: IEFE.slate, border: `2.5px solid ${IEFE.red}`, borderRadius: 22, padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: assetLightWins ? 0.45 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.red }}>HEAVY CAPEX</span>
              <Img src={staticFile("shared_assets/clipart/cross_mark.svg")} style={{ width: 40, height: 40, objectFit: "contain" }} />
            </div>
            <Img src={staticFile("shared_assets/clipart/bus.svg")} style={{ width: 120, height: 120, objectFit: "contain", alignSelf: "center" }} />
            <div>
              <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk }}>Own Fleet &amp; Rails</div>
              <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 6 }}>Burns seed cash on trucks &amp; licenses</div>
            </div>
          </div>

          <div style={{ backgroundColor: IEFE.slate, border: `3px solid ${IEFE.emerald}`, borderRadius: 22, padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: assetLightWins ? `0 0 32px ${IEFE.emerald}33` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>ASSET-LIGHT</span>
              <Img src={staticFile("shared_assets/clipart/handshake.svg")} style={{ width: 44, height: 44, objectFit: "contain" }} />
            </div>
            <Img src={staticFile("shared_assets/clipart/globe_showing_asia_australia.svg")} style={{ width: 120, height: 120, objectFit: "contain", alignSelf: "center" }} />
            <div>
              <div style={{ fontFamily: jakarta, fontSize: 24, fontWeight: 800, color: IEFE.chalk }}>Orchestrate Vendors</div>
              <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 6 }}>Scale faster via SLAs &amp; 3PL partners</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${IEFE.emerald}`, borderRadius: 18, padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: jakarta, fontSize: 21, fontWeight: 800, color: IEFE.chalk }}>
            3 Keys: Vendor SLAs · 3PL Logistics · Auto-Scaling
          </div>
          <Img src={staticFile("shared_assets/gifs_extra/react_28.gif")} style={{ width: 76, height: 76, borderRadius: 12, objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2FailoverAnd3PL: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 13.738;
  const failoverActive = frame >= secToFrame(20.0 - base);
  const krishiOn = frame >= secToFrame(27.375 - base);
  const vanX = interpolate(frame - secToFrame(27.375 - base), [0, 140], [110, 700], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.cyan}`, borderRadius: 22, padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.cyan }}>
              1. MULTI-VENDOR FAILOVER TOPOLOGY
            </span>
            <span style={{ fontFamily: mono, fontSize: 13, color: failoverActive ? IEFE.emerald : IEFE.amber }}>
              {failoverActive ? "BACKUP ROUTE ACTIVE" : "SLA MONITORING"}
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            <BrandBadge label="AWS" color={IEFE.amber} sub="Primary" />
            <BrandBadge label="Azure" color={IEFE.cyan} sub="Failover" />
            <BrandBadge label="Fonepay" color={IEFE.red} sub="QR Rail" />
            <BrandBadge label="eSewa" color={IEFE.emerald} sub="Backup" />
            <BrandBadge label="Ncell" color={IEFE.violet} sub="OTP SMS" />
          </div>

          <svg viewBox="0 0 880 180" style={{ width: "100%", height: 180 }}>
            <rect x="0" y="0" width="880" height="180" rx="14" fill={IEFE.obsidian} />
            <rect x="30" y="60" width="170" height="60" rx="12" fill={IEFE.slate} stroke={IEFE.cyan} strokeWidth="2.5" />
            <text x="115" y="96" textAnchor="middle" fill={IEFE.chalk} fontFamily="sans-serif" fontSize="20" fontWeight="700">Startup API</text>

            <line x1="200" y1="75" x2="430" y2="42" stroke={failoverActive ? IEFE.red : IEFE.emerald} strokeWidth="4" strokeDasharray={failoverActive ? "8 6" : "none"} />
            <line x1="200" y1="105" x2="430" y2="138" stroke={failoverActive ? IEFE.emerald : IEFE.grey} strokeWidth="4" />

            <rect x="430" y="16" width="210" height="52" rx="10" fill={IEFE.slate} stroke={failoverActive ? IEFE.red : IEFE.emerald} strokeWidth="2" />
            <text x="535" y="48" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="17">
              {failoverActive ? "Gateway A: DOWN" : "Gateway A: 99.9%"}
            </text>

            <rect x="430" y="112" width="210" height="52" rx="10" fill={IEFE.slate} stroke={IEFE.emerald} strokeWidth="2.5" />
            <text x="535" y="144" textAnchor="middle" fill={IEFE.emerald} fontFamily="monospace" fontSize="17">
              Backup Rail: ON
            </text>

            <rect x="690" y="60" width="160" height="60" rx="12" fill={IEFE.slate} stroke={IEFE.emerald} strokeWidth="2.5" />
            <text x="770" y="96" textAnchor="middle" fill={IEFE.emerald} fontFamily="monospace" fontSize="18" fontWeight="700">0% Halts</text>
          </svg>
        </div>

        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${krishiOn ? IEFE.emerald : IEFE.border}`, borderRadius: 22, padding: "20px", opacity: krishiOn ? 1 : 0.3 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>
              2. ASSET-LIGHT 3PL // KRISHICLOUD COLD-CHAIN
            </span>
            <Img src={staticFile("shared_assets/clipart/package.svg")} style={{ width: 38, height: 38, objectFit: "contain" }} />
          </div>
          <svg viewBox="0 0 880 150" style={{ width: "100%", height: 150 }}>
            <rect x="0" y="0" width="880" height="150" rx="14" fill={IEFE.obsidian} />
            <line x1="90" y1="88" x2="790" y2="88" stroke={IEFE.emerald} strokeWidth="5" strokeDasharray="10 8" />
            <circle cx="90" cy="88" r="14" fill={IEFE.amber} />
            <text x="90" y="128" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="16">Kavre</text>
            <circle cx="440" cy="88" r="14" fill={IEFE.cyan} />
            <text x="440" y="128" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="16">Chitwan</text>
            <circle cx="790" cy="88" r="14" fill={IEFE.emerald} />
            <text x="790" y="128" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="16">Kathmandu</text>
            <rect x={vanX} y="32" width="110" height="38" rx="8" fill={IEFE.emerald} />
            <text x={vanX + 55} y="56" textAnchor="middle" fill={IEFE.obsidian} fontFamily="monospace" fontSize="15" fontWeight="700">3PL VAN</text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3AutoScaling: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 35.4;
  const activeNodes = Math.min(8, Math.max(2, Math.round(interpolate(frame, [0, 90], [2, 8], { extrapolateRight: "clamp" }))));
  const crashWarn = frame >= secToFrame(43.962 - base);
  const examTip = frame >= secToFrame(49.913 - base);

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.amber}`, borderRadius: 22, padding: "22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
                3. CAPACITY PLANNING // DASHAIN &amp; TIHAR SPIKE
              </div>
              <div style={{ fontFamily: jakarta, fontSize: 28, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
                Pre-Festival Load Test + Cloud Auto-Scaling ({activeNodes}/8 Nodes)
              </div>
            </div>
            <Img src={staticFile("shared_assets/clipart/chart_increasing.svg")} style={{ width: 52, height: 52, objectFit: "contain" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 18 }}>
            {Array.from({ length: 8 }).map((_, idx) => {
              const on = idx < activeNodes;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: on ? `${IEFE.emerald}22` : IEFE.obsidian,
                    border: `2px solid ${on ? IEFE.emerald : IEFE.border}`,
                    borderRadius: 14,
                    padding: "16px 10px",
                    textAlign: "center",
                    fontFamily: mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: on ? IEFE.emerald : IEFE.grey,
                  }}
                >
                  NODE #{idx + 1}
                  <div style={{ fontSize: 12, marginTop: 4 }}>{on ? "ONLINE" : "STANDBY"}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${crashWarn ? IEFE.red : IEFE.border}`, borderRadius: 20, padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: crashWarn ? 1 : 0.35 }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.red }}>SINGLE-VENDOR TRAP</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              1 Gateway + No Auto-Scale = Checkout Crash!
            </div>
          </div>
          <Img src={staticFile("shared_assets/clipart/shield.svg")} style={{ width: 50, height: 50, objectFit: "contain" }} />
        </div>

        <div style={{ backgroundColor: IEFE.obsidian, border: `2px solid ${examTip ? IEFE.emerald : IEFE.border}`, borderRadius: 20, padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: examTip ? 1 : 0.35 }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.emerald }}>5-MARK OPERATIONAL ANSWER</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              Multi-Vendor Failover + 3PL + Cloud Auto-Scaling
            </div>
          </div>
          <Img src={staticFile("shared_assets/gifs_extra/react_52.gif")} style={{ width: 80, height: 80, borderRadius: 12, objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel55Comp: React.FC = () => {
  const s2 = secToFrame(13.738);
  const s3 = secToFrame(35.4);
  const s4 = secToFrame(56.25);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.emerald} />
      <IefeOwlBug topicTag="IEFE // IT248 3.4" archetypeTag="FAILOVER GRID #55" accent={IEFE.emerald} />
      <Audio src={staticFile("reel55/vo_reel55.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_extra/bgm_extra_04.mp3")} volume={0.07} loop />

      <Sequence from={secToFrame(7.037)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Percussion_Snap.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={s2} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Sci-Fi_Ping_Down.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={secToFrame(27.375)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/METLMisc_Metal_Slow_Whoosh_Rattle_Pass_By_x4_01_344_Audio_Elemental_Palette_Designed_Vol_1.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={s3} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/MECHLtch_Click_Deep_Mechanism_Latch_Button_Nearfield_Thunk_02_ESM_HDLM.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}><Scene1DilemmaHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2FailoverAnd3PL /></Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}><Scene3AutoScaling /></Sequence>
      <Sequence from={s4} durationInFrames={1815 - s4}>
        <IefeOutroCard takeaway="Multi-Vendor Failover + 3PL + Dashain Auto-Scale = 5/5" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.emerald} />
      <IefeProgressBar accent={IEFE.emerald} />
    </AbsoluteFill>
  );
};
