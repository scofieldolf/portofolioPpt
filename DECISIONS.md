# DECISIONS.md

## Architectural and Design Decisions

### 1. Slide Ratio: 16:9 Widescreen
- **Status**: Decided
- **Context**: PRD C-40.
- **Decision**: All templates and generators will render slides strictly in 16:9 aspect ratio.
- **Rationale**: Modern projectors, screens, and PDF displays natively support 16:9.

### 2. Rendering Engine: Node.js + html2pptx
- **Status**: Decided
- **Context**: PRD C-71.
- **Decision**: Use an HTML/CSS layout compilation pipeline, which then converts into `.pptx` slides via `html2pptx`.
- **Rationale**: Direct manipulation of PPTX XML is complex. Defining visual elements (grid, alignment, colors, typography) in HTML/CSS provides pixel-perfect layout control.

### 3. Design Constraints: Minimalist Modern Style
- **Status**: Decided
- **Context**: PRD C-57.
- **Decision**: 
  - Max 2 font families (1 Display/Heading, 1 Body).
  - Dark/Tech vibe (1 dominant neutral color, 1 personal branding accent color).
  - Generous whitespace (grid-based margins).
  - No animations (focus on clean, export-friendly PDF layout).

### 4. Folder Separation for Assets and Output
- **Status**: Decided
- **Context**: PRD C-75.
- **Decision**: Separate raw assets, templates, and final outputs:
  - Raw images are placed in `assets/`.
  - PowerPoint compilation goes into `output/portfolio.pptx`.
- **Rationale**: Ensures the repository remains organized and build outputs are easily cleanable.

### 5. Slide 3: 2x2 Grid Layout for Skills & Tools
- **Status**: Decided
- **Context**: Task 1 Brief.
- **Decision**: Render Skills & Tools using a 2x2 grid layout consisting of 4 distinct rounded rectangle cards with a dark slate background, border, and custom vertical text spacing.
- **Rationale**: Grouping skills into 4 logical blocks (Development, AI/Data Science, Cloud/DevOps, Design/Productivity) improves readability and makes efficient use of the 16:9 widescreen layout.
