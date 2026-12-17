"""Genera las ilustraciones de producto (SVG estilo estudio) de Stack Technology.

Uso: python3 scripts/gen-product-art.py
Escribe en client/public/productos/. Cada producto tiene un "kind" (forma) y un
"tone" (color de la carcasa), asi el catalogo se ve parejo y sin fotos rotas.
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "client" / "public" / "productos"
OUT.mkdir(parents=True, exist_ok=True)

TONES = {
    "graphite": ("#3a4152", "#161a24", "#5b6478"),
    "white": ("#ffffff", "#c9d0de", "#eef1f7"),
    "blue": ("#3d66ff", "#10328f", "#7d9bff"),
    "sand": ("#e9dcc6", "#a8977b", "#f6efe2"),
}

BG = {
    "graphite": ("#eef2ff", "#d8e1ff"),
    "white": ("#1b2340", "#0b1020"),
    "blue": ("#eaf6ff", "#cfe4ff"),
    "sand": ("#f3efe7", "#e2dacb"),
}


def frame(tone, body):
    hi, lo, mid = TONES[tone]
    b1, b2 = BG[tone]
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<defs>
<radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="{b1}"/><stop offset="1" stop-color="{b2}"/></radialGradient>
<linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{hi}"/><stop offset="1" stop-color="{lo}"/></linearGradient>
<linearGradient id="bodyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{hi}"/><stop offset="1" stop-color="{lo}"/></linearGradient>
<linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c78ff"/><stop offset="1" stop-color="#0f2bb8"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
</defs>
<rect width="800" height="800" fill="url(#bg)"/>
<ellipse cx="400" cy="660" rx="230" ry="30" fill="#000" opacity=".22" filter="url(#soft)"/>
{body.format(mid=mid, hi=hi, lo=lo)}
</svg>"""


