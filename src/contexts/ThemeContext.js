import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check local storage or system preference only after component mounts
    const savedTheme = localStorage.getItem('darkMode');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme !== null) {
      setDarkMode(savedTheme === 'true');
    } else {
      setDarkMode(systemPrefersDark);
    }
    
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Update DOM when darkMode changes
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode, mounted]);

  const toggleDarkMode = () => {
    console.log('Toggling theme, current mode:', darkMode);
    setDarkMode(prev => !prev);
  };

  // THE FIX: Always return the ThemeContext.Provider, even when not mounted
  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, mounted }}>
      {/* Optional: Add a loading state wrapper that doesn't break context */}
      <div className={!mounted ? "min-h-screen bg-gray-50" : ""}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};