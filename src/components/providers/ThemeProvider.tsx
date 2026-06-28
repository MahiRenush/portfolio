'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  useCallback,
  useRef,
} from 'react';

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'theme';

// Custom event for internal theme changes (since storage event only fires cross-tab)
const THEME_CHANGE_EVENT = 'theme-change';

// localStorage store
function subscribeToStorage(callback: () => void) {
  const handleStorage = () => callback();
  const handleCustom = () => callback();
  
  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, handleCustom);
  
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, handleCustom);
  };
}

function getStoredTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && ['light', 'dark', 'system'].includes(stored)) {
    return stored as Theme;
  }
  return 'system';
}

function getServerTheme(): Theme {
  return 'system';
}

// System preference store
function subscribeToSystemTheme(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getServerSystemTheme(): ResolvedTheme {
  return 'light';
}

function applyTheme(resolvedTheme: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(resolvedTheme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Read theme from localStorage using useSyncExternalStore (SSR-safe)
  const theme = useSyncExternalStore(
    subscribeToStorage,
    getStoredTheme,
    getServerTheme
  );

  // Read system preference using useSyncExternalStore
  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemTheme,
    getServerSystemTheme
  );

  // Resolved theme is what's actually applied (dark or light)
  const resolvedTheme = useMemo<ResolvedTheme>(
    () => (theme === 'system' ? systemTheme : theme),
    [theme, systemTheme]
  );

  // Track if we've applied initial theme
  const hasApplied = useRef(false);

  // Apply theme to DOM whenever resolvedTheme changes
  useEffect(() => {
    // Skip first render on server hydration if inline script already applied
    if (!hasApplied.current) {
      hasApplied.current = true;
      // Only apply if different from what inline script set
      const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      if (current === resolvedTheme) return;
    }
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  // Persist to localStorage and dispatch event for same-tab updates
  const setTheme = useCallback((newTheme: Theme) => {
    if (newTheme === 'system') {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, newTheme);
    }
    // Dispatch custom event to trigger useSyncExternalStore update
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
