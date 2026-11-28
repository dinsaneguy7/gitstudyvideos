import os
import wave
import numpy as np

SR = 44100
os.makedirs("public/sfx", exist_ok=True)


def save_wav(path: str, samples: np.ndarray):
    samples = np.clip(samples, -1.0, 1.0)
    pcm = (samples * 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


# 1. pop.wav: 90ms sine sweep 320Hz -> 780Hz with exponential decay
t = np.linspace(0, 0.09, int(SR * 0.09), endpoint=False)
freq = np.linspace(320, 780, len(t))
phase = 2 * np.pi * np.cumsum(freq) / SR
pop = np.sin(phase) * np.exp(-t * 38) * 0.75
save_wav("public/sfx/pop.wav", pop)

# 2. whoosh.wav: 220ms filtered noise sweep
t = np.linspace(0, 0.22, int(SR * 0.22), endpoint=False)
noise = np.random.normal(0, 1, len(t))
# Simple moving-average smoothing + envelope for clean whoosh
kernel = np.ones(24) / 24
smooth = np.convolve(noise, kernel, mode="same")
env = np.sin(np.pi * t / 0.22) ** 1.4
whoosh = smooth * env * 0.6
save_wav("public/sfx/whoosh.wav", whoosh)

# 3. chime.wav: 300ms dual-tone bell (880Hz + 1318.5Hz)
t = np.linspace(0, 0.30, int(SR * 0.30), endpoint=False)
chime = (0.6 * np.sin(2 * np.pi * 880 * t) + 0.4 * np.sin(2 * np.pi * 1318.5 * t)) * np.exp(-t * 10) * 0.65
save_wav("public/sfx/chime.wav", chime)

# 4. thud.wav: 140ms sub-bass drop 115Hz -> 42Hz
t = np.linspace(0, 0.14, int(SR * 0.14), endpoint=False)
freq = np.linspace(115, 42, len(t))
phase = 2 * np.pi * np.cumsum(freq) / SR
thud = np.sin(phase) * np.exp(-t * 20) * 0.85
save_wav("public/sfx/thud.wav", thud)

print("Generated 4 SFX WAV files in public/sfx/")
