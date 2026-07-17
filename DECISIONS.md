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

### 6. Slide 4: 3-Column Layout for Projects Overview
- **Status**: Decided
- **Context**: Slide 4 requirement.
- **Decision**: Show three projects (GeoWatch Indonesia, Permata Valas Utama, waspadaGempa) in a 3-column layout, with top-aligned screenshot placeholders and descriptive blocks.
- **Rationale**: 3-column layout provides a clean layout that showcases key details and allows viewers to easily scan the projects within the 16:9 widescreen format.

### 7. Slide 5: Split Layout for Case Study 1 (GeoWatch Indonesia)
- **Status**: Decided
- **Context**: Slide 5 requirement.
- **Decision**: Showcase GeoWatch Indonesia using a "Visual Left, Text Right" split layout where the left column displays a 4.8 x 4.9 inch screenshot or placeholder, and the right column stacks Problem, Process, and Solution & Result.
- **Rationale**: This division separates visual proof from technical explanations, allowing stakeholders to quickly connect the UI with the engineering decisions.

### 8. Slide 6: Split Layout for Case Study 2 (Permata Valas Utama)
- **Status**: Decided
- **Context**: Slide 6 requirement.
- **Decision**: Showcase Permata Valas Utama using a "Visual Left, Text Right" split layout where the left column displays a 4.8 x 4.9 inch screenshot or placeholder, and the right column stacks Problem, Process, and Solution & Result.
- **Rationale**: Maintaining the same split layout as Slide 5 ensures visual symmetry and standardizes how case studies are consumed throughout the presentation.

### 9. Slide 7: Split Layout for Case Study 3 (waspadaGempa)
- **Status**: Decided
- **Context**: Slide 7 requirement.
- **Decision**: Showcase waspadaGempa using a "Visual Left, Text Right" split layout where the left column displays a 4.8 x 4.9 inch screenshot or placeholder, and the right column stacks Problem, Process, and Solution & Result.
- **Rationale**: Continuing the split layout stabilizes the visual flow across all three project case studies, making the slide transitions natural and cohesive.

### 10. Slide 8: 3-Stage Process Timeline Layout for Design Process
- **Status**: Decided
- **Context**: Slide 8 requirement.
- **Decision**: Render Slide 8 as a 3-Stage horizontal timeline (RESEARCH & STRUCTURE, VISUAL SYSTEM, CODE & ITERATION) using three rounded rectangle cards with large Accent-colored numbers (01, 02, 03).
- **Rationale**: The horizontal timeline logically and chronologically demonstrates the workflow of bridging developer logic with design thinking in a highly scannable structure.

### 11. Slide 9: Centered Billboard Layout for Contact & CTA
- **Status**: Decided
- **Context**: Slide 9 requirement.
- **Decision**: Render Slide 9 with a centered billboard header ("LET'S BUILD SOMETHING TOGETHER") followed by 4 horizontal cards (Email, LinkedIn, GitHub, Website) positioned at `y: 4.0` using a symmetric offset (`0.85`).
- **Rationale**: A clean billboard layout gives a welcoming, final punch to the presentation without clutter, leaving a strong impression of professional visual identity.
