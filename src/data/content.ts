// Code examples
export const heroExampleRaw = `---
name: enact/firecrawl
version: 1.1.0
description: Scrape, crawl, and extract data from websites

# Containerized execution
from: python:3.12-slim
build: pip install requests
command: python firecrawl.py \${action} \${url}

# Environment & secrets
env:
  FIRECRAWL_API_KEY:
    secret: true

# MCP-compatible schema
inputSchema:
  type: object
  properties:
    action:
      type: string
      enum: [scrape, crawl, extract]
    url:
      type: string
---

# Firecrawl

Web scraping that just works. No curl escaping,
no dependency issues, no environment mismatch.`;

export const pdfExampleRaw = `---
name: "enact/pdf-extract"
version: "2.1.0"
description: "Extract text and metadata from PDF files"
from: "python:3.12-slim"
build: "pip install pymupdf"
command: "python extract.py \${file_path}"
timeout: "2m"

inputSchema:
  type: object
  properties:
    file_path:
      type: string
      description: "Path to the PDF file"
  required: ["file_path"]

outputSchema:
  type: object
  properties:
    text:
      type: string
    page_count:
      type: integer
---

# PDF Extractor

Extracts text content and metadata from PDF files using PyMuPDF.`;

export const screenshotExampleRaw = `---
name: "enact/screenshot"
version: "1.3.0"
description: "Capture screenshots of web pages"
from: "mcr.microsoft.com/playwright:latest"
command: "npx playwright screenshot \${url} screenshot.png"

env:
  VIEWPORT_WIDTH:
    description: "Browser viewport width"
    default: "1280"

inputSchema:
  type: object
  properties:
    url:
      type: string
      format: uri
      description: "URL to capture"
---

# Web Screenshot Tool

Captures full-page screenshots using Playwright.`;

export const terminalExampleRaw = `# Run any ENACT.md tool in a container
$ docker run -v ./ENACT.md:/tool/ENACT.md enact-runner

◐  Parsing ENACT.md...
◇  ✓ Found: enact/firecrawl@1.1.0
◐  Building python:3.12-slim container...
◐  Running: python firecrawl.py scrape https://example.com
◇  ✓ Execution complete

{"title": "Example Domain", "content": "This domain is for use in..."}`;

// Page data
export const features = [
  { icon: "📦", title: "Containerized Execution", desc: "Tools bundle their runtime environment. No more installing Python 3.11 vs 3.12, no conflicting dependencies, no missing libraries." },
  { icon: "🔐", title: "Environment & Secrets", desc: "Define environment variables and mark secrets in your tool definition. Clients handle secure storage and injection at runtime." },
  { icon: "🏷️", title: "Semantic Versioning", desc: "Every tool has a version. Pin dependencies, track changes, and ensure reproducible results across teams and environments." },
  { icon: "📝", title: "Self-Documenting", desc: "The same file that defines execution also contains documentation. Markdown after the frontmatter describes usage, examples, and edge cases." },
  { icon: "🤖", title: "MCP Compatible", desc: "Native support for Model Context Protocol. AI agents can discover, understand, and invoke tools with typed inputs and outputs." },
  { icon: "📋", title: "SKILL.md Compatible", desc: "Every ENACT.md is a valid SKILL.md. Use the same format for documentation-only tools and executable tools." },
];

export const comparisonRows = [
  { feature: "Tool name & description", skill: true, enact: true },
  { feature: "Input/output schemas", skill: true, enact: true },
  { feature: "Instructions & documentation", skill: true, enact: true },
  { feature: "License & metadata", skill: true, enact: true },
  { feature: "Container image (from)", skill: false, enact: true, highlight: true },
  { feature: "Build steps (build)", skill: false, enact: true, highlight: true },
  { feature: "Execution command (command)", skill: false, enact: true, highlight: true },
  { feature: "Semantic versioning", skill: false, enact: true, highlight: true },
  { feature: "Environment variables & secrets", skill: false, enact: true, highlight: true },
  { feature: "Timeout configuration", skill: false, enact: true, highlight: true },
];

export const tools = [
  { name: "Claude Code", desc: "by Anthropic" },
  { name: "Cursor", desc: "AI-powered editor" },
  { name: "Codex", desc: "by OpenAI" },
  { name: "Gemini CLI", desc: "by Google" },
  { name: "Aider", desc: "AI pair programming" },
  { name: "Windsurf", desc: "by Codeium" },
  { name: "Devin", desc: "by Cognition" },
  { name: "MCP Servers", desc: "Any MCP-compatible tool" },
];

export const registries = [
  { name: "enact.tools", url: "https://enact.tools", desc: "The official ENACT.md registry. Search, discover, and publish tools with semantic versioning and trust verification." },
];

export const steps = [
  { num: 1, title: "Create an ENACT.md file", desc: "Add an ENACT.md file to your tool directory. Define your container image (from), build steps, and execution command in YAML frontmatter." },
  { num: 2, title: "Define your schema", desc: "Specify inputSchema and outputSchema using JSON Schema. AI agents use this to understand your tool's inputs and outputs." },
  { num: 3, title: "Add documentation", desc: "Write markdown after the frontmatter. Describe usage, examples, and edge cases. The same file documents and executes your tool." },
  { num: 4, title: "Test locally", desc: "Run your tool in a container locally. It runs exactly as it will for everyone else—no surprises in production." },
  { num: 5, title: "Share your tool", desc: "Publish to a registry or share the file directly. Others can run your tool with the same reproducible results." },
  { num: 6, title: "Iterate with versions", desc: "Update your tool by bumping the version. Semantic versioning lets users pin to stable versions they trust." },
];

export const faqs = [
  { q: "How does ENACT.md relate to SKILL.md?", a: "ENACT.md is a strict superset of SKILL.md. Every SKILL.md field works in ENACT.md. The difference is ENACT.md adds execution fields (from, build, command) so tools can actually run in containers." },
  { q: "Can I use my existing SKILL.md files?", a: "Yes! Any valid SKILL.md works as-is since ENACT.md is a strict superset. You can optionally add execution fields if you want to make them runnable in containers." },
  { q: "Why containerized execution?", a: "Containers solve the 'works on my machine' problem. Your tool runs the same way everywhere—same Python version, same dependencies, same behavior. No more debugging environment mismatches." },
  { q: "How do I handle secrets and API keys?", a: "Define secrets in the env field with secret: true. The ENACT.md format specifies which values are secrets—client implementations handle secure storage and injection." },
  { q: "What container images can I use?", a: "Any Docker-compatible image works—Docker Hub, GitHub Container Registry, or other OCI registries. Use python:3.12-slim, node:20-alpine, or bring your own." },
  { q: "What are the required fields?", a: "For executable tools: name, from, and command are required. For schema validation, inputSchema is recommended. Everything else is optional." },
  { q: "Can tools have timeouts?", a: "Yes! Use the timeout field to specify maximum execution time (e.g., '30s', '5m'). This helps prevent runaway processes and manage resource usage." },
  { q: "Is ENACT.md an open standard?", a: "Yes! ENACT.md is open source under Apache-2.0. The specification is available on GitHub and we welcome contributions." },
];
