import React, { useState, useEffect } from "react";
import Routes from "./Routes";
import Navbar from "./components/ui/Navbar";
import { NotificationProvider } from "./context/NotificationContext";
import { NotificationToastContainer } from "./components/ui/Notification";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <NotificationProvider>
      <div className={theme}>
        <div className="fixed inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-55"
            style={{ backgroundImage: "url('./logo512.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 to-background/70 dark:from-gray-900/40 dark:to-gray-900/70" />
        </div>
        <div className="pt-16">
          <Routes toggleTheme={toggleTheme} currentTheme={theme} />
          <NotificationToastContainer />
        </div>
      </div>
    </NotificationProvider>
  );
}

export default App;
