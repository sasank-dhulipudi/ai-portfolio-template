"""Turn your own turning-head video into the hero frames.

Usage:  python tools/make_frames.py my_video.mp4
Needs:  ffmpeg on your PATH, and Pillow (pip install pillow)

Writes 120 desktop frames (1600x900) to assets/turn/ and 60 phone frames
(720x892) to assets/turn-m/, replacing the sample point-cloud frames.
"""
import os, subprocess, sys, tempfile
from PIL import Image

if len(sys.argv) < 2:
    sys.exit("usage: python tools/make_frames.py my_video.mp4")
video = sys.argv[1]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
tmp = tempfile.mkdtemp()

# how long is the video?
dur = float(subprocess.check_output([
    "ffprobe", "-v", "error", "-show_entries", "format=duration",
    "-of", "default=nw=1:nk=1", video]).strip())
subprocess.check_call(["ffmpeg", "-loglevel", "error", "-i", video,
                       "-vf", f"fps={120/dur:.5f}", os.path.join(tmp, "g%03d.png")])
src = sorted(f for f in os.listdir(tmp) if f.endswith(".png"))[:120]
if len(src) < 120:
    src += [src[-1]] * (120 - len(src))

def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 3   # keep the head in frame
    return im.crop((x, y, x + w, y + h))

for d in ("turn", "turn-m"):
    os.makedirs(os.path.join(root, d), exist_ok=True)
    for f in os.listdir(os.path.join(root, d)):
        os.remove(os.path.join(root, d, f))
for i, f in enumerate(src):
    im = Image.open(os.path.join(tmp, f)).convert("RGB")
    cover(im, 1600, 900).save(os.path.join(root, "turn", f"f{i:03d}.webp"), "WEBP", quality=82)
    if i % 2 == 0:
        cover(im, 720, 892).save(os.path.join(root, "turn-m", f"f{i:03d}.webp"), "WEBP", quality=82)
print("Done: 120 desktop frames and 60 phone frames written to assets/")
