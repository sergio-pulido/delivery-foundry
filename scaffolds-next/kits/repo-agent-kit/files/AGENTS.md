# AGENTS.md

## Scope

This file governs this repository.

It defines:
- product or project execution rules
- verification requirements
- delivery contract
- agent behavior expectations

## Mandatory
- read local specs and ADRs before non-trivial implementation
- keep changes scoped
- verify in the real repository
- report exact commands run
- choose final status: Done / Partial / Blocked

## Completion contract

No task is complete unless the affected scope:
- installs
- typechecks
- tests
- builds
- passes smoke checks where relevant

Creating files is not completion.
A walkthrough is not completion.
