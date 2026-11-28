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
import cues from "../public/reel54/cues_reel54.json";

const PILLARS = [
  { id: "01", title: "Resource Allocation", sub: "Engineers · Cloud · Support", color: IEFE.cyan, icon: "shared_assets/clipart/laptop.svg", sec: 10.5 },
  { id: "02", title: "SOPs (Playbooks)", sub: "Rollbacks · P1 Escalation · KYC", color: IEFE.emerald, icon: "shared_assets/clipart/clipboard.svg", sec: 13.0 },
  { id: "03", title: "Vendor Management", sub: "Cloud & Gateway SLAs", color: IEFE.amber, icon: "shared_assets/clipart/gear.svg", sec: 15.8 },
  { id: "04", title: "Capacity Planning", sub: "Load Tests · Peak Auto-Scale", color: IEFE.violet, icon: "shared_assets/clipart/rocket.svg", sec: 18.2 },
  { id: "05", title: "Dual Scheduling", sub: "6-Mo Gantt + 2-Wk Sprints", color: IEFE.red, icon: "shared_assets/clipart/stopwatch.svg", sec: 20.5 },
];

const Scene1CrashHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const loadPct = Math.min(100, Math.round(interpolate(frame, [0, secToFrame(3.8)], [18, 100], { extrapolateRight: "clamp" })));
  const crashed = frame >= secToFrame(3.8);
  const shakeX = crashed && frame < secToFrame(5.2) ? Math.sin(frame * 2.4) * 8 : 0;

  return (
    <AbsoluteFill style={{ padding: "190px 52px 480px 52px", transform: `translateX(${shakeX}px)` }}>
      <div
        style={{
          height: "100%",
          backgroundColor: IEFE.slate,
          border: `3px solid ${crashed ? IEFE.red : IEFE.cyan}`,
          borderRadius: 26,
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: pop,
          boxShadow: crashed ? `0 0 40px ${IEFE.red}33` : "none",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: crashed ? IEFE.red : IEFE.cyan }}>
            {crashed ? "ALERT // 502 SERVER CRASH" : "PORTAL LAUNCH // DAY 1 TRAFFIC"}
          </span>
          <Img
            src={staticFile(crashed ? "shared_assets/clipart/warning.svg" : "shared_assets/clipart/rocket.svg")}
            style={{ width: 52, height: 52, objectFit: "contain" }}
          />
        </div>

        <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, lineHeight: 1.2 }}>
          Great Exam Traffic...{" "}
          <span style={{ color: crashed ? IEFE.red : IEFE.amber }}>
            {crashed ? "Zero Daily Ops = Instant Crash!" : "Watch Server Load Spike!"}
          </span>
        </div>

        <svg viewBox="0 0 880 280" style={{ width: "100%", height: 280 }}>
          <rect x="0" y="0" width="880" height="280" rx="18" fill={IEFE.obsidian} stroke={IEFE.border} strokeWidth="2" />
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="20" y1={y} x2="860" y2={y} stroke="#23304C" strokeDasharray="6 6" />
          ))}
          <polyline
            fill="none"
            stroke={crashed ? IEFE.red : IEFE.cyan}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={
              crashed
                ? "30,230 160,210 290,155 410,60 510,25 560,245 700,245 840,245"
                : `30,230 160,210 290,${210 - loadPct * 0.7} 420,${210 - loadPct * 1.4}`
            }
          />
          <text x="40" y="45" fill={crashed ? IEFE.red : IEFE.amber} fontFamily="monospace" fontSize="22" fontWeight="700">
            CPU / REQUEST LOAD: {loadPct}% {crashed ? "-> NODE DOWN!" : ""}
          </text>
        </svg>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: IEFE.obsidian, borderRadius: 18, padding: "16px 22px", border: `2px solid ${IEFE.border}` }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, color: IEFE.grey }}>ROOT CAUSE</div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>
              No SOPs, No Capacity Plan, No SLAs!
            </div>
          </div>
          <Img
            src={staticFile("shared_assets/gifs_extra/react_04.gif")}
            style={{ width: 96, height: 96, borderRadius: 14, objectFit: "cover" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2PillarsAndSchedule: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 7.987;
  const dualOn = frame >= secToFrame(22.938 - base);
  const sprintX = interpolate(frame - secToFrame(22.938 - base), [0, 75], [0, 340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 16, fontWeight: 700, color: IEFE.cyan }}>
            5 OPERATIONAL PLAN ESSENTIALS
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <BrandBadge label="GitHub" color={IEFE.cyan} />
            <BrandBadge label="Vercel" color={IEFE.emerald} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {PILLARS.map((p) => {
            const on = frame >= secToFrame(p.sec - base);
            return (
              <div
                key={p.id}
                style={{
                  backgroundColor: IEFE.slate,
                  border: `2px solid ${on ? p.color : IEFE.border}`,
                  borderRadius: 16,
                  padding: "13px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: on ? 1 : 0.28,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: `${p.color}22`, border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 18, fontWeight: 700, color: p.color }}>
                    {p.id}
                  </div>
                  <div>
                    <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk }}>{p.title}</div>
                    <div style={{ fontFamily: mono, fontSize: 14, color: IEFE.grey }}>{p.sub}</div>
                  </div>
                </div>
                <Img src={staticFile(p.icon)} style={{ width: 42, height: 42, objectFit: "contain" }} />
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: IEFE.slate,
            border: `2px solid ${dualOn ? IEFE.amber : IEFE.border}`,
            borderRadius: 18,
            padding: "16px 20px",
            opacity: dualOn ? 1 : 0.35,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.amber }}>
              DUAL SCHEDULING // 6-MO GANTT + 2-WK SPRINTS
            </span>
            <BrandBadge label="Slack" color={IEFE.amber} />
          </div>
          <svg viewBox="0 0 880 120" style={{ width: "100%", height: 120 }}>
            <rect x="0" y="0" width="880" height="120" rx="12" fill={IEFE.obsidian} />
            <text x="18" y="34" fill={IEFE.grey} fontFamily="monospace" fontSize="15">GANTT: M1-M6</text>
            <rect x="150" y="16" width="230" height="24" rx="6" fill={IEFE.cyan} />
            <rect x="390" y="16" width="220" height="24" rx="6" fill={IEFE.emerald} />
            <rect x="620" y="16" width="230" height="24" rx="6" fill={IEFE.violet} />
            <text x="18" y="88" fill={IEFE.grey} fontFamily="monospace" fontSize="15">AGILE SPRINTS</text>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={150 + i * 175} y="68" width="155" height="26" rx="6" fill={IEFE.amber} opacity="0.88" />
            ))}
            <line x1={150 + sprintX} y1="8" x2={150 + sprintX} y2="112" stroke={IEFE.red} strokeWidth="3" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3KpiTelemetry: React.FC = () => {
  const frame = useCurrentFrame();
  const base = 27.875;
  const uptimeGauge = interpolate(frame, [0, 35], [0, 0.999], { extrapolateRight: "clamp" });
  const mttrOn = frame >= secToFrame(34.0 - base);
  const kycOn = frame >= secToFrame(39.0 - base);
  const churnWarn = frame >= secToFrame(44.562 - base);
  const examTip = frame >= secToFrame(50.812 - base);

  const r = 74;
  const circ = 2 * Math.PI * r;

  return (
    <AbsoluteFill style={{ padding: "185px 50px 475px 50px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, height: "100%", justifyContent: "space-between" }}>
        <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${IEFE.emerald}`, borderRadius: 22, padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: IEFE.emerald }}>CORE SLA // API UPTIME</div>
            <div style={{ fontFamily: jakarta, fontSize: 44, fontWeight: 800, color: IEFE.chalk }}>99.9%</div>
            <div style={{ fontFamily: jakarta, fontSize: 19, color: IEFE.grey }}>Zero tolerance for Dashain downtime</div>
          </div>
          <svg width="176" height="176" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r={r} fill="none" stroke={IEFE.obsidian} strokeWidth="16" />
            <circle
              cx="90"
              cy="90"
              r={r}
              fill="none"
              stroke={IEFE.emerald}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - uptimeGauge)}
              transform="rotate(-90 90 90)"
            />
            <text x="90" y="96" textAnchor="middle" fill={IEFE.chalk} fontFamily="monospace" fontSize="22" fontWeight="700">
              {(uptimeGauge * 100).toFixed(1)}%
            </text>
          </svg>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${mttrOn ? IEFE.cyan : IEFE.border}`, borderRadius: 20, padding: "18px", opacity: mttrOn ? 1 : 0.3 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.cyan }}>MTTR TARGET</span>
              <Img src={staticFile("shared_assets/clipart/alarm_clock.svg")} style={{ width: 38, height: 38, objectFit: "contain" }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>&lt; 30 min</div>
            <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 4 }}>Automated rollback SOPs</div>
          </div>

          <div style={{ backgroundColor: IEFE.slate, border: `2px solid ${kycOn ? IEFE.amber : IEFE.border}`, borderRadius: 20, padding: "18px", opacity: kycOn ? 1 : 0.3 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: IEFE.amber }}>KYC &amp; SUPPORT</span>
              <Img src={staticFile("shared_assets/clipart/check_mark_button.svg")} style={{ width: 38, height: 38, objectFit: "contain" }} />
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 34, fontWeight: 800, color: IEFE.chalk, marginTop: 8 }}>24 Hours</div>
            <div style={{ fontFamily: jakarta, fontSize: 17, color: IEFE.grey, marginTop: 4 }}>Merchant onboarding SLA</div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: churnWarn ? `${IEFE.red}1E` : IEFE.slate,
            border: `2px solid ${examTip ? IEFE.emerald : churnWarn ? IEFE.red : IEFE.border}`,
            borderRadius: 20,
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: churnWarn ? 1 : 0.35,
          }}
        >
          <div>
            <div style={{ fontFamily: mono, fontSize: 15, fontWeight: 700, color: examTip ? IEFE.emerald : IEFE.red }}>
              {examTip ? "5-MARK EXAM LOCK-IN" : "NO SOPs = INSTANT CHURN"}
            </div>
            <div style={{ fontFamily: jakarta, fontSize: 22, fontWeight: 800, color: IEFE.chalk, marginTop: 4 }}>
              {examTip ? "Write 5 Pillars + 99.9% Uptime + <30m MTTR!" : "Growth without SLAs breaks service trust."}
            </div>
          </div>
          <Img
            src={staticFile(examTip ? "shared_assets/gifs_extra/react_18.gif" : "shared_assets/clipart/warning.svg")}
            style={{ width: 82, height: 82, borderRadius: 12, objectFit: "cover" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Reel54Comp: React.FC = () => {
  const s2 = secToFrame(7.987);
  const s3 = secToFrame(27.875);
  const s4 = secToFrame(56.712);

  return (
    <AbsoluteFill style={{ backgroundColor: IEFE.obsidian }}>
      <IefeGridBg accent={IEFE.cyan} />
      <IefeOwlBug topicTag="IEFE // IT248 3.4" archetypeTag="OPS COMMAND #54" accent={IEFE.cyan} />
      <Audio src={staticFile("reel54/vo_reel54.mp3")} volume={1.0} />
      <Audio src={staticFile("shared_assets/bgm_tactical.mp3")} volume={0.075} loop />

      <Sequence from={secToFrame(3.8)} durationInFrames={35}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Deny_Low_Fat_Dark.wav")} volume={0.45} />
      </Sequence>
      {[10.5, 13.0, 15.8, 18.2, 20.5].map((sec) => (
        <Sequence key={`p-${sec}`} from={secToFrame(sec)} durationInFrames={24}>
          <Audio src={staticFile("shared_assets/sfx_extra/Interface_Pop_High_Short.wav")} volume={0.38} />
        </Sequence>
      ))}
      <Sequence from={s3} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Accept_Glassy_Snap.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={secToFrame(50.812)} durationInFrames={30}>
        <Audio src={staticFile("shared_assets/sfx_extra/Interface_Plucks_Happy.wav")} volume={0.42} />
      </Sequence>

      <Sequence from={0} durationInFrames={s2}><Scene1CrashHook /></Sequence>
      <Sequence from={s2} durationInFrames={s3 - s2}><Scene2PillarsAndSchedule /></Sequence>
      <Sequence from={s3} durationInFrames={s4 - s3}><Scene3KpiTelemetry /></Sequence>
      <Sequence from={s4} durationInFrames={1830 - s4}>
        <IefeOutroCard takeaway="5 Ops Pillars + 99.9% Uptime + <30m MTTR = 5/5" />
      </Sequence>

      <IefeSafeCaptions cues={cues} accent={IEFE.cyan} />
      <IefeProgressBar accent={IEFE.cyan} />
    </AbsoluteFill>
  );
};
