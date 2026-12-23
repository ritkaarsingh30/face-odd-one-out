"""Crop images to a centred square, resize to 512px and save as clean JPEGs.

All 4 photos in a round should look alike in size and framing, so that
people judge the face and not the file. Saving fresh JPEGs also drops
metadata such as which tool made the image.

Usage: python tools/prep_images.py raw/kaveri images/kaveri
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

SIZE = 512  # big enough for a 2 x 2 grid on a phone


def prep(src: Path, dst: Path) -> None:
    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    side = min(img.size)
    left = (img.width - side) // 2
    top = max(0, (img.height - side) // 3)  # keep a little more of the top, where the face is
    img = img.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)
    img.save(dst, "JPEG", quality=85)


def main(in_dir: str, out_dir: str) -> None:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for f in sorted(Path(in_dir).iterdir()):
        if f.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
            prep(f, out / (f.stem + ".jpg"))
            print("saved", out / (f.stem + ".jpg"))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
