# WORKSPACE_AGENT_ROUTING.md

## Purpose

Tell agents how to behave when the IDE is opened at the workspace root.

## Rule

Do not behave as if the whole workspace were one repository.

## Process
1. identify the target repo
2. read the target repo local context
3. use standards from `engineering-os-v1` when needed
4. use runtime agent assets from `agent-harness-kit` when needed
5. keep implementation and verification scoped to the target repo unless cross-repo work is explicitly required
