"""
Batch TTS + SentenceBoundary VTT + cues_reel{N}.json generator for GitStudy / IEFE Reels.
Supports per-reel voice rotation and fixes edge-tts >=7.3.1 empty VTT bug via boundary="SentenceBoundary".
"""
import asyncio
import json
import math
import os
import edge_tts

BASE_DIR = r"D:\Local\Supo\remotion_entrepreneurship\public"

# Populate with: reel_num: ("voice-name", "Full spoken script with crisp sentences.")
# Rotate voices across consecutive reels (e.g. Andrew, Aria, Ryan, Jenny, Sonia, Guy, Christopher, Neerja).
REELS: dict[int, tuple[str, str]] = {}


def fmt_vtt_time(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, rem = divmod(ms, 3600000)
    m, rem = divmod(rem, 60000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


async def generate_one(reel_num: int, voice: str, script: str) -> None:
    out_dir = os.path.join(BASE_DIR, f"reel{reel_num}")
    os.makedirs(out_dir, exist_ok=True)
    mp3_path = os.path.join(out_dir, f"vo_reel{reel_num}.mp3")
    vtt_path = os.path.join(out_dir, f"vo_reel{reel_num}.vtt")
    cues_path = os.path.join(out_dir, f"cues_reel{reel_num}.json")

    communicate = edge_tts.Communicate(script, voice, boundary="SentenceBoundary")
    cues = []
    with open(mp3_path, "wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                start_sec = chunk["offset"] / 10_000_000
                dur_sec = chunk["duration"] / 10_000_000
                cues.append({
                    "start": round(start_sec, 3),
                    "end": round(start_sec + dur_sec, 3),
                    "text": chunk["text"].strip(),
                })

    with open(vtt_path, "w", encoding="utf-8") as vf:
        vf.write("WEBVTT\n\n")
        for c in cues:
            vf.write(f"{fmt_vtt_time(c['start'])} --> {fmt_vtt_time(c['end'])}\n{c['text']}\n\n")

    with open(cues_path, "w", encoding="utf-8") as jf:
        json.dump(cues, jf, indent=2, ensure_ascii=False)

    last_end = cues[-1]["end"] if cues else 0.0
    frames = math.ceil((last_end + 1.5) * 30 / 15) * 15
    print(f"Reel {reel_num} ({voice}): {len(cues)} cues, last_end={last_end:.2f}s, frames={frames}, vtt={os.path.getsize(vtt_path)}B")


async def main() -> None:
    if not REELS:
        raise ValueError("Populate REELS dict before running.")
    for num, (voice, text) in REELS.items():
        await generate_one(num, voice, text)


if __name__ == "__main__":
    asyncio.run(main())