ART = {
    # Soporte de auto con brazos y anillo de carga
    "mount": """<rect x="370" y="520" width="60" height="140" rx="16" fill="url(#bodyV)"/>
<rect x="230" y="200" width="340" height="340" rx="70" fill="url(#body)"/>
<rect x="250" y="220" width="300" height="300" rx="58" fill="none" stroke="{mid}" stroke-width="4" opacity=".7"/>
<circle cx="400" cy="370" r="72" fill="none" stroke="#ff5a1f" stroke-width="8"/>
<circle cx="400" cy="370" r="44" fill="none" stroke="#ff5a1f" stroke-width="5" opacity=".5"/>
<path d="M230 330h-40a22 22 0 0 0-22 22v40a22 22 0 0 0 22 22h40z" fill="url(#body)"/>
<path d="M570 330h40a22 22 0 0 1 22 22v40a22 22 0 0 1-22 22h-40z" fill="url(#body)"/>
<rect x="232" y="210" width="336" height="90" rx="60" fill="url(#glass)"/>""",
    # Cargador de auto USB-C
    "carcharger": """<rect x="330" y="420" width="140" height="210" rx="30" fill="url(#bodyV)"/>
<rect x="300" y="170" width="200" height="270" rx="60" fill="url(#body)"/>
<rect x="355" y="230" width="34" height="70" rx="12" fill="#0b0f18"/>
<rect x="411" y="230" width="34" height="70" rx="12" fill="#0b0f18"/>
<circle cx="400" cy="360" r="10" fill="#4c78ff"/>
<rect x="310" y="180" width="180" height="60" rx="40" fill="url(#glass)"/>""",
    # Transmisor / adaptador bluetooth de auto
    "fmtx": """<rect x="340" y="470" width="120" height="160" rx="26" fill="url(#bodyV)"/>
<circle cx="400" cy="330" r="170" fill="url(#body)"/>
<circle cx="400" cy="330" r="120" fill="#0b0f18"/>
<text x="400" y="352" font-family="Arial,Helvetica,sans-serif" font-size="64" font-weight="700" fill="#4c78ff" text-anchor="middle">88.5</text>
<circle cx="400" cy="330" r="150" fill="none" stroke="{mid}" stroke-width="6" opacity=".6"/>
<path d="M260 250a170 170 0 0 1 280 0" fill="none" stroke="#fff" stroke-width="10" opacity=".35" stroke-linecap="round"/>""",
    # Inflador portatil
    "inflator": """<rect x="260" y="230" width="280" height="400" rx="56" fill="url(#body)"/>
<rect x="300" y="280" width="200" height="120" rx="22" fill="#0b0f18"/>
<text x="400" y="365" font-family="Arial,Helvetica,sans-serif" font-size="70" font-weight="700" fill="#4c78ff" text-anchor="middle">35</text>
<circle cx="350" cy="470" r="24" fill="{mid}"/><circle cx="450" cy="470" r="24" fill="{mid}"/>
<path d="M400 230c0-60 60-80 120-70" fill="none" stroke="#0b0f18" stroke-width="16" stroke-linecap="round"/>
<rect x="270" y="240" width="260" height="70" rx="40" fill="url(#glass)"/>""",
    # Auriculares in-ear con estuche
    "earbuds": """<rect x="230" y="330" width="340" height="270" rx="120" fill="url(#body)"/>
<path d="M240 420h320" stroke="{mid}" stroke-width="5" opacity=".7"/>
<circle cx="400" cy="560" r="8" fill="#4ade80"/>
<ellipse cx="320" cy="250" rx="62" ry="70" fill="url(#body)"/>
<rect x="300" y="270" width="38" height="120" rx="19" fill="url(#bodyV)"/>
<ellipse cx="480" cy="250" rx="62" ry="70" fill="url(#body)"/>
<rect x="462" y="270" width="38" height="120" rx="19" fill="url(#bodyV)"/>
<ellipse cx="320" cy="228" rx="34" ry="24" fill="url(#glass)"/><ellipse cx="480" cy="228" rx="34" ry="24" fill="url(#glass)"/>""",
    # Smartwatch
    "watch": """<rect x="330" y="110" width="140" height="190" rx="30" fill="url(#bodyV)"/>
<rect x="330" y="500" width="140" height="190" rx="30" fill="url(#bodyV)"/>
<rect x="270" y="250" width="260" height="300" rx="72" fill="url(#body)"/>
<rect x="292" y="272" width="216" height="256" rx="56" fill="#0b0f18"/>
<text x="400" y="395" font-family="Arial,Helvetica,sans-serif" font-size="72" font-weight="700" fill="#fff" text-anchor="middle">10:09</text>
<path d="M330 440h40l14-26 20 52 16-26h50" fill="none" stroke="#ff5a1f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="532" y="340" width="18" height="70" rx="8" fill="{mid}"/>""",
    # Pulsera deportiva
    "band": """<ellipse cx="400" cy="400" rx="230" ry="150" fill="none" stroke="url(#bodyV)" stroke-width="70"/>
<rect x="320" y="230" width="160" height="110" rx="40" fill="#0b0f18"/>
<text x="400" y="300" font-family="Arial,Helvetica,sans-serif" font-size="46" font-weight="700" fill="#4c78ff" text-anchor="middle">8,412</text>""",
    # Proyector portatil
    "projector": """<path d="M280 390L80 300v200z" fill="#fff6c2" opacity=".55"/>
<rect x="240" y="270" width="380" height="300" rx="60" fill="url(#body)"/>
<circle cx="340" cy="420" r="82" fill="#0b0f18"/>
<circle cx="340" cy="420" r="54" fill="url(#screen)"/>
<circle cx="322" cy="400" r="16" fill="#fff" opacity=".6"/>
<rect x="470" y="330" width="110" height="18" rx="9" fill="{mid}"/>
<rect x="470" y="370" width="110" height="18" rx="9" fill="{mid}"/>
<rect x="470" y="410" width="110" height="18" rx="9" fill="{mid}"/>
<rect x="260" y="280" width="340" height="70" rx="40" fill="url(#glass)"/>""",
    # Microfono corbatero inalambrico
    "mic": """<rect x="230" y="420" width="200" height="200" rx="44" fill="url(#body)"/>
<rect x="270" y="470" width="40" height="80" rx="20" fill="#0b0f18"/>
<rect x="350" y="470" width="40" height="80" rx="20" fill="#0b0f18"/>
<rect x="430" y="200" width="160" height="220" rx="46" fill="url(#body)"/>
<circle cx="510" cy="275" r="46" fill="#0b0f18"/>
<g stroke="{mid}" stroke-width="4" opacity=".8"><path d="M478 260h64M478 275h64M478 290h64"/></g>
<rect x="470" y="420" width="80" height="70" rx="18" fill="#0b0f18"/>
<rect x="440" y="210" width="140" height="60" rx="30" fill="url(#glass)"/>""",
    # Aro de luz
    "ringlight": """<rect x="390" y="480" width="20" height="200" fill="url(#bodyV)"/>
<path d="M330 690l70-40 70 40" stroke="url(#bodyV)" stroke-width="16" fill="none" stroke-linecap="round"/>
<circle cx="400" cy="300" r="190" fill="none" stroke="url(#body)" stroke-width="40"/>
<circle cx="400" cy="300" r="190" fill="none" stroke="#fff8d6" stroke-width="22" opacity=".95"/>
<rect x="355" y="230" width="90" height="170" rx="16" fill="#0b0f18"/>
<rect x="362" y="240" width="76" height="150" rx="10" fill="url(#screen)"/>""",
    # Power bank
    "powerbank": """<rect x="250" y="170" width="300" height="470" rx="60" fill="url(#body)"/>
<rect x="270" y="190" width="260" height="120" rx="48" fill="url(#glass)"/>
<g fill="#4ade80"><circle cx="355" cy="560" r="9"/><circle cx="385" cy="560" r="9"/><circle cx="415" cy="560" r="9"/><circle cx="445" cy="560" r="9" opacity=".3"/></g>
<rect x="370" y="610" width="60" height="16" rx="8" fill="#0b0f18"/>
<circle cx="400" cy="400" r="76" fill="none" stroke="{mid}" stroke-width="6" opacity=".7"/>""",
    # Repetidor WiFi
    "repeater": """<rect x="270" y="300" width="260" height="320" rx="48" fill="url(#body)"/>
<rect x="320" y="620" width="40" height="40" rx="6" fill="{mid}"/><rect x="440" y="620" width="40" height="40" rx="6" fill="{mid}"/>
<rect x="250" y="150" width="26" height="200" rx="13" fill="url(#bodyV)"/>
<rect x="524" y="150" width="26" height="200" rx="13" fill="url(#bodyV)"/>
<g fill="none" stroke="#4c78ff" stroke-width="14" stroke-linecap="round"><path d="M340 430a85 85 0 0 1 120 0"/><path d="M310 400a128 128 0 0 1 180 0"/></g>
<circle cx="400" cy="470" r="14" fill="#4c78ff"/>""",
    # Tripode para celular
    "tripod": """<g stroke="url(#bodyV)" stroke-width="20" stroke-linecap="round"><path d="M400 470L270 680"/><path d="M400 470L530 680"/><path d="M400 470V690"/></g>
<rect x="385" y="330" width="30" height="150" fill="url(#bodyV)"/>
<rect x="320" y="110" width="160" height="240" rx="24" fill="#0b0f18"/>
<rect x="330" y="122" width="140" height="216" rx="16" fill="url(#screen)"/>
<rect x="300" y="200" width="22" height="70" rx="8" fill="url(#body)"/><rect x="478" y="200" width="22" height="70" rx="8" fill="url(#body)"/>""",
}

