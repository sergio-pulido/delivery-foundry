SHELL := /bin/bash

.PHONY: install dev build test typecheck lint check verify tree

install:
	{{packageManager}} install

dev:
	{{packageManager}} dev

build:
	{{packageManager}} run build

test:
	{{packageManager}} run test

typecheck:
	{{packageManager}} run typecheck

lint:
	{{packageManager}} run lint

check:
	{{packageManager}} run check

verify:
	{{packageManager}} run verify

tree:
	find . -maxdepth 3 | sort
