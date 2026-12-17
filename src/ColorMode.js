import {createContext, useContext, useEffect, useMemo, useState} from "react";
import {CssBaseline, ThemeProvider, useMediaQuery} from "@mui/material";
import {getTheme} from "./theme";

const STORAGE_KEY = "inabis-color-mode";

const ColorModeContext = createContext({mode: "light", toggleColorMode: () => {}});

export const useColorMode = () => useContext(ColorModeContext);

const readStoredMode = () => {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return stored === "light" || stored === "dark" ? stored : null;
    } catch {
        return null;
    }
};

export const ColorModeProvider = ({children}) => {
    const prefersDark = useMediaQuery("(prefers-color-scheme: dark)", {noSsr: true});
    const [storedMode, setStoredMode] = useState(readStoredMode);
    const mode = storedMode ?? (prefersDark ? "dark" : "light");

    useEffect(() => {
        document.documentElement.style.colorScheme = mode;
    }, [mode]);

    const value = useMemo(() => ({
        mode,
        toggleColorMode: () => {
            const next = mode === "dark" ? "light" : "dark";
            setStoredMode(next);
            try {
                window.localStorage.setItem(STORAGE_KEY, next);
            } catch {
                // storage unavailable (private mode) - keep the in-memory choice
            }
        },
    }), [mode]);

    const theme = useMemo(() => getTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={value}>
            <ThemeProvider theme={theme}>
                <CssBaseline enableColorScheme/>
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
};
