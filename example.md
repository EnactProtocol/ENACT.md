---
# =============================================================================
# SHARED FIELDS (MCP + Skills + Enact)
# =============================================================================
name: enact/examples/kitchen-sink               # MCP + Skills + Enact: Unique identifier
description: A comprehensive kitchen sink example demonstrating every field in the Enact, Agent Skills, and MCP tool schemas. Use this as a reference when building new skills or to test skill parsing implementations.  # MCP + Skills + Enact

# =============================================================================
# MCP TOOL DEFINITION FIELDS
# =============================================================================
title: "Kitchen Sink Tool"                # MCP: Human-readable display name
icons:                                    # MCP: Array of icons for UI display
  - type: image/svg+xml
    uri: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='10'/></svg>"
  - type: image/png
    uri: "https://example.com/icons/kitchen-sink.png"
inputSchema:                              # MCP + Enact: JSON Schema for parameters
  type: object
  properties:
    input:
      type: string
      description: "Some input text"
  required: ["input"]
  additionalProperties: false
outputSchema:                             # MCP + Enact: JSON Schema for output
  type: object
  properties:
    result:
      type: string
      description: "The processed result"
  additionalProperties: false
annotations:                              # MCP: Optional properties describing tool behavior
  audience: ["user"]
  priority: 0.9

# =============================================================================
# AGENT SKILLS FIELDS
# =============================================================================
license: MIT                              # Skills: License name or reference
compatibility: Requires Python 3.11+, docker, and network access for API calls.  # Skills: Environment requirements
metadata:                                 # Skills: Arbitrary key-value metadata
  author: enact-examples
  category: internal
  priority: high
allowed-tools: Bash(python:*) Bash(docker:*) Read Write  # Skills: Pre-approved tools (experimental)

# =============================================================================
# ENACT-SPECIFIC FIELDS
# =============================================================================
enact: "2.0.0"                            # Enact: Schema version
version: "1.2.3"                          # Enact: Tool version (semver)
from: "python:3.11-slim"                  # Enact: Base container image
build: pip install -r requirements.txt     # Enact: Build step to install dependencies
command: "echo 'Processing ${input}'"     # Enact: Execution command
timeout: "5m"                             # Enact: Execution timeout
tags:                                     # Enact: Categorization tags
  - example
  - comprehensive
  - test
  - demo
env:                                      # Enact: Environment variables
  API_KEY:
    description: "A secret API key"
    secret: true
  DEBUG_MODE:
    description: "Enable debug logging"
    default: "false"
    secret: false

x-custom-metadata:                        # Enact: Extension fields (x- prefix)
  category: "internal"
  priority: "high"
---

# Kitchen Sink Example

This file demonstrates **every possible field** across three specifications:
- **MCP** (Model Context Protocol) tool definitions
- **Agent Skills** format
- **Enact** protocol

## Field Reference

### Shared Fields (All Specs)
| Field | Description |
|-------|-------------|
| `name` | Unique identifier for the tool |
| `description` | Human-readable description of functionality |

### MCP Tool Definition Fields
| Field | Description |
|-------|-------------|
| `title` | Human-readable display name |
| `icons` | Array of icons for UI display |
| `inputSchema` | JSON Schema defining expected parameters |
| `outputSchema` | JSON Schema defining expected output |
| `annotations` | Properties describing tool behavior |

### Agent Skills Fields
| Field | Description |
|-------|-------------|
| `license` | License name or reference to license file |
| `compatibility` | Environment requirements (products, packages, network) |
| `metadata` | Arbitrary key-value mapping for additional data |
| `allowed-tools` | Pre-approved tools the skill may use (experimental) |

### Enact-Specific Fields
| Field | Description |
|-------|-------------|
| `enact` | Schema version |
| `version` | Tool version (semver) |
| `from` | Base container image |
| `command` | Execution command |
| `timeout` | Execution timeout |
| `tags` | Categorization tags |
| `env` | Environment variables (with secret support) |
| `resources` | Resource requirements (memory, disk, GPU) |
| `authors` | Tool authors with contact info |
| `examples` | Usage examples with input/output |
| `x-*` | Extension fields for custom metadata |

## When to Use This Skill

Activate this skill when:
- Testing skill parsing implementations
- Learning the Enact/Agent Skills/MCP format
- Validating skill tooling

## Instructions

### Step 1: Validate Input

Ensure the user has provided the required input text to process.

```python
# Example validation
def validate_input(text: str) -> bool:
    if not text or len(text) == 0:
        raise ValueError("Input text is required")
    return True
```

### Step 2: Process the Data

Run the processing command with the validated input:

```bash
echo "Processing ${input}"
```

### Step 3: Return Results

Format the output as a structured result:

```json
{
  "result": "Processing Hello World",
  "status": "success"
}
```

## Edge Cases

- Empty input: Returns an error message
- Very long input (>10KB): Truncates to first 10KB with warning
- Binary data: Rejected with appropriate error

## See Also

- [Reference documentation](references/REFERENCE.md) for detailed API specs
- [Processing scripts](scripts/) for executable utilities
