#!/bin/bash
set -euo pipefail

# ---- Colors & Emojis ----
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
OK="✅"; WARN="⚠️"; ERR="❌"; INFO="ℹ️"
log() { echo -e "${GREEN}${OK} [$1] ${2}${NC}"; }
warn() { echo -e "${YELLOW}${WARN} [$1] ${2}${NC}"; }
err() { echo -e "${RED}${ERR} [$1] ${2}${NC}"; }
info() { echo -e "${INFO} [$1] ${2}"; }

require() { command -v "$1" >/dev/null 2>&1 || { err "SYSTEM" "$1 not installed"; exit 1; }; }
require docker

REGISTRY=${CI_REGISTRY:-"registry.gitlab.com"}
IMAGE_NAME=${CI_PROJECT_PATH:-"tribenture/tribenture-web-ui"}
DOCKERFILE=${DOCKERFILE:-"etc/docker/Dockerfile"}

# ---- ENV VALIDATION ----
[ -z "${CI_REGISTRY_USER:-}" ] && err "ENV" "Missing CI_REGISTRY_USER" && exit 1
[ -z "${CI_REGISTRY_PASSWORD:-}" ] && err "ENV" "Missing CI_REGISTRY_PASSWORD" && exit 1
[ -z "${TAG:-}" ] && err "ENV" "TAG is required (e.g. v1.0.3)" && exit 1

# ---- DOCKER LOGIN ----
info "LOGIN" "Logging into $REGISTRY..."
echo "$CI_REGISTRY_PASSWORD" | docker login "$REGISTRY" -u "$CI_REGISTRY_USER" --password-stdin

# ---- BUILD & PUSH SINGLE IMAGE ----
info "BUILD" "Building image: $REGISTRY/$IMAGE_NAME:$TAG"
docker build \
  -t "$REGISTRY/$IMAGE_NAME:$TAG" \
  -f "$DOCKERFILE" .

log "PUSH" "Pushing image: $REGISTRY/$IMAGE_NAME:$TAG"
docker push "$REGISTRY/$IMAGE_NAME:$TAG"

log "DONE" "✅ Successfully built and pushed: $REGISTRY/$IMAGE_NAME:$TAG"