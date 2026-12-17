import {alpha, createTheme, responsiveFontSizes} from "@mui/material/styles";

// Black & gold palette taken from the INABIS VLA logo.
const gold = {
    light: "#F3D98B",
    main: "#D4A84B",
    dark: "#A67C1E",
};

const palettes = {
    light: {
        mode: "light",
        primary: {main: gold.dark, light: gold.main, dark: "#7E5C10", contrastText: "#FFFFFF"},
        secondary: {main: "#B5656B", contrastText: "#FFFFFF"},
        background: {default: "#FAF7F2", paper: "#FFFFFF"},
        text: {primary: "#17140F", secondary: "#5F574A"},
        divider: "rgba(23, 20, 15, 0.1)",
    },
    dark: {
        mode: "dark",
        primary: {main: gold.main, light: gold.light, dark: gold.dark, contrastText: "#0C0B09"},
        secondary: {main: "#E0A3A7", contrastText: "#0C0B09"},
        background: {default: "#0C0B09", paper: "#16140F"},
        text: {primary: "#F5F1E8", secondary: "#B3AA98"},
        divider: "rgba(245, 241, 232, 0.1)",
    },
};

export const getTheme = (mode) => {
    const palette = palettes[mode];
    const theme = createTheme({
        palette,
        // Numeric sx borderRadius values are multiplied by this (e.g. borderRadius: 3 -> 12px).
        shape: {borderRadius: 4},
        typography: {
            fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
            h1: {fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, letterSpacing: "-0.02em"},
            h2: {fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, letterSpacing: "-0.02em"},
            h3: {fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, letterSpacing: "-0.01em"},
            h4: {fontWeight: 700, letterSpacing: "-0.01em"},
            h5: {fontWeight: 700},
            h6: {fontWeight: 700},
            button: {textTransform: "none", fontWeight: 600},
            overline: {fontWeight: 700, letterSpacing: "0.18em"},
        },
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    body: {transition: "background-color 300ms ease, color 300ms ease"},
                    "::selection": {background: alpha(gold.main, 0.35)},
                },
            },
            MuiButton: {
                defaultProps: {disableElevation: true},
                styleOverrides: {
                    root: {borderRadius: 999, paddingInline: 22, paddingBlock: 10},
                    containedPrimary: {
                        backgroundImage: `linear-gradient(135deg, ${gold.light} -20%, ${gold.main} 40%, ${gold.dark} 110%)`,
                        color: "#17140F",
                    },
                },
            },
            MuiChip: {styleOverrides: {root: {fontWeight: 600}}},
            MuiPaper: {styleOverrides: {root: {backgroundImage: "none"}}},
            MuiMenu: {styleOverrides: {paper: {borderRadius: 12}}},
            MuiOutlinedInput: {styleOverrides: {root: {borderRadius: 999}}},
        },
    });
    return responsiveFontSizes(theme);
};

// Reusable gold gradient text style.
export const goldText = {
    backgroundImage: `linear-gradient(120deg, ${gold.light}, ${gold.main} 45%, ${gold.dark})`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
};
