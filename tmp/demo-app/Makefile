SHELL := /bin/bash

.PHONY: install dev build test typecheck lint check verify tree

install:
	pnpm install

dev:
	pnpm dev

build:
	pnpm run build

test:
	pnpm run test

typecheck:
	pnpm run typecheck

lint:
	pnpm run lint

check:
	pnpm run check

verify:
	pnpm run verify

tree:
	find . -maxdepth 3 | sort
