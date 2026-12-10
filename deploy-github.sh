#!/usr/bin/env bash
set -Eeuo pipefail

# ==========================================================
# SENADE - Publication sécurisée vers GitHub
# Projet : Sénégal Nature & Découverte
# ==========================================================

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BRANCH=""
COMMIT_MESSAGE="chore: update SENADE application"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log()   { echo -e "${BLUE}[INFO]${NC} $*"; }
ok()    { echo -e "${GREEN}[OK]${NC} $*"; }
warn()  { echo -e "${YELLOW}[ATTENTION]${NC} $*"; }
error() { echo -e "${RED}[ERREUR]${NC} $*" >&2; }
die()   { error "$*"; exit 1; }

trap 'error "Échec à la ligne ${LINENO}. Publication interrompue."' ERR

cd "$PROJECT_DIR"

echo
echo "=========================================================="
echo "       SENADE | PUBLICATION GITHUB SECURISEE"
echo "=========================================================="
echo

# 1. Vérification des outils
log "Vérification des outils..."

for cmd in git docker npm; do
    command -v "$cmd" >/dev/null 2>&1 \
        || die "Commande introuvable : $cmd"
done

git rev-parse --is-inside-work-tree >/dev/null 2>&1 \
    || die "Dépôt Git introuvable."

ok "Git, Docker et npm disponibles."

# 2. Vérification de la branche
BRANCH="$(git branch --show-current)"

[[ -n "$BRANCH" ]] || die "Branche Git indéterminée."

REMOTE_URL="$(git remote get-url origin 2>/dev/null)" \
    || die "Dépôt distant origin absent."

log "Branche : $BRANCH"
log "Dépôt : $REMOTE_URL"

# 3. Protection des variables d'environnement
log "Contrôle des fichiers d'environnement..."

while IFS= read -r -d '' file; do
    base="$(basename "$file")"

    case "$base" in
        .env)
            die "Fichier .env détecté : $file"
            ;;
        .env.*)
            [[ "$base" == ".env.example" ]] \
                || die "Fichier d'environnement interdit : $file"
            ;;
    esac
done < <(git ls-files -z)

if [[ -f .env ]]; then
    git check-ignore -q .env \
        || die ".env n'est pas protégé par .gitignore."
fi

ok "Protection des fichiers .env vérifiée."

# 4. Validation Docker Compose
log "Validation Docker Compose..."

if [[ -f docker-compose.yml ]]; then
    docker compose -f docker-compose.yml config -q \
        || die "Configuration Docker Compose invalide."

    ok "Configuration de production valide."
fi

if [[ -f docker-compose.dev.yml ]]; then
    docker compose -f docker-compose.dev.yml config -q \
        || die "Configuration Docker Compose dev invalide."

    ok "Configuration de développement valide."
fi

# 5. Compilation frontend
log "Compilation frontend..."

if [[ -f frontend/package.json ]]; then
    (
        cd frontend
        npm run build
    ) || die "Échec de compilation frontend."

    ok "Compilation frontend réussie."
else
    warn "Frontend absent : compilation ignorée."
fi

# 6. Tests backend disponibles
log "Vérification des tests backend..."

if [[ -f backend/package.json ]]; then
    (
        cd backend
        npm run test --if-present
    ) || die "Échec des tests backend."

    ok "Vérification des tests backend terminée."
else
    warn "Aucun package.json backend."
fi

# 7. Préparation Git
log "Préparation des fichiers Git..."

git add -A

# 8. Contrôle des fichiers interdits
log "Contrôle approfondi des fichiers indexés..."

while IFS= read -r -d '' file; do

    base="$(basename "$file")"
    lower="${file,,}"

    # Fichiers d'environnement
    case "$base" in
        .env)
            die "Fichier .env interdit : $file"
            ;;
        .env.*)
            [[ "$base" == ".env.example" ]] \
                || die "Fichier sensible : $file"
            ;;
    esac

    # Sauvegardes et fichiers temporaires
    if [[ "$lower" =~ \.backup([._-].*)?$ ]] ||
       [[ "$lower" =~ \.bak([._-].*)?$ ]] ||
       [[ "$lower" =~ (^|/)backup[-_].* ]] ||
       [[ "$lower" =~ \.(old|orig|swp|tmp)$ ]] ||
       [[ "$lower" =~ ~ ]]; then

        die "Sauvegarde ou fichier temporaire interdit : $file"
    fi

    # Clés et certificats privés
    if [[ "$lower" =~ \.(key|pem|p12|pfx|jks|keystore)$ ]] ||
       [[ "$lower" =~ (^|/)(id_rsa|id_ed25519)$ ]]; then

        die "Clé privée ou certificat potentiellement sensible : $file"
    fi

done < <(git diff --cached --name-only -z)

ok "Aucun fichier interdit détecté."

# 9. Vérification du contenu Git
git diff --cached --check \
    || die "Erreurs détectées dans le patch Git."

# 10. Vérification des modifications
if git diff --cached --quiet; then
    ok "Aucune modification à publier."
    exit 0
fi

echo
log "Résumé des modifications :"
git diff --cached --stat

echo
log "Fichiers préparés :"
git diff --cached --name-only

# 11. Message automatique
echo
log "Message de commit automatique :"
echo "$COMMIT_MESSAGE"

# 12. Synchronisation GitHub
log "Vérification de la branche distante..."

git fetch origin "$BRANCH" \
    || die "Impossible de récupérer les informations GitHub."

if git show-ref --verify --quiet "refs/remotes/origin/$BRANCH"; then

    if ! git merge-base --is-ancestor "origin/$BRANCH" HEAD; then
        die "La branche distante contient des commits absents localement. Synchronisation nécessaire."
    fi

    ok "Branche locale synchronisée avec l'historique distant."
else
    warn "Aucune branche distante correspondante trouvée."
fi

# 13. Confirmation
echo
warn "Les modifications vont être publiées sur GitHub."
echo "Dépôt : $REMOTE_URL"
echo "Branche : $BRANCH"
echo "Commit : $COMMIT_MESSAGE"
echo

read -r -p "Confirmer la publication ? [y/N] " answer

[[ "$answer" =~ ^[YyOo]$ ]] || {
    warn "Publication annulée. Les fichiers restent préparés."
    exit 0
}

# 14. Commit
log "Création du commit..."

git commit -m "$COMMIT_MESSAGE"

# 15. Push
log "Publication sur GitHub..."

git push -u origin "$BRANCH"

# 16. Vérification finale
echo
log "Vérification de la publication..."

git fetch origin "$BRANCH"

LOCAL_COMMIT="$(git rev-parse HEAD)"
REMOTE_COMMIT="$(git rev-parse "origin/$BRANCH")"

[[ "$LOCAL_COMMIT" == "$REMOTE_COMMIT" ]] \
    || die "Le commit distant ne correspond pas au commit local."

if [[ -z "$(git status --porcelain)" ]]; then
    ok "Répertoire Git propre."
else
    warn "Des modifications locales restent présentes."
fi

echo
echo "=========================================================="
echo -e "${GREEN}PUBLICATION GITHUB REUSSIE${NC}"
echo "Branche : $BRANCH"
echo "Commit : $(git rev-parse --short HEAD)"
echo "=========================================================="
