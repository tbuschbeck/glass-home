"""Baut glass-home.js: setzt das Hintergrundbild in den Quelltext ein."""
import base64
from pathlib import Path

root = Path(__file__).parent
image = base64.b64encode((root / "src/background.jpg").read_bytes()).decode()
source = (root / "src/glass-home.src.js").read_text(encoding="utf-8")
(root / "glass-home.js").write_text(source.replace("__BG__", image), encoding="utf-8")
