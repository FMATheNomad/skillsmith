# Contributing to skillsmith

Contributions are welcome! Here's how to help:

## Add Support for a New Agent Framework

1. Fork the repo
2. Create a new format file in `src/formats/` following the existing patterns:
   - Implement the `SkillFormat` interface (see `src/formats/base.ts`)
   - Implement `parse()` — convert framework format → canonical `SkillDefinition`
   - Implement `generate()` — convert `SkillDefinition` → framework format
3. Register it in `src/formats/base.ts` `SUPPORTED_FRAMEWORKS`
4. Add export logic in `src/commands/export.ts`
5. Add tests in `tests/formats/`
6. Submit a PR

## Improve the Testing Engine

- Enhance prompt simulation in `src/engine/sandbox.ts`
- Add more validation rules in `src/engine/validator.ts`
- Improve test output formatting

## Fix Bugs or Add Features

1. Open an issue describing the bug or feature
2. Fork the repo and create a branch
3. Write tests first (TDD)
4. Implement the fix/feature
5. Run `npm test` — all tests must pass
6. Submit a PR

## Submit a Skill to the Registry

1. Create your skill with `skillsmith init`
2. Publish to GitHub
3. Submit a PR to `github.com/skillsmith-skills/index` adding your skill's metadata

## PR Checklist

- [ ] Tests pass (`npm test`)
- [ ] Code compiles (`npm run build`)
- [ ] No unused imports or variables
- [ ] Follows existing code style
- [ ] Includes tests for new functionality
- [ ] README updated if needed (features, CLI options)

## Development Setup

```bash
git clone https://github.com/FMATheNomad/skillsmith
cd skillsmith
npm install
npm run build
npm test
```

## Code Style

- TypeScript with strict mode
- ESM modules (import/export)
- No semicolons where possible
- Single quotes for strings
- 2-space indentation
- Descriptive variable names
- No comments in production code

## Questions?

Open a [Discussion](https://github.com/FMATheNomad/skillsmith/discussions) or reach out on [X / Twitter](https://x.com/fmathenomad).
