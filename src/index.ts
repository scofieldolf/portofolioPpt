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

interface PptxGenJSInstance extends pptxgen {
  shapes: {
    RECTANGLE: "rect";
  };
}

function generatePortfolio(): void {
  const pptx = new pptxgen() as PptxGenJSInstance;
  pptx.layout = "LAYOUT_WIDE"; // 16:9 widescreen (13.33 x 7.5 inches)

  pptx.author = "I Made Ananda Ryan Viryavan";
  pptx.title = "Portfolio Deck";

  const slide = pptx.addSlide();

  // Background
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // 1. Nama Utama (Center-Aligned)
  // W: 10 inches, X: (13.33 - 10)/2 = 1.66 inches
  slide.addText("I MADE ANANDA RYAN VIRYAVAN", {
    x: 1.66,
    y: 2.2,
    w: 10.0,
    h: 0.8,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 44,
    color: TOKENS.COLORS.PRIMARY,
    bold: true
  });

  // 2. Garis Aksen Pembatas (Divider)
  // W: 1.25 inches (120px), H: 0.03 inches (~3px), X: (13.33 - 1.25)/2 = 6.04 inches
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 6.04,
    y: 3.1,
    w: 1.25,
    h: 0.03,
    fill: { color: TOKENS.COLORS.ACCENT },
    line: { color: TOKENS.COLORS.ACCENT }
  });

  // 3. Tagline & Pendidikan
  // W: 11 inches, X: (13.33 - 11)/2 = 1.16 inches
  slide.addText("Computer Science Student @ BINUS University • Building & Designing Digital Products", {
    x: 1.16,
    y: 3.4,
    w: 11.0,
    h: 0.6,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 16,
    color: TOKENS.COLORS.SECONDARY
  });

  // 4. Kontak Footer
  // W: 12 inches, X: (13.33 - 12)/2 = 0.66 inches
  slide.addText("nayr040404@gmail.com   •   linkedin.com/in/imadeanandaryan   •   github.com/scofieldolf   •   web-porto-ryan.vercel.app", {
    x: 0.66,
    y: 6.2,
    w: 12.0,
    h: 0.4,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 11,
    color: TOKENS.COLORS.SECONDARY
  });

  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .then(() => {
      console.log("Portfolio saved successfully to output/portfolio.pptx");
    })
    .catch((err: unknown) => {
      console.error("Error writing file:", err);
    });
}

generatePortfolio();
