---
name: gitstudy-reel-director
description: >-
  End-to-end guardrailed pipeline for producing bespoke IEFE x GitStudy / Survivor
  Study Hub exam reels (9:16 Remotion videos) matching Reels 1-10 custom quality:
  5 rotating visual archetypes, 5 non-Q&A hook/delivery styles, IEFE Brand Identity
  (Owl Monogram, Deep Obsidian, Subject Accents), custom SVG props & brand badges,
  dual-layer humorous notes, rotated Edge TTS voices, SentenceBoundary VTT subtitles,
  cues JSON beat-sync, Foley SFX, ducked BGM, bundle checks, and Colab queue sync.
---

# GitStudy / IEFE — Bespoke Pro-Editor Reel Director

Follow this guardrailed pipeline whenever creating, upgrading, or batch-producing study reels in `D:\Local\Supo\remotion_entrepreneurship` for Colab TPU rendering (`G:\My Drive\supoclip_colab`).

**Core Philosophy:** Every reel must feel **custom-directed like Reels #1–#10** (bespoke scenes, distinct visual archetype, custom SVG props, witty exam-relief humor, rotated voices/hooks) while staying **100% beat-synced** via `cues_reel{N}.json` and unified under **IEFE_Brand_Identity**. **NEVER** push every reel through one repetitive card-box template.

---

## 48 Non-Negotiable Production Guardrails

### A. Research, Script Grounding & Dual-Layer Humor (`G1`–`G5`)
- **`G1` Syllabus First:** Read the subject's notes and past/model questions in `d:\College\8th\Documenting8thsem\Survivor\` before writing a single line of script. Never invent syllabus topics.
- **`G2` Fact & Act Accuracy:** Verify every legal act, year, framework name, and author (e.g., Company Act 2063, OCR, NRB, Electronic Transactions Act, Isenberg's 6 Domains, Danhof's 4 Types) directly from notes.
- **`G3` Mark-Weightage Mapping:** Tie content to TU BIM exam marks (`2-Mark`, `5-Mark`, `10-Mark`), but **save the exam-marks tip for a crisp 2-second closer or callout stamp**—do not open every reel like a dry Q&A.
- **`G4` Nepal & Global Context Anchoring:** Anchor abstract concepts with recognizable local/MNC examples (`eSewa`, `Khalti`, `Pathao`, `Foodmandu`, `Ncell`, `Daraz`, `OCR`, `NRB`, `Netflix`, `Apple`, `Tesla`).
- **`G5` Dual-Layer Humorous Notes + Word Budget:** Keep spoken scripts between **115 and 175 words** (`~45–70s`). Pair **serious TU exam keywords on top** with a **witty 1-line analogy underneath** (e.g., *"Creative Destruction = Netflix deleting Blockbuster's career"*) to kill exam monotony.

### B. 5-Style Opening Hooks, Body & IEFE Outro (`G6`–`G11`)
- **`G6` 0–3s Instant Hook + 5-Style Rotation (NEVER Repeat Back-to-Back):** Open immediately at `0.0s` (never *"Hello guys, today we will learn..."*) and **rotate across 5 delivery styles**:
  1. **Cold-Open Story** (real startup failure/win, e.g., 18% kitchen spoilage)
  2. **Myth-Buster / Hot Take** (*"Most students think X—wrong!"*)
  3. **Student POV** (relatable Kathmandu bus / hostel / exam-night moment)
  4. **Rapid-Fire Debate** (two rival theorists or business models clashing)
  5. **Visual Object Metaphor** (Vitamin vs. Painkiller, 4-Rung Ladder, Concentric Funnel)
- **`G7` One Visual Idea Per Scene:** Never cram two unrelated frameworks into one scene. Progress cleanly (`Hook → Core Concept / Visual Metaphor → Nepal Case / Contrast → Exam Closer`).
- **`G8` Mandatory Trap / Contrast Beat:** Include at least one sharp contrast or exam-trap moment (e.g., *Bad vs. Good*, *1% TAM lazy math*, *Past behavior vs. Polite lies*).
- **`G9` Persistent IEFE Owl Monogram Bug:** Render the crisp flat-vector **IEFE Owl Monogram** SVG (left `#FFB800` `'I'` bar, right `#F5F5F3` `'E'` block, center owl cutout; 1:1 lock, 0° horizontal, no drop shadows) at top-left `(60, 60)` as a subtle brand bug + optional 10% technical grid & L-shaped corner crop marks.
- **`G10` 1.5s IEFE Wordmark + Exam Closer:** Close with a crisp `1.5s` end-card flashing **`I EXPLAINED / FOR YOUR EASE`** + a 2-second actionable exam takeaway.
- **`G11` No Abrupt Cutoff:** End `durationInFrames` at `last_cue_end + 1.5s` so the end-card, music, and final caption settle cleanly.

