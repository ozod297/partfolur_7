import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useTheme, themes } from '../context/ThemeContext';

function SettingsPanel({ open, onClose }) {
  const { themeKey, setThemeKey } = useTheme();

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // overflow hidden OLIB TASHLANDI — cursor buzilishiga sabab shu edi
  // Panel ochiq bo'lsa backdrop orqali scroll bloklaymiz CSS bilan

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="settings-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99998,
              background: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              // cursor: normal ko'rinishi uchun
              cursor: 'default',
            }}
          />

          {/* Sidebar */}
          <motion.div
            key="settings-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.8 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(320px, 90vw)',
              zIndex: 99999,
              background: 'var(--bg2)',
              borderLeft: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              padding: '32px 24px',
              overflowY: 'auto',
              boxShadow: '-24px 0 60px rgba(0,0,0,0.35)',
              // Panel ichidagi cursor normal ishlashi uchun
              cursor: 'default',
            }}
          >
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '28px',
            }}>
              <div>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 800,
                  color: 'var(--text)',
                  margin: 0,
                }}>Sozlamalar</h2>
                <p style={{
                  color: 'var(--muted)',
                  fontSize: '13px',
                  marginTop: '4px',
                  fontFamily: 'var(--font-body)',
                }}>Sayt dizaynini o'zgartiring</p>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  width: '36px',
                  height: '36px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--text)';
                  e.currentTarget.style.background = 'var(--border)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--muted)';
                  e.currentTarget.style.background = 'var(--card)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Divider */}
            <div style={{
              height: '1px',
              background: 'var(--border)',
              marginBottom: '24px',
            }} />

            {/* Label */}
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--muted)',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              marginBottom: '16px',
            }}>🎨 Ranglar temasi</p>

            {/* Theme list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.entries(themes).map(([key, t]) => {
                const isActive = key === themeKey;
                return (
                  <motion.button
                    key={key}
                    onClick={() => setThemeKey(key)}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: isActive ? 'var(--card)' : 'transparent',
                      border: isActive
                        ? `1.5px solid var(--accent1)`
                        : '1.5px solid var(--border)',
                      borderRadius: '12px',
                      padding: '11px 14px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                      width: '100%',
                      transition: 'background 0.2s, border-color 0.2s',
                    }}
                  >
                    {/* Color dots */}
                    <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                      {[t.accent1, t.accent2, t.accent3].map((c, i) => (
                        <div key={i} style={{
                          width: '11px',
                          height: '11px',
                          borderRadius: '50%',
                          background: c,
                          boxShadow: isActive ? `0 0 6px ${c}99` : 'none',
                          transition: 'box-shadow 0.3s',
                        }} />
                      ))}
                    </div>

                    {/* Theme name */}
                    <span style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? 'var(--text)' : 'var(--muted)',
                      flex: 1,
                      transition: 'color 0.2s',
                    }}>
                      {t.icon} {t.name}
                    </span>

                    {/* Active checkmark */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                          stroke={t.accent1} strokeWidth="2.8">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom gradient bar */}
            <motion.div
              key={themeKey}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                marginTop: '28px',
                height: '3px',
                borderRadius: '4px',
                background: 'var(--grad)',
                transformOrigin: 'left',
              }}
            />

            <p style={{
              marginTop: '10px',
              fontSize: '12px',
              color: 'var(--muted)',
              textAlign: 'center',
              fontFamily: 'var(--font-body)',
            }}>✓ Tanlov avtomatik saqlanadi</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function Settings() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="settings-trigger-btn"
        style={{
          background: 'none',
          border: '1.5px solid var(--border)',
          borderRadius: '8px',
          padding: '8px 12px',
          color: 'var(--text)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          transition: 'border-color 0.25s, background 0.25s',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--accent1)';
          e.currentTarget.style.background = 'var(--card)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.background = 'none';
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
        Sozlamalar
      </button>

      <SettingsPanel open={open} onClose={() => setOpen(false)} />
    </>
  );
}
