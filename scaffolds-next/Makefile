# ──────────────────────────────────────────────────
# scaffolds-next — Makefile
# ──────────────────────────────────────────────────

# Defaults
TYPE          ?= b2c-platform-app
NAME          ?= demo-app
TARGET        ?= tmp/$(NAME)
EXTRA_KITS    ?=
GENERATOR_DIR := generator

.PHONY: help generate generate-b2b generate-b2c typecheck clean verify list-kits install

# ─── Help ─────────────────────────────────────────
help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# ─── Generator ────────────────────────────────────
install: ## Install generator dependencies
	cd $(GENERATOR_DIR) && pnpm install

generate: ## Generate a project (TYPE=, NAME=, TARGET=, EXTRA_KITS=)
	cd $(GENERATOR_DIR) && pnpm scaffold --type $(TYPE) --name $(NAME) --targetPath ../$(TARGET) $(if $(EXTRA_KITS),$(foreach kit,$(EXTRA_KITS),--extraKit $(kit)),)

generate-b2c: ## Generate a B2C platform app
	$(MAKE) generate TYPE=b2c-platform-app NAME=$(NAME) TARGET=$(TARGET)

generate-b2b: ## Generate a B2B platform app
	$(MAKE) generate TYPE=b2b-platform-app NAME=$(NAME) TARGET=$(TARGET)

generate-marketing: ## Generate a marketing app (TYPE=b2c-marketing-app|b2b-marketing-app)
	$(MAKE) generate TYPE=$(TYPE) NAME=$(NAME) TARGET=$(TARGET)

generate-api: ## Generate an API service (TYPE=b2c-api-service|b2b-api-service)
	$(MAKE) generate TYPE=$(TYPE) NAME=$(NAME) TARGET=$(TARGET)

# ─── Quality ──────────────────────────────────────
typecheck: ## Typecheck the generator
	cd $(GENERATOR_DIR) && pnpm typecheck

# ─── Verification ─────────────────────────────────
verify: ## Verify all kits have manifest.yaml and files/ directory
	@echo "Verifying kits..."
	@for kit in kits/*/; do \
		name=$$(basename "$$kit"); \
		if [ "$$name" = "catalog" ] || [ "$$name" = "manifests" ]; then continue; fi; \
		if [ ! -f "$$kit/manifest.yaml" ]; then echo "  ✗ $$name: missing manifest.yaml"; fi; \
		if [ ! -d "$$kit/files" ]; then echo "  ✗ $$name: missing files/"; fi; \
	done
	@echo "Done."

list-kits: ## List all available kits
	@echo "Available kits:"
	@for kit in kits/*/; do \
		name=$$(basename "$$kit"); \
		if [ "$$name" = "catalog" ] || [ "$$name" = "manifests" ]; then continue; fi; \
		echo "  - $$name"; \
	done

list-blueprints: ## List all available blueprints
	@echo "Available blueprints:"
	@for bp in blueprints/*.yaml; do \
		name=$$(basename "$$bp" .yaml); \
		echo "  - $$name"; \
	done

# ─── Cleanup ──────────────────────────────────────
clean: ## Remove generated output in tmp/
	rm -rf tmp/

clean-all: clean ## Remove tmp/ and generator node_modules
	rm -rf $(GENERATOR_DIR)/node_modules
