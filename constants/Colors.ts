// yang dipake 
const mainTheme = {
  primary: "#00B9AD",
  ligthPrimary: "#e2ffe1",
  background: "#fbfffc",
  inputBackground: "#eff1f5",
  text: "#1F2937",
  border: "#E9ECEF",
  white: "#fefefe",
  textLight: "#b6b9c0",
  red: "#ff0034"
};

const darkTheme = {
  primary: "#00B9AD",
  ligthPrimary: "#e2ffe1",
  background: "#1F2937",
  inputBackground: "#eff1f5",
  text: "#1F2937",
  border: "#E9ECEF",
  white: "#fefefe",
  textLight: "#b6b9c0",
  red: "#ff0034"
};

export const THEMES = {
  main: mainTheme,
  dark: darkTheme,
};

// 👇 change this to switch theme
export const COLORS = THEMES.main;