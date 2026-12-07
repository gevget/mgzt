import { createTheme, newskitLightTheme } from "newskit";

export const medGazetaTheme = createTheme({
  name: "medgazetaLight",
  baseTheme: newskitLightTheme,
  overrides: {
    colors: {
      green050: "#426A5A",
      green060: "#426A5A",
      green070: "#345648",
      green080: "#294638",
      inkBrand010: "#426A5A",
      inkBrand020: "#345648",
      interfaceBrand010: "#426A5A",
      interfaceBrand020: "#EDF3EF",
      interactivePrimary030: "#426A5A",
      interactivePrimary040: "#345648",
      interactivePrimary050: "#294638",
      interactiveLink010: "#426A5A",
      interactiveLink020: "#345648",
    },
    fonts: {
      fontFamily010: {
        fontFamily: '"Golos Text Variable", sans-serif',
        fontMetrics: { fontWeight010: { capHeight: 700, ascent: 992, descent: -310, lineGap: 0, unitsPerEm: 1000 } },
      },
      fontFamily020: {
        fontFamily: '"Golos Text Variable", sans-serif',
        fontMetrics: { fontWeight010: { capHeight: 700, ascent: 992, descent: -310, lineGap: 0, unitsPerEm: 1000 } },
      },
      fontFamily030: {
        // NewsKit uses family030 in several default heading and control presets.
        // Keep the system family on Golos for interface presets; editorial body roles use Literata explicitly.
        fontFamily: '"Golos Text Variable", sans-serif',
        fontMetrics: { fontWeight010: { capHeight: 700, ascent: 992, descent: -310, lineGap: 0, unitsPerEm: 1000 } },
      },
    },
    typographyPresets: {
      mgFeaturedTitle: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "32px", lineHeight: 1.1875, fontWeight: 700 },
      mgPageTitle: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "32px", lineHeight: 1.1875, fontWeight: 700 },
      mgSectionTitle: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "24px", lineHeight: 1.25, fontWeight: 700 },
      mgCardTitle: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "18px", lineHeight: 1.3333, fontWeight: 600 },
      mgHeadlineCompact: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "16px", lineHeight: 1.375, fontWeight: 600 },
      mgBody: { fontFamily: '"Literata Variable", Georgia, serif', fontSize: "16px", lineHeight: 1.5, fontWeight: 400 },
      mgEditorialBody: { fontFamily: '"Literata Variable", Georgia, serif', fontSize: "16px", lineHeight: 1.5, fontWeight: 400 },
      mgNavigation: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "14px", lineHeight: 1.4286, fontWeight: 500 },
      mgMetadata: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "12px", lineHeight: 1.3333, fontWeight: 400 },
      mgCaption: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "12px", lineHeight: 1.3333, fontWeight: 400 },
      mgArticleTitle: { fontFamily: '"Golos Text Variable", sans-serif', fontSize: "36px", lineHeight: 1.1944, fontWeight: 700 },
      mgArticleLead: { fontFamily: '"Literata Variable", Georgia, serif', fontSize: "16px", lineHeight: 1.5, fontWeight: 400 },
      mgArticleBody: { fontFamily: '"Literata Variable", Georgia, serif', fontSize: "16px", lineHeight: 1.5, fontWeight: 400 },
      mgQuote: { fontFamily: '"Literata Variable", Georgia, serif', fontSize: "16px", lineHeight: 1.5, fontWeight: 400 },
    },
    componentDefaults: {
      button: {
        medium: { typographyPreset: "mgNavigation" },
        small: { typographyPreset: "mgNavigation" },
      },
    },
  },
});
