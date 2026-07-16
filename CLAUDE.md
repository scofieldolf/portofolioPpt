# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Build & Generate
- Generate PPTX deck: `npm run build`
- Start development / preview generator: `npm run dev`

### Quality Assurance
- Run all tests: `npm run test`
- Run a single test: `npm test -- tests/path/to/test.test.ts`
- Lint code: `npm run lint`
- Typecheck TypeScript: `npm run typecheck`

## Architecture & Structure

### Project Layout
- `assets/`: Directory containing static media resources.
  - `photos/`: Profile photos or avatars.
  - `screenshots/`: Project screenshots used for case studies. Must use device frames where possible.
  - `logos/`: Organization/client/technology logos.
- `output/`: Generated slides output (default target is `output/portfolio.pptx`).
- `src/`: Core generator engine codebase.
  - `src/templates/`: HTML/CSS templates optimized for PPTX layout generation.
  - `src/tokens/`: Centralized design system definitions (colors, typography, margins).

### Technology Stack
- **Generator Framework**: Node.js utilizing `html2pptx` workflow for pixel-perfect HTML/CSS to PowerPoint conversion.
- **Design Tokens**: Standardized 16:9 widescreen layout with clean typography and minimalist layout rules.
