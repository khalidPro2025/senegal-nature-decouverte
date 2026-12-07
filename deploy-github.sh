#!/bin/bash

set -e

PROJECT_DIR="$HOME/projets/senade"
COMMIT_MESSAGE="${1:-Mise à jour du site Sénégal Nature et Découverte}"

echo "=========================================="
echo "   DEPLOIEMENT SENADE VERS GITHUB"
echo "=========================================="

cd "$PROJECT_DIR"

# 1. Vérifier Git
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "ERREUR : ce dossier n'est pas un dépôt Git."
    exit 1
fi

# 2. Vérifier le dépôt distant
if ! git remote get-url origin >/dev/null 2>&1; then
    echo "ERREUR : aucun dépôt distant 'origin' configuré."
    exit 1
fi

echo ""
echo "Dépôt GitHub :"
git remote get-url origin

# 3. Vérifier la branche
BRANCH=$(git branch --show-current)

if [ -z "$BRANCH" ]; then
    echo "ERREUR : aucune branche Git active."
    exit 1
fi

echo "Branche : $BRANCH"

# 4. Compiler le frontend
echo ""
echo "ETAPE 1/4 : Compilation du frontend"

cd "$PROJECT_DIR/frontend"

npm run build

cd "$PROJECT_DIR"

# 5. Ajouter les modifications
echo ""
echo "ETAPE 2/4 : Préparation des fichiers"

git add -A

# 6. Vérifier qu'aucun fichier sensible n'est staged
echo ""
echo "ETAPE 3/4 : Vérification de sécurité"

if git diff --cached --name-only | grep -Ei \
'(^|/)(\.env($|\.)|id_rsa|id_ed25519|.*\.pem$|.*\.key$|credentials\.json$|secrets\.json$)'; then
    echo ""
    echo "ERREUR : fichier potentiellement sensible détecté."
    echo "Aucun envoi vers GitHub effectué."
    exit 1
fi

# 7. Commit
if git diff --cached --quiet; then
    echo "Aucune modification à enregistrer."
else
    git commit -m "$COMMIT_MESSAGE"
fi

# 8. Envoyer vers GitHub
echo ""
echo "ETAPE 4/4 : Envoi vers GitHub"

git push -u origin "$BRANCH"

echo ""
echo "=========================================="
echo "   DEPLOIEMENT GITHUB TERMINE"
echo "=========================================="

echo "Branche envoyée : $BRANCH"
echo "Dernier commit :"
git log -1 --oneline