PRODUCTS = {
    "soporte-auto-cierre-auto": ("mount", "graphite"),
    "soporte-auto-cierre-auto-blanco": ("mount", "white"),
    "cargador-auto-65w": ("carcharger", "graphite"),
    "cargador-auto-100w": ("carcharger", "blue"),
    "transmisor-bluetooth-auto": ("fmtx", "graphite"),
    "inflador-portatil": ("inflator", "graphite"),
    "auriculares-anc": ("earbuds", "white"),
    "auriculares-sport": ("earbuds", "graphite"),
    "auriculares-mini": ("earbuds", "sand"),
    "smartwatch-amoled": ("watch", "graphite"),
    "smartwatch-sport": ("watch", "blue"),
    "pulsera-fitness": ("band", "graphite"),
    "proyector-smart": ("projector", "white"),
    "proyector-mini": ("projector", "sand"),
    "proyector-pro": ("projector", "graphite"),
    "microfono-corbatero-dual": ("mic", "graphite"),
    "microfono-corbatero-usbc": ("mic", "white"),
    "aro-de-luz": ("ringlight", "graphite"),
    "tripode-celular": ("tripod", "graphite"),
    "powerbank-magnetico": ("powerbank", "white"),
    "powerbank-20000": ("powerbank", "graphite"),
    "powerbank-slim": ("powerbank", "blue"),
    "repetidor-wifi": ("repeater", "white"),
    "repetidor-wifi-ax": ("repeater", "graphite"),
}

for slug, (kind, tone) in PRODUCTS.items():
    (OUT / f"{slug}.svg").write_text(frame(tone, ART[kind]), encoding="utf-8")

print(f"{len(PRODUCTS)} ilustraciones en {OUT}")
