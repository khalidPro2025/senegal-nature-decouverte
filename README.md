# SENEGAL NATURE – Sénégal Nature & Découverte

## Développement (hot reload) -> http://localhost:5173
    docker compose -f docker-compose.dev.yml up

## Production locale -> http://localhost
    cp .env.example .env   # éditez les valeurs
    docker compose up -d --build

## Production réelle
- DNS : A senegalnature.com -> IP du serveur
- .env : DOMAIN=senegalnature.com et ALLOWED_ORIGIN=https://senegalnature.com
- docker compose up -d --build   (HTTPS automatique)

## Photos
Placez vos images dans frontend/public/images/ (voir liste dans src/data/content.js).
Sans photo, un dégradé aux couleurs du Sénégal s'affiche.

## Demandes reçues
    docker compose exec db psql -U senade -d senade -c "SELECT created_at,name,email,circuit FROM inquiries ORDER BY id DESC LIMIT 10;"
