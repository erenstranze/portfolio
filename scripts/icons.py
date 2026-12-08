"""Generate favicons and app icons from photos/favicon.png.

Usage:
    python3 scripts/icons.py

The source lives in `photos/` (gitignored); generated files are committed.
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "photos" / "favicon.png"
PAPER = (241, 237, 226, 255)


def square(image: Image.Image, size: int, background=None, ratio: float = 0.72) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), background or (0, 0, 0, 0))
    target = int(size * ratio)
    width, height = image.size
    scale = min(target / width, target / height)
    resized = image.resize((int(width * scale), int(height * scale)), Image.LANCZOS)
    left = (size - resized.width) // 2
    top = (size - resized.height) // 2
    canvas.paste(resized, (left, top), resized)
    return canvas


def main() -> None:
    if not SOURCE.exists():
        raise SystemExit(f"missing source: {SOURCE}")

    source = Image.open(SOURCE).convert("RGBA")
    bbox = source.getbbox()
    if bbox is None:
        raise SystemExit("favicon source is empty")
    star = source.crop(bbox)

    square(star, 256).save(ROOT / "app" / "icon.png")
    square(star, 180, PAPER, 0.6).convert("RGB").save(ROOT / "app" / "apple-icon.png")
    square(star, 192, PAPER, 0.62).convert("RGB").save(ROOT / "public" / "icon-192.png")
    square(star, 512, PAPER, 0.62).convert("RGB").save(ROOT / "public" / "icon-512.png")
    square(star, 48).save(
        ROOT / "public" / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    print("icons generated from photos/favicon.png")


if __name__ == "__main__":
    main()