### C. Duration, Pacing & Frame Math (`G12`–`G15`)
- **`G12` Target Duration:** Aim for **45–75 seconds** per reel (`1350–2250` frames at `30 fps`). Never go under `35s` or over `85s`.
- **`G13` Exact Frame Formula:** Compute `durationInFrames = math.ceil((last_cue_end + 1.5) * 30 / 15) * 15`. Never hardcode rounded guesses.
- **`G14` Scene Rhythm:** Keep individual scenes between **5s and 18s**. Split longer explanations into distinct visual beats so the screen never goes static.
- **`G15` Mobile Readability Cap:** Max **2–3 short points per scene**, each **<= 16 words**. No wall-of-text paragraphs.

### D. Rotated Voices, Subtitles & Spoken Beat Sync (`G16`–`G21`)
- **`G16` VO Before Code (Hard Gate):** NEVER write `Reel{N}Comp.tsx` before generating `vo_reel{N}.mp3`, `vo_reel{N}.vtt`, and `cues_reel{N}.json`.
- **`G17` Fix `edge-tts` `7.3.1` VTT Bug:** Always pass `boundary="SentenceBoundary"` to `edge_tts.Communicate(...)` and capture `chunk["type"] in ("WordBoundary", "SentenceBoundary")`. Verify every `.vtt` file is **> 0 bytes**.
- **`G18` Per-Reel Voice & Tone Rotation:** NEVER use the same voice on consecutive reels. Rotate across `en-US-AndrewNeural`, `en-US-AriaNeural`, `en-GB-RyanNeural`, `en-US-JennyNeural`, `en-GB-SoniaNeural`, `en-US-GuyNeural`, `en-US-ChristopherNeural`, and `en-IN-NeerjaExpressiveNeural`, matching energy/pacing to the topic.
- **`G19` Live Synced Subtitles:** Write crisp, short sentences so `cues_reel{N}.json` renders as clean 1–2 line captions. Always sync captions directly to `cues_reel{N}.json`.
- **`G20` Beat-Synced Reveals:** Compute every element's entrance frame/second directly from its spoken cue (`cue.start`) so visuals pop **when the voice says them**, never before or all at once.
- **`G21` Zero Gap / Overlap Scenes:** Each scene starts at the exact `cue.start` of its opening sentence and ends at the next scene's `startSec` (final scene ends at `last_cue_end + 1.5`).

### E. IEFE Brand System, Typography & Safe Zones (`G22`–`G26`)
- **`G22` Locked Font Pair:** Use `Plus Jakarta Sans` (weights `500`, `700`, `800`) for headings/body and `Space Mono` / `JetBrains Mono` (weights `400`, `700`) for ALL-CAPS metadata tags (`IT248 // TOPIC 2.2`), numbers, and badges.
- **`G23` Official IEFE Color System + Subject Accents:**
  - **Shared Base:** Deep Obsidian `#0A0E17` canvas, Tactical Slate `#131B2E` cards/lower-thirds, Archival Chalk `#F5F5F3` primary text, Forensic Grey `#8C96A6` dividers/metadata, Evidence Red `#E63946` alerts/traps.
  - **Subject Accents:** **IT248** Signal Amber `#FFB800` | **IT249** Cyan `#00D4FF` | **IT250** Emerald `#10B981` | **IT277** Electric Violet `#A855F7`.
- **`G24` Shorts Safe Zone (`y = 180–1440px`):** Canvas is `1080×1920`. Keep all key cards, diagrams, and captions inside `y = 180–1440px` so YouTube/Instagram/TikTok UI overlays (`y > 1440px`) never cover critical text.
- **`G25` Highlight Discipline:** Accent at most **1–2 key words/numbers per scene**—never color everything bright.
- **`G26` High-Contrast Legibility:** Always back light text with `#0A0E17` or `#131B2E`; never float unreadable text over busy grids.

