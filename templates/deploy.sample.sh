#!/bin/bash
set -euo pipefail

SSH_HOST="deploy"
REMOTE_DIR="/home/deploy/projects/<app>"

SERVICES="$*"

echo "🚀 Deploying to production..."

echo "📁 Ensuring deployment directory..."
ssh "$SSH_HOST" "mkdir -p $REMOTE_DIR"

echo "📦 Copying docker-compose.yml..."
rsync -az docker-compose.yml "$SSH_HOST:$REMOTE_DIR/"

echo "🔐 Copying .env..."
rsync -az .env "$SSH_HOST:$REMOTE_DIR/.env"
ssh "$SSH_HOST" "chmod 600 $REMOTE_DIR/.env"

echo "⬇️  Pulling images and starting services..."
ssh "$SSH_HOST" "cd $REMOTE_DIR && docker compose pull $SERVICES && docker compose up -d --remove-orphans $SERVICES"

echo "✨ Done!"
