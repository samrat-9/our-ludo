#!/usr/bin/env python3
"""Create assets/banner-fade.png: the banner with a soft, transparent fade-out
along its bottom edge, so the "Our Ludo" title blends into the page on both
GitHub's light and dark themes.

Usage:
    pip install pillow
    python3 scripts/fade-banner.py
    python3 scripts/fade-banner.py --src assets/banner.png --out assets/banner-fade.png --fade 0.4
"""
import argparse
from pathlib import Path

from PIL import Image


def smoothstep(t: float) -> float:
    return t * t * (3 - 2 * t)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    ap.add_argument("--src", default="assets/banner.png", help="input banner")
    ap.add_argument("--out", default="assets/banner-fade.png", help="output file")
    ap.add_argument("--fade", type=float, default=0.38,
                    help="fraction of the height (0-1) that fades out, default 0.38")
    args = ap.parse_args()

    img = Image.open(args.src).convert("RGBA")
    w, h = img.size
    fade_h = max(1, int(h * min(max(args.fade, 0.05), 1.0)))
    start = h - fade_h

    alpha = img.getchannel("A")
    px = alpha.load()
    for y in range(start, h):
        k = 1 - smoothstep((y - start) / (fade_h - 1 if fade_h > 1 else 1))
        for x in range(w):
            px[x, y] = int(px[x, y] * k)
    img.putalpha(alpha)

    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    img.save(args.out, optimize=True)
    print(f"Saved {args.out} ({w}x{h}, bottom {fade_h}px fades to transparent)")


if __name__ == "__main__":
    main()
