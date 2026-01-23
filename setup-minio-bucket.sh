#!/bin/bash

# Script de création du bucket MinIO pour Strapi
# Ce script utilise s3cmd pour créer le bucket de manière compatible S3

set -e

echo "🪣 Création du bucket MinIO pour Strapi..."

# Configuration
MINIO_HOST="http://localhost:9000"
BUCKET_NAME="${AWS_BUCKET:-strapi-uploads}"
ACCESS_KEY="${MINIO_ROOT_USER:-minioadmin}"
SECRET_KEY="${MINIO_ROOT_PASSWORD:-minioadmin}"

# Vérifier que s3cmd est installé
if ! command -v s3cmd &> /dev/null; then
    echo "❌ s3cmd n'est pas installé."
    echo "📦 Installation (macOS) : brew install s3cmd"
    echo "📦 Installation (Linux) : sudo apt install s3cmd"
    exit 1
fi

# Créer un fichier de config temporaire pour s3cmd
CONFIG_FILE=$(mktemp)
cat > "$CONFIG_FILE" << EOF
[default]
access_key = $ACCESS_KEY
secret_key = $SECRET_KEY
host_base = localhost:9000
host_bucket = localhost:9000
use_https = False
signature_v2 = False
EOF

echo "📡 Connexion à MinIO sur $MINIO_HOST..."

# Créer le bucket
if s3cmd -c "$CONFIG_FILE" mb "s3://$BUCKET_NAME" 2>/dev/null; then
    echo "✅ Bucket '$BUCKET_NAME' créé avec succès"
elif s3cmd -c "$CONFIG_FILE" ls "s3://$BUCKET_NAME" &> /dev/null; then
    echo "ℹ️  Le bucket '$BUCKET_NAME' existe déjà"
else
    echo "❌ Erreur lors de la création du bucket"
    rm -f "$CONFIG_FILE"
    exit 1
fi

# Configurer les permissions publiques en lecture
echo "🔓 Configuration des permissions publiques..."

# Créer une policy JSON temporaire pour lecture publique
POLICY_FILE=$(mktemp)
cat > "$POLICY_FILE" << EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {"AWS": "*"},
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::$BUCKET_NAME/*"]
    }
  ]
}
EOF

# Appliquer la policy avec s3cmd
if s3cmd -c "$CONFIG_FILE" setpolicy "$POLICY_FILE" "s3://$BUCKET_NAME" 2>/dev/null; then
    echo "✅ Policy de lecture publique configurée"
else
    echo "⚠️  Impossible de configurer la policy avec s3cmd"
fi

rm -f "$POLICY_FILE"

# Lister les buckets pour vérifier
echo ""
echo "📋 Buckets disponibles :"
s3cmd -c "$CONFIG_FILE" ls

# Nettoyer le fichier de config temporaire
rm -f "$CONFIG_FILE"

echo ""
echo "✨ Configuration terminée !"
echo "🌐 Console MinIO : http://localhost:9001"
echo "🔐 Login : $ACCESS_KEY / $SECRET_KEY"
