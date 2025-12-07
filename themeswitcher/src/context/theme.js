import { createContext, useContext } from "react";

export const ThemeProvider = createContext({
    themeMode: "light",
    lightTheme: "light",
    darkTheme: "dark"
})

export const themeProvider = ThemeProvider.Provider;

export const useTheme = () => useContext(ThemeProvider);
