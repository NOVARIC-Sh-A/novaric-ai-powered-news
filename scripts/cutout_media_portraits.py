"""Remove the background from the 24 owner-supplied media portraits.

Reads public/media-personalities/portraits/<slug>-450x600.jpg only.
Writes <slug>-cutout.webp next to the source. Faces are not retouched.
A cut-out that fails the alpha checks is not approved: the page then
clips the original JPEG inside the red circle.

Requires: pip install rembg onnxruntime pillow
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
PORTRAITS = ROOT / "public" / "media-personalities" / "portraits"
REPORT = ROOT / "data" / "mediaPortraitCutouts.json"
MODEL = "u2net_human_seg"

# Face band: upper-middle of a 3:4 headshot. Only the top corners are background;
# the lower corners are shoulders and stay opaque on a good cut-out.
FACE = (0.28, 0.08, 0.72, 0.48)
TOP_CORNERS = ((0.0, 0.0, 0.16, 0.16), (0.84, 0.0, 1.0, 0.16))


def opaque_ratio(image: Image.Image, box: tuple[float, float, float, float]) -> float:
    w, h = image.size
    x0, y0, x1, y1 = box
    crop = image.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))
    alpha = crop.getchannel("A")
    hist = alpha.histogram()
    total = sum(hist) or 1
    return sum(hist[16:]) / total


def judge(image: Image.Image) -> dict:
    face = opaque_ratio(image, FACE)
    tops = [opaque_ratio(image, box) for box in TOP_CORNERS]
    top = max(tops)
    overall = opaque_ratio(image, (0, 0, 1, 1))
    # The face must survive. A top corner that stays opaque is leftover studio
    # background, so the page clips the original JPEG inside the circle instead.
    approved = face >= 0.45 and top <= 0.25 and overall <= 0.90
    return {
        "faceOpaque": round(face, 3),
        "topCornerOpaque": round(top, 3),
        "overallOpaque": round(overall, 3),
        "approved": approved,
    }


def main() -> int:
    judge_only = "--judge-only" in sys.argv
    sources = sorted(PORTRAITS.glob("*-450x600.jpg"))
    if not sources:
        print("No source portraits found.", file=sys.stderr)
        return 1
    session = None if judge_only else new_session(MODEL)
    report = {"model": MODEL, "portraits": []}
    for source in sources:
        slug = source.name[: -len("-450x600.jpg")]
        out = PORTRAITS / f"{slug}-cutout.webp"
        if judge_only:
            if not out.exists():
                print(f"MISSING  {slug}")
                continue
            cut = Image.open(out).convert("RGBA")
        else:
            with Image.open(source) as original:
                cut = remove(original.convert("RGB"), session=session)
            if cut.mode != "RGBA":
                cut = cut.convert("RGBA")
            cut.save(out, format="WEBP", quality=82, method=6)
        stats = judge(cut)
        stats["slug"] = slug
        stats["file"] = f"/media-personalities/portraits/{slug}-cutout.webp"
        if not stats["approved"] and out.exists():
            out.unlink()
            stats["file"] = None
        report["portraits"].append(stats)
        flag = "ok" if stats["approved"] else "FALLBACK"
        print(
            f"{flag:8} {slug:24} face={stats['faceOpaque']:.2f} "
            f"top={stats['topCornerOpaque']:.2f} fill={stats['overallOpaque']:.2f}"
        )
    approved = [row["slug"] for row in report["portraits"] if row["approved"]]
    report["approved"] = approved
    report["rejected"] = [row["slug"] for row in report["portraits"] if not row["approved"]]
    REPORT.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(f"Approved {len(approved)} of {len(sources)}. Report {REPORT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
