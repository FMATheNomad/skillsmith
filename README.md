<div align="center">

# ⚒️ skillsmith

### *Stop writing AI agent skills by hand. Write once, export to Claude Code, Cursor & OpenCode — like npm for agent capabilities.*

[![GitHub Release](https://img.shields.io/github/v/release/FMATheNomad/skillsmith?style=for-the-badge&logo=github&color=blue)](https://github.com/FMATheNomad/skillsmith/releases)
[![GitHub Stars](https://img.shields.io/github/stars/FMATheNomad/skillsmith?style=for-the-badge&logo=github&color=yellow)](https://github.com/FMATheNomad/skillsmith/stargazers)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-%E2%9D%A4%EF%B8%8F-30363D?style=for-the-badge&logo=githubsponsors)](https://github.com/sponsors/FMATheNomad)
[![GitHub License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![npm version](https://img.shields.io/npm/v/skillsmith?style=for-the-badge&logo=npm&color=red)](https://www.npmjs.com/package/skillsmith)
[![OpenCode](https://img.shields.io/badge/OpenCode-%20-6C47FF?style=for-the-badge&logo=opencode)](https://opencode.ai)
[![CI](https://img.shields.io/github/actions/workflow/status/FMATheNomad/skillsmith/ci.yml?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/FMATheNomad/skillsmith/actions)

---

# ⭐️ Support This Project ⭐️

**This is a free, open-source CLI tool built by a solo founder. If it saves you from writing one more skill format by hand, please:**

[![Star](https://img.shields.io/badge/⭐️_Star_this_repo-Support_the_project-yellow?style=for-the-badge)](https://github.com/FMATheNomad/skillsmith/stargazers)
[![Sponsor](https://img.shields.io/badge/%E2%9D%A4%EF%B8%8F_Sponsor_on_GitHub-Support_the_creator-30363D?style=for-the-badge&logo=githubsponsors)](https://github.com/sponsors/FMATheNomad)

**Every star & sponsor helps a solo founder keep building free tools for the community.** 🙏

---

> **Tired of manually writing AI agent skills in 3 different formats?** Write one canonical skill file → export to Claude Code, Cursor, and OpenCode automatically. Test with simulated prompts. Publish to the community registry. All from your terminal.

skillsmith is a **zero-config CLI** that scaffolds, validates, tests, and exports AI agent skills across every major framework.

</div>

---

## 🆚 Why Not Just Write Raw SKILL.md Files?

| Feature | Raw SKILL.md (Manual) | **skillsmith** |
|---------|----------------------|----------------|
| 📝 **Write once** | Rewrite for each framework | **One canonical format → export to all** |
| 🧪 **Testing** | Manual trial & error | **Built-in sandbox with prompt simulation** |
| ✅ **Validation** | None — typo = broken skill | **Auto-validate structure + frontmatter + files** |
| 🔄 **Framework exports** | Manual copy-paste | **`skillsmith export --all`** |
| 📦 **Versioning** | git only | **`skillsmith.json` with semver** |
| 🔍 **Discoverability** | Word of mouth | **GitHub-based registry** |
| 🔓 **Cost** | Your time | **Free, MIT licensed** |

## 🆚 vs Other Skill Management Tools

| Feature | skillsmith | Manual Scripts | Copied Templates |
|---------|-----------|----------------|------------------|
| **Multi-framework** | ✅ Claude, Cursor, OpenCode | ❌ One at a time | ❌ One at a time |
| **CLI-first** | ✅ `npm i -g skillsmith` | ❌ No CLI | ❌ No CLI |
| **Skill testing** | ✅ Prompt simulation | ❌ | ❌ |
| **Registry** | ✅ GitHub-based (free) | ❌ | ❌ |
| **Install** | ✅ One command | ❌ Bash scripts | ❌ git clone |
| **License** | ✅ MIT | ✅ MIT | ❌ Varies |

## ✨ Features

| Feature | Description |
|---------|-------------|
| **📝 Write Once, Export Anywhere** | One `SKILL.md` → Claude Code, Cursor, OpenCode automatically |
| **🧪 Built-in Skill Tester** | Validate syntax + simulate prompts without an LLM |
| **🔌 Framework-Native Outputs** | Claude `[Name]` format, Cursor `.mdc`, OpenCode frontmatter — all correct |
| **📦 Registry-Ready** | Publish to GitHub-based registry with `skillsmith publish` |
| **🎯 Zero Config** | Install via npm, no API keys, no accounts required |
| **🔓 Open Source** | MIT licensed. Free forever. Built by a solo founder. |

## 📦 Installation

```bash
npm install -g skillsmith
```

Or run instantly without installing:

```bash
npx skillsmith --help
```

### Prerequisites

- [Node.js 18+](https://nodejs.org/)
- Any AI agent (OpenCode, Claude Code, Cursor)

## 🚀 Quick Start

### 1. Create your first skill

```bash
skillsmith init my-skill
cd my-skill
```

This creates:

```
my-skill/
├── SKILL.md              # ← Your skill definition (canonical format)
├── skillsmith.json        # ← Metadata (name, version, frameworks)
├── prompts/
│   ├── example.md         # ← Example prompts to test
│   └── test-cases.md      # ← Test cases
└── README.md              # ← Skill documentation
```

### 2. Edit `SKILL.md`

```markdown
---
name: my-skill
version: 0.1.0
description: "Expert TypeScript review skill"
frameworks: [claude, cursor, opencode]
---

# Instruction
You are an expert TypeScript reviewer.

# Behaviors
- Check for proper type annotations
- Identify unused imports

# Constraints
- Do not suggest `any` types
- Keep feedback under 200 words
```

### 3. Test your skill

```bash
skillsmith test . --prompt "Review this TypeScript function"
```

```
skillsmith — Testing my-skill v0.1.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ SKILL.md format valid
✓ skillsmith.json valid
✓ Framework compatibility: claude ✅ cursor ✅ opencode ✅
✓ Prompt simulation: passed
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
All checks passed.
```

### 4. Export to every framework

```bash
# Export to all supported frameworks at once
skillsmith export . --all
```

| Framework | Generated File | Command |
|-----------|---------------|---------|
| **Claude Code** | `.claude/skills/my-skill.md` | `skillsmith export . --framework claude` |
| **Cursor** | `.cursor/rules/my-skill.mdc` | `skillsmith export . --framework cursor` |
| **OpenCode** | `.opencode/skills/my-skill.md` | `skillsmith export . --framework opencode` |

### 5. Publish to the community

```bash
skillsmith publish .
```

## 🔧 CLI Reference

### `skillsmith init <skill-name>`

Scaffold a new skill project.

| Option | Description |
|--------|-------------|
| `--template <framework>` | Use specific framework template (claude, cursor, opencode) |

### `skillsmith test <skill-path>`

Validate skill structure and run prompt simulations.

| Option | Description |
|--------|-------------|
| `--prompt <text>` | Test with a specific prompt |

### `skillsmith export <skill-path>`

Export skill to framework-specific formats.

| Option | Description |
|--------|-------------|
| `--framework <name>` | Target framework (claude, cursor, opencode) |
| `--all` | Export to all supported frameworks |

### `skillsmith publish <skill-path>`

Validate and prepare skill for publishing to the GitHub registry.

### `skillsmith list`

List installed local skills.

| Option | Description |
|--------|-------------|
| `--remote` | List available skills from the registry |

## 🏗 How It Works

```mermaid
graph LR
    A[SKILL.md] --> B{skillsmith}
    B --> C[validate]
    B --> D[test]
    B --> E[export]
    B --> F[publish]
    C --> G[Format check]
    C --> H[Metadata check]
    D --> I[Prompt simulation]
    E --> J[Claude .md]
    E --> K[Cursor .mdc]
    E --> L[OpenCode .md]
    F --> M[GitHub Registry]
```

## 🗺 Roadmap

- [ ] **Cursor rules deep support** — glob patterns, file-type-specific skills
- [ ] **Claude Code CLAUDE.md** — generate project-level CLAUDE.md from skills
- [ ] **Skill dependencies** — skills that depend on other skills
- [ ] **`skillsmith install`** — install from registry by name
- [ ] **Template marketplace** — community templates for skill patterns
- [ ] **VS Code extension** — visual skill editor
- [ ] **Human-friendly skill summary** — generate markdown docs from skills
- [ ] **CI/CD integration** — auto-validate skills in GitHub Actions

## 🗺 Supported Frameworks

| Framework | Export Format | Path | Status |
|-----------|--------------|------|--------|
| **Claude Code** | `[Name]` + markdown | `.claude/skills/` | ✅ |
| **Cursor** | YAML frontmatter + `.mdc` | `.cursor/rules/` | ✅ |
| **OpenCode** | YAML frontmatter + markdown | `.opencode/skills/` | ✅ |

## 📦 Canonical Skill Format

Every skill uses a single `SKILL.md` file with YAML frontmatter:

```markdown
---
name: my-skill
version: 0.1.0
description: "What this skill does"
author: "Your Name"
frameworks: [claude, cursor, opencode]
---

# Instruction
[Natural language instructions]

# Behaviors
- [Specific behavior 1]
- [Specific behavior 2]

# Constraints
- [Constraint 1]
- [Constraint 2]
```

Plus `skillsmith.json` for metadata:

```json
{
  "name": "my-skill",
  "version": "0.1.0",
  "description": "What this skill does",
  "frameworks": ["claude", "cursor", "opencode"]
}
```

## 🛠 Development

```bash
git clone https://github.com/FMATheNomad/skillsmith
cd skillsmith
npm install
npm run build
npm test
```

### Project Structure

```
src/
├── cli.ts                # Entry point (Commander)
├── commands/             # CLI command implementations
│   ├── init.ts           # skillsmith init
│   ├── test.ts           # skillsmith test
│   ├── export.ts         # skillsmith export
│   ├── publish.ts        # skillsmith publish
│   └── list.ts           # skillsmith list
├── formats/              # Framework format parsers/generators
│   ├── base.ts           # SkillDefinition interface
│   ├── claude.ts         # Claude Code ↔ canonical
│   ├── cursor.ts         # Cursor ↔ canonical
│   └── opencode.ts       # OpenCode ↔ canonical
├── engine/               # Core engine
│   ├── validator.ts      # Validate skill structure
│   ├── sandbox.ts        # Simulate skill execution
│   └── tester.ts         # Run full test suite
├── registry/             # Registry clients
│   └── github.ts         # GitHub-based registry
└── utils/                # Shared utilities
```

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to:

- Add support for a new agent framework
- Improve the testing engine
- Fix bugs or add features
- Submit skills to the registry

## 📚 References

- [OpenCode Skills Documentation](https://opencode.ai/docs/skills)
- [Claude Code Skills](https://docs.anthropic.com/en/docs/claude-code/skills)
- [Cursor Rules](https://docs.cursor.com/context/rules-for-ai)
- [skills.sh Directory](https://skills.sh)
- [FMA Software Labs](https://fmasoftwarelabs.up.railway.app)

---

<div align="center">

## ⭐️ Support the Project ⭐️

**Built by a solo founder who got tired of rewriting skills for every AI agent framework.**  
If skillsmith saves you time, please support it — every bit counts:

[![Star](https://img.shields.io/badge/⭐️_Star_this_Repo-1_click-yellow?style=for-the-badge)](https://github.com/FMATheNomad/skillsmith/stargazers)
[![Sponsor](https://img.shields.io/badge/%E2%9D%A4%EF%B8%8F_Sponsor_on_GitHub-Support_a_solo_founder-30363D?style=for-the-badge&logo=githubsponsors)](https://github.com/sponsors/FMATheNomad)
[![Share](https://img.shields.io/badge/🐦_Share_on_X-Tell_the_world-000000?style=for-the-badge&logo=x)](https://x.com/intent/tweet?text=⚒️%20Write%20AI%20agent%20skills%20once%2C%20export%20to%20%40ClaudeCode%2C%20%40cursor_ai%20%26%20%40opencode_ai%20%E2%80%94%20like%20npm%20for%20agent%20capabilities.%20Free%20%26%20open%20source.%20🔧&url=https://github.com/FMATheNomad/skillsmith)

---

*Write once. Export everywhere. Ship faster.*  
*Free for everyone. MIT licensed.*

[![FMA Software Labs](https://img.shields.io/badge/FMA%20Software%20Labs-000000?style=for-the-badge&logo=github)](https://fmasoftwarelabs.up.railway.app)
[![X / Twitter](https://img.shields.io/badge/Follow-%40fmathenomad-000000?style=for-the-badge&logo=x)](https://x.com/fmathenomad)
[![GitHub](https://img.shields.io/badge/GitHub-%40FMATheNomad-000000?style=for-the-badge&logo=github)](https://github.com/FMATheNomad)

</div>
