#!/bin/bash
set -euo pipefail

# ---- Colors ----
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; NC='\033[0m'
log() { echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"; }
warn() { echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"; }
err() { echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"; }

require() { command -v "$1" &>/dev/null || { err "$1 not installed"; exit 1; }; }

# ---- CONFIG ----
require docker
if ! command -v docker-compose &> /dev/null; then
  err "docker-compose is required but not installed"
  err "Please install docker-compose on the server first"
  exit 1
fi

STACK_NAME=${STACK_NAME:-mynewprojectname}
SERVICE_NAME=${SERVICE_NAME:-web}
BASE_COMPOSE_FILE=${COMPOSE_FILE:-docker-compose.yml}
OVERRIDE_FILE="docker-compose.override.yml"
NETWORK=${NETWORK:-public-network}
REGISTRY=${CI_REGISTRY:-"registry.gitlab.com"}
IMAGE_NAME=${CI_PROJECT_PATH:-"mynewprojectname/mynewprojectname-web-ui"}

[[ -z "${CI_REGISTRY_USER:-}" || -z "${CI_REGISTRY_PASSWORD:-}" ]] && err "Missing registry credentials" && exit 1
[[ -z "${TAG:-}" ]] && err "TAG must be set (e.g. v1.0.34)" && exit 1
[[ ! -f "$BASE_COMPOSE_FILE" ]] && err "Compose file $BASE_COMPOSE_FILE not found!" && exit 1

# Compose files info
if [[ -f "$OVERRIDE_FILE" ]]; then
  log "Using compose files: $BASE_COMPOSE_FILE and $OVERRIDE_FILE"
else
  warn "Override file $OVERRIDE_FILE not found. Continuing without it."
fi

# ---- Login and Setup Registry Auth ----
echo "$CI_REGISTRY_PASSWORD" | docker login "$REGISTRY" -u "$CI_REGISTRY_USER" --password-stdin

CONFIG_NAME="gitlab-registry-auth"
if ! docker config ls --format '{{.Name}}' | grep -q "^${CONFIG_NAME}$"; then
  log "Creating registry authentication config..."
  mkdir -p ~/.docker
  [[ -f ~/.docker/config.json ]] || echo '{"auths":{}}' > ~/.docker/config.json
  cat ~/.docker/config.json | base64 | docker config create "$CONFIG_NAME" - || true
fi

# ---- Ensure overlay network ----
if ! docker network ls --format '{{.Name}}' | grep -q "^$NETWORK$"; then
  log "Creating overlay network $NETWORK..."
  docker network create --driver=overlay "$NETWORK"
else
  log "Overlay network $NETWORK already exists."
fi

# ---- Update image tag in compose file(s) ----
FULL_IMAGE="$REGISTRY/$IMAGE_NAME:$TAG"
log "Updating image to $FULL_IMAGE in $BASE_COMPOSE_FILE"
sed -i "s|image: .*|image: $FULL_IMAGE|g" "$BASE_COMPOSE_FILE"
if [[ -f "$OVERRIDE_FILE" ]]; then
  sed -i "s|image: .*|image: $FULL_IMAGE|g" "$OVERRIDE_FILE"
fi

# ---- Pull image ----
log "Pulling $FULL_IMAGE..."
docker pull "$FULL_IMAGE"

# ---- Deploy ----
log "Deploying stack $STACK_NAME..."
if [[ -f "$OVERRIDE_FILE" ]]; then
  docker stack deploy -c "$BASE_COMPOSE_FILE" -c "$OVERRIDE_FILE" "$STACK_NAME"
else
  docker stack deploy -c "$BASE_COMPOSE_FILE" "$STACK_NAME"
fi

# ---- Verify service ----
TARGET_SERVICE="${STACK_NAME}_${SERVICE_NAME}"
log "Waiting for $TARGET_SERVICE to be running..."
for i in {1..30}; do
  REPLICAS=$(docker service ls --filter name=$TARGET_SERVICE --format '{{.Replicas}}')
  if [[ -z "$REPLICAS" ]]; then
    warn "Service $TARGET_SERVICE not created yet... ($i/30)"
    sleep 2
    continue
  fi
  RUNNING=$(echo "$REPLICAS" | cut -d'/' -f1)
  TOTAL=$(echo "$REPLICAS" | cut -d'/' -f2)
  if [[ "$RUNNING" == "$TOTAL" && "$TOTAL" != "0" ]]; then
    log "✅ $TARGET_SERVICE is running ($RUNNING/$TOTAL)"
    break
  fi
  [[ $i -eq 30 ]] && { err "❌ $TARGET_SERVICE failed to start"; docker service logs "$TARGET_SERVICE" --tail 50 || true; exit 1; }
  warn "Waiting for health: ($RUNNING/$TOTAL)... ($i/30)"
  sleep 2
done

docker service ps "$TARGET_SERVICE" --no-trunc || true
log "✅ Deployment complete for service: $TARGET_SERVICE"