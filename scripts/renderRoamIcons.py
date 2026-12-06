"""Render roam's original geometric monogram; requires Pillow for regeneration."""
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1] / "src/img/icon"
image = Image.new("RGBA", (1024, 1024))
draw = ImageDraw.Draw(image)
draw.rounded_rectangle((32, 32, 992, 992), radius=240, fill="#18181b")
draw.rounded_rectangle((270, 300, 420, 790), radius=65, fill="#eeeeef")
draw.arc((330, 285, 760, 715), 180, 315, fill="#eeeeef", width=145)
draw.ellipse((655, 200, 805, 350), fill="#f1bd78")
for size in (64, 128, 256, 512):
    for suffix in ("", "_beta", "_dev"):
        image.resize((size, size), Image.Resampling.LANCZOS).save(root / f"{size}{suffix}.png")
