"""Build the local UIlingo subset of Pretendard Variable after content changes.

uv run --python 3.11 --with fonttools==4.60.1 --with brotli==1.1.0 python scripts/subset_font.py
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
dist = root / "node_modules/pretendard/dist"
font = TTFont(dist / "web/variable/woff2/PretendardVariable.woff2", recalcTimestamp=False)
chars = set(range(32, 127))
for path in (root / "src").rglob("*.ts*"):
    chars.update(map(ord, path.read_text(encoding="utf-8")))
options = subset.Options()
options.name_IDs += [13, 14]
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=sorted(chars))
subsetter.subset(font)
# OFL reserved font name. Keep the upstream copyright and licence intact.
for record in font["name"].names:
    if record.nameID in {1, 3, 4, 6, 16, 25}:
        record.string = record.toUnicode().replace("Pretendard", "UIlingo").encode(record.getEncoding())
directory = root / "public/fonts"
directory.mkdir(exist_ok=True)
font.save(directory / "uilingo.woff2")
# next/og needs a non-WOFF2 font. Keep this static weight on the server.
assets = root / "src/assets"
assets.mkdir(exist_ok=True)
card_font = instantiateVariableFont(font, {"wght": 700}, inplace=False)
card_font.flavor = None
card_font.recalcTimestamp = False
card_font.save(assets / "uilingo-card.ttf")
license_text = (dist / "LICENSE.txt").read_text(encoding="utf-8")
(directory / "OFL.txt").write_text("\n".join(line.rstrip() for line in license_text.splitlines()) + "\n", encoding="utf-8", newline="\n")
print(len(font.getBestCmap()), "glyphs,", (directory / "uilingo.woff2").stat().st_size, "bytes")
