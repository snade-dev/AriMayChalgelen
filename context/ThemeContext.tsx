// "use client";

// import React, { createContext, useEffect, useState } from "react";

// type ThemeType= {
//     theme: string;
//     toggleTheme: () => void;
// }

// const ThemeContext = createContext<ThemeType>({
//     theme: "light",
//     toggleTheme: () => {}
// })

// export function ThemeProvider({children}: {children: React.ReactNode}) {
//     const [theme, setTheme] = useState("light");

//     useEffect(() => {
//         const default = localStorage.getItem("theme");
//         if (default) setTheme(default)
//     }, []);

//     useEffect(() =>{
//       const root = window.document.documentElement;
//       if(theme === "dark") => {
//         root.classList.add("dark")
//       }
//     }, [theme])

//     return (
//         <ThemeContext.Provider value={{theme, toggleTheme}}>
//             {children}
//         </ThemeContext.Provider>
//     )
// }