import pptxgen from "pptxgenjs";

// Design Tokens
const TOKENS = {
  COLORS: {
    BG: "0B0F19",       // Deep Slate Black
    PRIMARY: "FFFFFF",  // Pure White
    SECONDARY: "94A3B8",// Slate 400
    ACCENT: "38BDF8"    // Sky Blue
  },
  FONTS: {
    HEADING: "Arial",
    BODY: "Calibri"
  }
};

function generatePortfolio(): void {
  const PptxGen = ((pptxgen as any).default || pptxgen) as typeof pptxgen.default;
  const pptx = new PptxGen();
  pptx.layout = "LAYOUT_WIDE"; // 16:9 widescreen

  // Set meta properties
  pptx.author = "I Made Ananda Ryan Viryavan";
  pptx.title = "Portfolio Deck";

  // Create first slide
  const slide = pptx.addSlide();

  // Apply Background Color (using a full-slide rectangle shape)
  slide.addShape((pptx as any).shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Save presentation
  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .then(() => {
      console.log("Portfolio saved successfully to output/portfolio.pptx");
    })
    .catch((err: unknown) => {
      console.error("Error writing file:", err);
    });
}

generatePortfolio();
