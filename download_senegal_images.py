import json
import re
import shutil
import urllib.parse
import urllib.request
from pathlib import Path
from html import unescape

API = "https://commons.wikimedia.org/w/api.php"
DEST = Path("frontend/public/images")
DEST.mkdir(parents=True, exist_ok=True)

PHOTOS = {
    "hero.jpg": "Senegal baobab landscape nature",
    "dakar.jpg": "Dakar Goree Senegal",
    "lac-rose.jpg": "Lac Rose Retba Senegal",
    "bandia.jpg": "Bandia Reserve Senegal giraffe",
    "saint-louis.jpg": "Saint Louis Senegal Faidherbe bridge",
    "djoudj.jpg": "Djoudj Senegal pelicans birds",
    "saloum.jpg": "Saloum Delta Senegal mangrove pirogue",
    "casamance.jpg": "Casamance Senegal Cap Skirring beach",
    "kedougou.jpg": "Dindefelo Kedougou Senegal waterfall",
}

def request_json(params):
    url = API + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "SenegalNatureWebsite/1.0 (image attribution)"}
    )
    with urllib.request.urlopen(req, timeout=40) as response:
        return json.loads(response.read())

def clean(value):
    return unescape(re.sub(r"<[^>]+>", "", value or "")).strip()

credits = []

for filename, query in PHOTOS.items():
    print(f"\nRecherche : {filename} ({query})")

    try:
        data = request_json({
            "action": "query",
            "format": "json",
            "generator": "search",
            "gsrsearch": f"filemime:image/jpeg {query}",
            "gsrnamespace": 6,
            "gsrlimit": 15,
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "iiurlwidth": 1600,
        })

        pages = data.get("query", {}).get("pages", {})
        selected = None

        for page in sorted(pages.values(), key=lambda p: p.get("index", 999)):
            info = page.get("imageinfo", [{}])[0]
            meta = info.get("extmetadata", {})
            license_name = clean(meta.get("LicenseShortName", {}).get("value", ""))
            license_lower = license_name.lower()

            if not license_name:
                continue
            if "nc" in license_lower or "nd" in license_lower:
                continue

            if info.get("thumburl"):
                selected = (page, info, meta)
                break

        if not selected:
            print("Aucune photo JPEG avec licence compatible trouvée.")
            continue

        page, info, meta = selected
        image_url = info["thumburl"]

        req = urllib.request.Request(
            image_url,
            headers={"User-Agent": "SenegalNatureWebsite/1.0"}
        )

        with urllib.request.urlopen(req, timeout=60) as response:
            content = response.read()

        if not content.startswith(b"\xff\xd8"):
            print("Format inattendu, fichier ignoré.")
            continue

        (DEST / filename).write_bytes(content)

        author = clean(meta.get("Artist", {}).get("value", "Auteur non indiqué"))
        license_name = clean(meta.get("LicenseShortName", {}).get("value", "Licence non indiquée"))
        description_url = page.get("canonicalurl", "")

        credits.append(
            f"Fichier : {filename}\n"
            f"Titre Commons : {page.get('title', '')}\n"
            f"Auteur : {author}\n"
            f"Licence : {license_name}\n"
            f"Source : {description_url}\n"
        )

        print(f"Téléchargée : {filename} | {license_name}")

    except Exception as error:
        print(f"Erreur pour {filename} : {error}")

# Images des circuits : réutilisation des photos déjà téléchargées
for target, source in {
    "circuit-essentiel.jpg": "dakar.jpg",
    "circuit-saloum.jpg": "saloum.jpg",
    "circuit-casamance.jpg": "casamance.jpg",
    "circuit-kedougou.jpg": "kedougou.jpg",
}.items():
    source_path = DEST / source
    if source_path.exists():
        shutil.copy2(source_path, DEST / target)

(DEST / "CREDITS-PHOTOS.txt").write_text(
    "\n\n".join(credits),
    encoding="utf-8"
)

print("\n===== BILAN DES PHOTOS =====")
for file in sorted(DEST.glob("*.jpg")):
    print(f"{file.name} : {file.stat().st_size // 1024} Ko")

print("\nCrédits enregistrés dans CREDITS-PHOTOS.txt")
