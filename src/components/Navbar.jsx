import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import Settings from './Settings';

const links = [
  { href: '#home', label: 'Bosh sahifa', num: '00' },
  { href: '#about', label: 'Men haqimda', num: '01' },
  { href: '#skills', label: 'Texnologiyalar', num: '02' },
  { href: '#projects', label: 'Loyihalar', num: '03' },
  { href: '#contact', label: 'Aloqa', num: '04' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  // Light tema ekanligini aniqlash
  const isLight = theme && theme.bg && (theme.bg.startsWith('#f') || theme.bg.startsWith('#e'));

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Navbar background: light temada har doim ko'rinadigan, dark temada scroll'da
  const navBg = isLight
    ? scrolled
      ? `${theme.bg}ee`
      : `${theme.bg}cc`
    : scrolled
      ? 'rgba(7,7,15,0.88)'
      : 'transparent';

  const navBorder = scrolled
    ? '1px solid var(--border)'
    : isLight
      ? '1px solid var(--border)'
      : 'none';

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="nav-bar"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          padding: '18px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: navBg,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: navBorder,
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        {/* Logo */}
        <motion.a
          href="#home"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '18px',
            textDecoration: 'none',
            color: 'var(--text)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 1001,
            flexShrink: 0,
          }}
        >
          <span style={{
            width: 32, height: 32, borderRadius: '8px',
            background: 'var(--grad)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: 800, color: '#fff',
            flexShrink: 0,
          }}>OA</span>
          <span>
            Ozodbek
            <span style={{
              background: 'var(--grad)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>.</span>
          </span>
        </motion.a>

        {/* Desktop nav links */}
        <div className="desktop-nav" style={{
          display: 'flex',
          gap: '28px',
          alignItems: 'center',
          flex: 1,
          justifyContent: 'center',
        }}>
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              style={{
                textDecoration: 'none',
                color: 'var(--muted)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 500,
                transition: 'color 0.3s',
                display: 'flex',
                gap: '5px',
                alignItems: 'baseline',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
              <span style={{
                fontSize: '9px',
                color: 'var(--accent1)',
                pointerEvents: 'none',
              }}>{l.num}</span>
              {l.label}
            </motion.a>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="desktop-nav" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Settings />
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            style={{
              padding: '10px 20px',
              borderRadius: '100px',
              background: 'var(--grad)',
              color: '#fff',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
              fontFamily: 'var(--font-display)',
              whiteSpace: 'nowrap',
            }}
          >
            Bog'lanish
          </motion.a>
        </div>

        {/* Hamburger - faqat mobile */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: 'none',
            border: '1.5px solid var(--border)',
            borderRadius: '8px',
            padding: '8px 12px',
            color: 'var(--text)',
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            cursor: 'pointer',
            zIndex: 1001,
          }}
          className={`hamburger ${open ? 'is-active' : ''}`}
          aria-label="Menyu"
        >
          <span className="line-1" style={{
            display: 'block', width: 22, height: 2,
            background: 'var(--text)', borderRadius: 2,
            transition: 'transform 0.3s',
          }} />
          <span className="line-2" style={{
            display: 'block', width: 22, height: 2,
            background: 'var(--text)', borderRadius: 2,
            transition: 'opacity 0.3s',
          }} />
          <span className="line-3" style={{
            display: 'block', width: 22, height: 2,
            background: 'var(--text)', borderRadius: 2,
            transition: 'transform 0.3s',
          }} />
        </button>
      </motion.nav>

      {/* ===== MOBILE MENU ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 998,
              background: isLight ? `${theme.bg}f5` : 'rgba(7,7,15,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              padding: '80px 24px 40px',
            }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 6vw, 2.2rem)',
                  fontWeight: 800,
                  textDecoration: 'none',
                  color: 'var(--text)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span style={{
                  fontSize: '11px',
                  color: 'var(--accent1)',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                }}>{l.num}</span>
                {l.label}
              </motion.a>
            ))}

            {/* Sozlamalar in mobile menu */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              style={{ marginTop: '8px' }}
            >
              <Settings />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .nav-bar { padding: 14px 20px !important; }
        }

        .hamburger.is-active .line-1 {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger.is-active .line-2 {
          opacity: 0;
        }
        .hamburger.is-active .line-3 {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* Light temada navbar ustidagi elementlar ko'rinsin */
        @media (max-width: 900px) {
          .settings-trigger-btn {
            font-size: 15px !important;
            padding: 10px 16px !important;
          }
        }
      `}</style>
    </>
  );
}
