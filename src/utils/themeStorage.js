export const loadTheme = () => {

  const theme =
    localStorage.getItem("theme");

  return theme === "dark";

};

export const saveTheme = (darkMode) => {

  localStorage.setItem(
    "theme",
    darkMode ? "dark" : "light"
  );

};