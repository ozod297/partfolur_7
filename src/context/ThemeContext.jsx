import { createContext, useContext, useState, useEffect } from 'react';

export const themes = {
  cyber: {
    name: 'Cyber Dark',
    icon: '🌌',
    bg: '#07070f',
    bg2: '#0d0d1a',
    card: 'rgba(255,255,255,0.04)',
    border: 'rgba(255,255,255,0.08)',
    text: '#f0f0f8',
    muted: 'rgba(240,240,248,0.45)',
    accent1: '#7c5cfc',
    accent2: '#e85d8a',
    accent3: '#00d4ff',
    grad: 'linear-gradient(135deg, #7c5cfc 0%, #e85d8a 50%, #ff9a3c 100%)',
    grad2: 'linear-gradient(135deg, #00d4ff 0%, #7c5cfc 100%)',
  },
  ocean: {
    name: 'Deep Ocean',
    icon: '🌊',
    bg: '#020d18',
    bg2: '#051a2e',
    card: 'rgba(0,180,255,0.05)',
    border: 'rgba(0,180,255,0.12)',
    text: '#e0f4ff',
    muted: 'rgba(224,244,255,0.45)',
    accent1: '#00b4d8',
    accent2: '#0077b6',
    accent3: '#48cae4',
    grad: 'linear-gradient(135deg, #00b4d8 0%, #0077b6 50%, #023e8a 100%)',
    grad2: 'linear-gradient(135deg, #48cae4 0%, #00b4d8 100%)',
  },
  forest: {
    name: 'Night Forest',
    icon: '🌿',
    bg: '#030d06',
    bg2: '#071a0c',
    card: 'rgba(0,255,100,0.04)',
    border: 'rgba(0,255,100,0.08)',
    text: '#e0ffe8',
    muted: 'rgba(224,255,232,0.45)',
    accent1: '#00c853',
    accent2: '#69f0ae',
    accent3: '#b9f6ca',
    grad: 'linear-gradient(135deg, #00c853 0%, #69f0ae 50%, #b9f6ca 100%)',
    grad2: 'linear-gradient(135deg, #69f0ae 0%, #00c853 100%)',
  },
  sunset: {
    name: 'Desert Sunset',
    icon: '🌅',
    bg: '#0f0505',
    bg2: '#1a0808',
    card: 'rgba(255,100,0,0.05)',
    border: 'rgba(255,100,0,0.1)',
    text: '#fff0e0',
    muted: 'rgba(255,240,224,0.45)',
    accent1: '#ff6d00',
    accent2: '#ff9e00',
    accent3: '#ffb703',
    grad: 'linear-gradient(135deg, #ff6d00 0%, #ff9e00 50%, #ffb703 100%)',
    grad2: 'linear-gradient(135deg, #ffb703 0%, #ff6d00 100%)',
  },
  aurora: {
    name: 'Aurora',
    icon: '✨',
    bg: '#060414',
    bg2: '#0c0824',
    card: 'rgba(180,0,255,0.05)',
    border: 'rgba(180,0,255,0.1)',
    text: '#f5e6ff',
    muted: 'rgba(245,230,255,0.45)',
    accent1: '#b400ff',
    accent2: '#00ffcc',
    accent3: '#ff00aa',
    grad: 'linear-gradient(135deg, #b400ff 0%, #00ffcc 50%, #ff00aa 100%)',
    grad2: 'linear-gradient(135deg, #00ffcc 0%, #b400ff 100%)',
  },
  light: {
    name: 'Clean Light',
    icon: '☀️',
    bg: '#f4f6fb',
    bg2: '#e8ecf5',
    card: 'rgba(0,0,0,0.05)',
    border: 'rgba(0,0,0,0.1)',
    text: '#1a1a2e',
    muted: 'rgba(26,26,46,0.5)',
    accent1: '#5b4fcf',
    accent2: '#c84b6e',
    accent3: '#0077ff',
    grad: 'linear-gradient(135deg, #5b4fcf 0%, #c84b6e 50%, #ff7a00 100%)',
    grad2: 'linear-gradient(135deg, #0077ff 0%, #5b4fcf 100%)',
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'cyber';
  });

  const theme = themes[themeKey];

  useEffect(() => {
    localStorage.setItem('portfolio-theme', themeKey);
    const root = document.documentElement;
    root.style.setProperty('--bg', theme.bg);
    root.style.setProperty('--bg2', theme.bg2);
    root.style.setProperty('--card', theme.card);
    root.style.setProperty('--border', theme.border);
    root.style.setProperty('--text', theme.text);
    root.style.setProperty('--muted', theme.muted);
    root.style.setProperty('--accent1', theme.accent1);
    root.style.setProperty('--accent2', theme.accent2);
    root.style.setProperty('--accent3', theme.accent3);
    root.style.setProperty('--grad', theme.grad);
    root.style.setProperty('--grad2', theme.grad2);
    // body va html ni ham yangilaymiz
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;
    document.documentElement.style.background = theme.bg;
  }, [themeKey, theme]);

  return (
    <ThemeContext.Provider value={{ themeKey, setThemeKey, theme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
