/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

export const themes = {
  light: {
    color: "#000000",
    background: "#ffffff",
    loadMoreBackground: "#000000",
    loadMoreColor: "#ffffff",
     pokemonDivBackground: "rgba(237, 18, 54, 1)",
     backgroundImage: "url('../public/light-bg.jpg')",
  },
  dark: {
    color: "#ffffff",
    background: "#000000",
    loadMoreBackground: "#ffffff",
    loadMoreColor: "#000000",
    pokemonDivBackground: "rgba(125, 222, 249, 1)",
    backgroundImage: "url('../public/night-bg.jpg')",
  },
};

export const ThemeContext = createContext({});

export const ThemeProvider = ({ children}) => {
  const [theme, setTheme] = useState(themes.light);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <StyledThemeProvider theme={theme}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};








