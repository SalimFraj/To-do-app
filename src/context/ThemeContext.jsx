import React, { createContext, useEffect, useState } from "react";


export const ThemeContext = createContext();


export function ThemeProvider({ children }) {
const [theme, setTheme] = useState(() => {
try {
return localStorage.getItem("tidy:theme") || "light";
} catch {
return "light";
}
});


// Apply theme class to documentElement so CSS variables affect everything including body
useEffect(() => {
try {
document.documentElement.classList.remove("theme-light", "theme-dark");
document.documentElement.classList.add("theme-" + theme);
localStorage.setItem("tidy:theme", theme);
} catch (e) {
// ignore
}
}, [theme]);


function toggleTheme() {
setTheme((t) => (t === "light" ? "dark" : "light"));
}


return (
<ThemeContext.Provider value={{ theme, toggleTheme }}>
{children}
</ThemeContext.Provider>
);
}