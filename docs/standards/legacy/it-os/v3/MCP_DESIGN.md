# MCP DESIGN v3

## Role of MCP
MCP is the standard interface for agent-to-tool and agent-to-context integration.

## Use MCP for
- repo/context access
- structured tool invocation
- external capability exposure to agents
- bounded interaction with internal systems

## Required controls
- authentication and authorization
- capability scoping
- audit trail for tool use
- rate limits where needed
- trusted vs untrusted MCP servers
- versioned tool contracts

## Do not use MCP for
- replacing normal internal service architecture
- hiding undocumented side effects
- bypassing standard auth/policy models
