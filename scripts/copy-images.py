"""
Copy the original, unmodified images used by the T. Nagar site.

Reads originals (default: ../source-images, override with --source) and copies
referenced photos to public/images and logos to src/assets/logos.

Usage (from the project root):
    python scripts/copy-images.py [--source PATH]
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
PUBLIC = ROOT / "public"
LOGOS = ROOT / "src" / "assets" / "logos"
MAPPING = ROOT / "src" / "data" / "imageMapping.js"
MANIFEST = ROOT / "src" / "data" / "originalImages.json"
LEGACY_MANIFEST = ROOT / "src" / "data" / "generatedImages.json"
IMAGE_NAME_PATTERN = re.compile(
    r"file:\s*'([a-z0-9-]+)'\s*,\s*source:\s*'([a-z0-9-]+)'"
)


def find_source(source: Path, stem: str) -> Path:
    for folder in ("photos", "brand"):
        for ext in (".png", ".jpg", ".jpeg"):
            candidate = source / folder / f"{stem}{ext}"
            if candidate.exists():
                return candidate
    raise FileNotFoundError(f"No source image named '{stem}' in {source}")


def copy_original(src: Path, destination: Path) -> dict:
    shutil.copyfile(src, destination)
    with Image.open(src) as image:
        width, height = image.size
    return {"file": destination.name, "width": width, "height": height}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=str(ROOT.parent / "source-images"))
    source = Path(parser.parse_args().source).resolve()

    mapping = MAPPING.read_text(encoding="utf-8")
    images = dict(IMAGE_NAME_PATTERN.findall(mapping))
    if not images:
        raise ValueError(f"No source/image filename pairs found in {MAPPING}")
    og_match = re.search(r"OG_IMAGE_FILE\s*=\s*'([a-z0-9-]+)'", mapping)
    if not og_match or og_match.group(1) not in images:
        raise ValueError(f"Open Graph image must reference a mapped image in {MAPPING}")
    og_stem = og_match.group(1)

    OUT.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    LOGOS.mkdir(parents=True, exist_ok=True)

    previous_manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    manifest = {}
    for stem, source_stem in images.items():
        src = find_source(source, source_stem)
        manifest[stem] = copy_original(src, OUT / f"{stem}{src.suffix.lower()}")

    desired_files = {entry["file"] for entry in manifest.values()}
    for previous in previous_manifest.values():
        previous_file = previous.get("file")
        if previous_file and previous_file not in desired_files:
            (OUT / previous_file).unlink(missing_ok=True)

    # public/images contains generated image variants from the previous pipeline.
    for webp in OUT.glob("*.webp"):
        webp.unlink()

    logo = source / "brand" / "logo-aais.png"
    copy_original(logo, LOGOS / "logo-aais.png")
    copy_original(source / "brand" / "logo-cambridge.png", LOGOS / "logo-cambridge.png")
    copy_original(source / "brand" / "logo-ib.png", LOGOS / "logo-ib.png")
    for stale_name in ("logo-aais.webp", "logo-cambridge.webp", "logo-ib.webp"):
        (LOGOS / stale_name).unlink(missing_ok=True)

    with Image.open(logo) as original_logo:
        emblem = original_logo.convert("RGBA").crop((10, 2, 88, 80))
        for size, name in ((32, "favicon-32.png"), (180, "apple-touch-icon.png")):
            canvas = Image.new("RGBA", (size, size), (255, 255, 255, 255))
            pad = round(size * 0.06)
            canvas.alpha_composite(emblem.resize((size - 2 * pad, size - 2 * pad), Image.Resampling.LANCZOS), (pad, pad))
            canvas.convert("RGB").save(PUBLIC / name, optimize=True)

    copy_original(find_source(source, images[og_stem]), PUBLIC / "og-image.png")
    (PUBLIC / "og-image.jpg").unlink(missing_ok=True)

    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    LEGACY_MANIFEST.unlink(missing_ok=True)
    total = sum((OUT / entry["file"]).stat().st_size for entry in manifest.values())
    print(f"{ROOT.name}: copied {len(images)} original photos, {total / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    main()