### F. Anti-Repetition: 5 Visual Archetypes, Custom SVG Props & Motion (`G27`–`G32`)
- **`G27` Bespoke Per-Reel Architecture (No Cookie-Cutter Boxes):** Build each `Reel{N}Comp.tsx` with its own custom `<Sequence>` scenes and bespoke visual components (like Reels #1–#10), **or** choose a genuinely distinct archetype per reel—never stamp 10 reels in a row with identical rounded glassmorphic boxes.
- **`G28` 5 Visual Archetypes (NEVER Repeat Back-to-Back):**
  1. **Duel / Split-Screen** (head-to-head rivalry, Bad vs. Good, B2C vs. B2B)
  2. **Blueprint Waypoints / Ladder** (step-by-step journeys, 4-Rung Ladder, 4-Step Process)
  3. **Node Network / Ecosystem Web** (radial connections, 6 Domains, stakeholder maps)
  4. **Forensic Dossier / Trap Audit** (case files, legal/exam traps, red-stamp verdicts)
  5. **Metric Bars / Concentric Funnel** (TAM/SAM/SOM nested circles, `LTV > 3×CAC` bar charts, Nepal market stats)
- **`G29` Custom Inline SVG Props & Brand Badges:** Build clean custom vector props tailored to the topic (smartphones, laptops, keyboards, network towers, cash/coins, concentric circles, eSewa/Khalti/Pathao/Ncell/Netflix badges) instead of relying solely on generic icons.
- **`G30` Semantic `lucide-react` Icons (Fresh Per Reel):** Vary `lucide-react` icons per concept (`Scale`, `Banknote`, `AlertTriangle`, `Radar`, `ShieldCheck`, `TrendingUp`, `Layers`)—never reuse the same icon set across consecutive reels.
- **`G31` Varied Entrance & Transition Physics:** Vary motion per archetype (snappy horizontal duel slides, vertical ladder climbs, radial node expansions, forensic stamp slams) instead of repeating one generic card bounce.
- **`G32` Clean Spring Discipline:** Use crisp `spring()` physics without jittery competing bounce loops on body text.
- **`G46` 1:1 Spoken Entity-to-Logo/Visual Sync:** Whenever the voiceover names a company, platform, or institution (`Netflix`, `Blockbuster`, `Pathao`, `eSewa`, `Khalti`, `Apple`, `Tesla`, `Ncell`, `NRB`, `OCR`), render its recognizable **brand badge / logo SVG or asset** at that exact `cue.start`.
- **`G47` Spoken Verb/Process-to-Action Visual + Text Pairing:** Never explain a process or action verb with static text alone. Pair **concise descriptive text + voiceover** with an **animated visual cue representing the spoken action** at its exact `cue.start`:
  - *Destroy / Destruction / Disrupt / Crash* → shattering, cracking, red-strike, or glitching destruction visual (e.g., Blockbuster card cracking/breaking apart)
  - *Build / Construct / Assemble* → construction/building GIF or animated blocks/gears/engineers assembling a structure
  - *Identify / Search / Scan Resources* → animated magnifying glass or radar sweep locking onto resource nodes (`Capital`, `Tech`, `Talent`)
  - *Drive / Launch / Scale / Speedrun* → driving/speedrun motion trails, rising speedometer, or rocket thrust
- **`G48` Asset-First Lookup (`supoclip_assets`):** Before building everything from scratch, search `D:\Local\Supo\supoclip_assets` (stickers, GIFs, Foley SFX, BGM) for matching reaction/building/motion GIFs and SFX, copy verified picks into `public/shared_assets/`, and pair them with bespoke inline SVG props/logos.

### G. Sonic Base, Foley SFX, Stickers & BGM (`G33`–`G38`)
- **`G33` IEFE Sonic Restraint:** Anchor audio with clean **sub-bass chapter thuds** (`sfx_sub_thud.wav` / `sub_thud.wav`), **mechanical clicks/taps** (`sfx_click.wav` / `key_tap.wav`), and **topic-matched Foley** (`sfx_versus_hit.wav`, `sfx_paper.wav`, `sfx_coins.wav`, `sfx_trap_deny.wav`). Avoid repetitive loud whooshes or cheesy bells on every bullet.
- **`G34` Beat-Synced SFX:** Fire SFX at `cue.start + 0.05` at `0.35–0.65` volume so narration always dominates.
- **`G35` Selective Punchline Stickers Only (2–4 Max):** Drop reaction stickers/GIFs ONLY on genuine emotional beats, traps, or punchlines (**2–4 max per reel**) with exact `stickerDelaySec` synced to the punchline cue—never on every slide at `0s`.
- **`G36` One Mood-Matched Ducked BGM:** Pick 1 BGM per reel (`bgm_iefe.mp3`, `bgm_synth.mp3`, `bgm_tactical.mp3`, `bgm_arena.mp3`), ducked cleanly at `0.07–0.09` (`~ -22dB`) under voiceover.
- **`G37` Zero Invented Filenames:** Only use verified files on disk in `public/shared_assets/` (or `D:\Local\Supo\supoclip_assets` if copied/verified into `public/shared_assets/`).
- **`G38` No Duplicate Asset Copying:** Reference `public/shared_assets/` via `staticFile("shared_assets/...")`—never duplicate shared SFX/BGM into `public/reel{N}/`.

### H. Verification, Swarm & Colab Execution (`G39`–`G45`)
- **`G39` Register in `src/Root.tsx`:** Register every reel with exact `id="Reel{N}Comp"`, `durationInFrames`, `fps={30}`, `width={1080}`, `height={1920}`.
- **`G40` TypeScript & Asset Check:** Verify `npx tsc --noEmit` has 0 errors in new `Reel{N}Comp.tsx` files and every `staticFile(...)` path exists on disk.
- **`G41` Mandatory Bundle Check:** Run `Set-Location D:\Local\Supo\remotion_entrepreneurship; npx remotion compositions src/index.ts` and confirm exit code `0` before syncing.
- **`G42` Never Render Locally:** All video rendering runs on Colab TPU (`gitstudy.ipynb`). NEVER run `npx remotion render` locally.
- **`G43` Coordinator-Owned Shared Files:** In `/swarm` mode, only the coordinator edits `Root.tsx`, `render_queue.json`, and runs `robocopy`; workers write only assigned `Reel{N}Comp.tsx` files after `cues_reel{N}.json` exists.
- **`G44` Colab Queue & Clean Sync:** Update `G:\My Drive\supoclip_colab\render_queue.json` and sync with `robocopy` (`exit < 8`).
- **`G45` Swarm Cleanup:** Kill completed swarm workers immediately after verification.

---

## Anti-Repetition Checklist (Before Writing Each Reel)

| Dimension | Check Before Coding `Reel{N}Comp.tsx` |
| :--- | :--- |
| **1. Hook Style** | Different from `Reel{N-1}`? (Story / Myth-Buster / Student POV / Debate / Metaphor) |
| **2. Visual Archetype** | Different from `Reel{N-1}`? (Duel / Waypoint Ladder / Node Network / Forensic Dossier / Metric Funnel) |
| **3. Edge TTS Voice** | Different from `Reel{N-1}`? (Rotate Andrew, Aria, Ryan, Jenny, Sonia, Guy, Christopher, Neerja) |
| **4. Entity & Verb Visual Sync** | Every spoken company/brand has its logo/badge, and every spoken action (*destroy, build, search, drive*) has a synced animated visual cue + descriptive text? |
| **5. `supoclip_assets` + Custom SVG** | Checked `D:\Local\Supo\supoclip_assets` for matching GIFs/stickers/SFX + added bespoke inline SVG props/diagrams? |
| **6. Dual-Layer Humor** | Includes 1 memorable, witty analogy alongside the serious TU exam keyword? |
| **7. IEFE Anchors** | `#0A0E17` canvas, subject accent (`#FFB800` for IT248), top-left IEFE Owl bug, `y=180–1440` safe zone, `1.5s` wordmark outro? |

---

## Execution Reference

### Batch TTS Template
Use [gen_tts_template.py](./scripts/gen_tts_template.py) (supports per-reel `(voice, script)` rotation and writes `vo_reel{N}.mp3`, `vo_reel{N}.vtt`, `cues_reel{N}.json` in `D:\Local\Supo\remotion_entrepreneurship\public\reel{N}\`).

### Verified Shared Assets (`public/shared_assets/`)
- **BGM (4):** `bgm_iefe.mp3`, `bgm_synth.mp3`, `bgm_tactical.mp3`, `bgm_arena.mp3`
- **Stickers (13):** `sticker_awe.png`, `sticker_boss.png`, `sticker_chef.png`, `sticker_happy.png`, `sticker_joy.png`, `sticker_pirate.png`, `sticker_rigid.png`, `sticker_shock.png`, `sticker_smirk.png`, `sticker_sweat.png`, `sticker_think.png`, `sticker_trap.png`, `sticker_win.png`
- **SFX (22):**
  - Sonic Base / Impacts: `sfx_sub_thud.wav`, `sub_thud.wav`, `thud.wav`, `sfx_thud.wav`, `sfx_impact.wav`, `sfx_versus_hit.wav`, `sfx_arena_hit.wav`
  - Mechanical / Foley: `sfx_click.wav`, `key_tap.wav`, `sfx_snap.wav`, `sfx_pop.wav`, `pop.wav`, `sfx_paper.wav`
  - Signals / Traps / Wins: `sfx_radar_ping.wav`, `sfx_ping.wav`, `ui_ping.wav`, `chime.wav`, `sfx_deny.wav`, `sfx_trap_deny.wav`, `sfx_coins.wav`, `sfx_whoosh.wav`, `whoosh.wav`

### Verification & Google Drive Sync (PowerShell 5.1)
```powershell
Set-Location D:\Local\Supo\remotion_entrepreneurship; npx remotion compositions src/index.ts
```
```powershell
robocopy "D:\Local\Supo\remotion_entrepreneurship" "G:\My Drive\supoclip_colab\remotion-project" /MIR /XD node_modules out .git /NFL /NDL /NJH /NJS; if ($LASTEXITCODE -lt 8) { exit 0 } else { exit $LASTEXITCODE }
```
