#!/usr/bin/env bash
set -Eeuo pipefail

# ==========================================================
# SENADE - Publication professionnelle vers GitHub
# Projet : Sénégal Nature & Découverte
# ==========================================================

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BRANCH=""
COMMIT_MESSAGE=""
AUTO_CONFIRM=false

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

usage() {
    cat <<'EOF'
Utilisation :
  ./deploy-github.sh
  ./deploy-github.sh "feat: description de la mise à jour"
  ./deploy-github.sh --yes "fix: correction technique"

Options :
  --yes       Confirmer automatiquement le commit et le push
  -h, --help  Afficher cette aide

Sans --yes, le script demande confirmation avant publication.
EOF
}

while (($#)); do
    case "$1" in
        --yes)
            AUTO_CONFIRM=true
            shift
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        -*)
            die "Option inconnue : $1"
            ;;
        *)
            if [[ -z "$COMMIT_MESSAGE" ]]; then
                COMMIT_MESSAGE="$1"
            else
                die "Trop d'arguments."
            fi
            shift
            ;;
    esac
done

trap 'error "Échec à la ligne ${LINENO}. Publication interrompue."' ERR

cd "$PROJECT_DIR"

echo
echo "=========================================================="
echo "       SENADE | CONTRÔLE ET PUBLICATION GITHUB"
echo "=========================================================="
echo

# 1. Vérification des outils
log "Vérification des outils nécessaires..."

for cmd in git docker npm; do
    command -v "$cmd" >/dev/null 2>&1 || die "Commande introuvable : $cmd"
done

git rev-parse --is-inside-work-tree >/dev/null 2>&1 \
    || die "Ce dossier n'est pas un dépôt Git."

ok "Git, Docker et npm sont disponibles."

# 2. Vérification de la branche et du dépôt distant
BRANCH="$(git branch --show-current)"
[[ -n "$BRANCH" ]] || die "Impossible de déterminer la branche Git."

REMOTE_URL="$(git remote get-url origin 2>/dev/null)" \
    || die "Le dépôt distant 'origin' n'est pas configuré."

log "Branche : $BRANCH"
log "Dépôt distant : $REMOTE_URL"

# 3. Protection du fichier .env
log "Vérification de la protection des variables d'environnement..."

if [[ -f .env ]]; then
    git check-ignore -q .env \
        || die "Le fichier .env existe mais n'est pas ignoré par Git."
fi

if git ls-files --error-unmatch .env >/dev/null 2>&1; then
    die "Le fichier .env est suivi par Git. Retirez-le de l'index avant de continuer."
fi

ok "Le fichier .env n'est pas suivi par Git."

# 4. Validation Docker Compose
log "Validation de la configuration Docker Compose..."

if [[ -f docker-compose.yml ]]; then
    docker compose -f docker-compose.yml config -q \
        || die "La configuration Docker Compose de production est invalide."
    ok "Configuration Docker Compose de production valide."
fi

if [[ -f docker-compose.dev.yml ]]; then
    docker compose -f docker-compose.dev.yml config -q \
        || die "La configuration Docker Compose de développement est invalide."
    ok "Configuration Docker Compose de développement valide."
fi

# 5. Compilation du frontend
log "Compilation du frontend..."

if [[ -f frontend/package.json ]]; then
    (
        cd frontend
        npm run build
    ) || die "La compilation du frontend a échoué."

    ok "Compilation du frontend réussie."
else
    warn "Aucun frontend/package.json trouvé : compilation ignorée."
fi

# 6. Préparation des modifications
log "Ajout des modifications au suivi Git..."
git add -A

# 7. Contrôle des fichiers sensibles dans les fichiers indexés
log "Contrôle des noms de fichiers avant publication..."

while IFS= read -r -d '' file; do
    base="$(basename "$file")"

    case "$base" in
        .env)
            die "Fichier .env détecté dans l'index Git : $file"
            ;;
        .env.*)
            [[ "$base" == ".env.example" ]] \
                || die "Fichier d'environnement potentiellement sensible : $file"
            ;;
    esac

    case "$file" in
        *.key|*.pem|*.p12|*.pfx|*/id_rsa|*/id_ed25519|*.backup|*.bak|*.zip)
            die "Fichier potentiellement sensible ou temporaire : $file"
            ;;
    esac
done < <(git diff --cached --name-only -z)

ok "Aucun fichier interdit détecté dans les fichiers indexés."

# 8. Vérification des erreurs de format dans le patch
git diff --cached --check \
    || die "Des erreurs d'espacement ou de format sont présentes dans les modifications."

# 9. Vérification des modifications à publier
if git diff --cached --quiet; then
    ok "Aucune modification à publier."
    exit 0
fi

echo
log "Résumé des modifications préparées :"
git diff --cached --stat

echo
log "Fichiers qui seront publiés :"
git diff --cached --name-only

# 10. Message de commit
if [[ -z "$COMMIT_MESSAGE" ]]; then
    read -r -p "Message du commit : " COMMIT_MESSAGE
fi

[[ -n "$COMMIT_MESSAGE" ]] || die "Le message du commit est obligatoire."

# 11. Confirmation
echo
warn "Les modifications vont être envoyées sur GitHub."
echo "Dépôt : $REMOTE_URL"
echo "Branche : $BRANCH"
echo "Commit : $COMMIT_MESSAGE"
echo

if [[ "$AUTO_CONFIRM" != true ]]; then
    read -r -p "Confirmer le commit et le push ? [y/N] " answer
    [[ "$answer" =~ ^[YyOo]$ ]] || {
        warn "Publication annulée. Les fichiers restent préparés dans Git."
        exit 0
    }
fi

# 12. Commit
log "Création du commit..."
git commit -m "$COMMIT_MESSAGE"

# 13. Publication
log "Envoi des modifications vers GitHub..."
git push -u origin "$BRANCH"

# 14. Vérification finale
echo
if [[ -z "$(git status --porcelain)" ]]; then
    ok "Répertoire Git propre."
else
    warn "Des modifications locales restent présentes."
fi

echo
echo "=========================================================="
echo -e "${GREEN}PUBLICATION GITHUB TERMINÉE${NC}"
echo "Branche : $BRANCH"
echo "Commit : $(git rev-parse --short HEAD)"
echo "=========================================================="
