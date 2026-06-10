// import { useEffect, useRef } from 'react';
// import { motion } from 'framer-motion';
// import { FiGithub, FiLinkedin, FiArrowDownRight } from 'react-icons/fi';

// const floatingOrbs = [
//   { size: 400, x: '70%', y: '10%', color: 'rgba(124,92,252,0.18)', delay: 0 },
//   { size: 300, x: '15%', y: '55%', color: 'rgba(232,93,138,0.14)', delay: 1 },
//   { size: 200, x: '80%', y: '70%', color: 'rgba(0,212,255,0.10)', delay: 2 },
// ];

// export default function Hero() {
//   const titleRef = useRef(null);

//   const containerVar = {
//     hidden: {},
//     show: { transition: { staggerChildren: 0.12 } },
//   };
//   const itemVar = {
//     hidden: { y: 60, opacity: 0 },
//     show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
//   };

//   return (
//     <section id="home" style={{ position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', minHeight: '100vh' }}>
//       {/* Animated orbs */}
//       {floatingOrbs.map((orb, i) => (
//         <motion.div
//           key={i}
//           animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
//           transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
//           style={{
//             position: 'absolute', left: orb.x, top: orb.y,
//             width: orb.size, height: orb.size,
//             borderRadius: '50%', background: orb.color,
//             filter: 'blur(80px)', pointerEvents: 'none',
//           }}
//         />
//       ))}

//       {/* Grid lines */}
//       <div style={{
//         position: 'absolute', inset: 0, pointerEvents: 'none',
//         backgroundImage: `
//           linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
//           linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
//         `,
//         backgroundSize: '80px 80px',
//       }} />

//       <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', paddingBottom: '80px' }}>
//         <motion.div variants={containerVar} initial="hidden" animate="show">
//           {/* Status badge */}
//           <motion.div variants={itemVar} style={{ marginBottom: '32px' }}>
//             <span style={{
//               display: 'inline-flex', alignItems: 'center', gap: '8px',
//               padding: '8px 16px', borderRadius: '100px',
//               border: '1px solid rgba(124,92,252,0.35)',
//               background: 'rgba(124,92,252,0.08)',
//               fontSize: '13px', fontWeight: 500, color: 'var(--muted)',
//             }}>
//               <span style={{
//                 width: 7, height: 7, borderRadius: '50%',
//                 background: '#22c55e',
//                 boxShadow: '0 0 8px #22c55e',
//                 animation: 'pulse 2s infinite',
//               }} />
//               Yangi loyihalarga ochiq
//             </span>
//           </motion.div>

//           {/* Main title */}
//           <motion.h1 variants={itemVar} ref={titleRef} style={{
//             fontFamily: 'var(--font-display)', fontWeight: 800,
//             fontSize: 'clamp(3rem, 9vw, 7rem)', lineHeight: 1.0,
//             letterSpacing: '-0.03em', marginBottom: '12px',
//           }}>
//             Ozodbek
//           </motion.h1>
//           <motion.h1 variants={itemVar} style={{
//             fontFamily: 'var(--font-display)', fontWeight: 800,
//             fontSize: 'clamp(3rem, 9vw, 7rem)', lineHeight: 1.0,
//             letterSpacing: '-0.03em', marginBottom: '32px',
//             background: 'var(--grad)',
//             WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
//           }}>
//             Abdukaharov
//           </motion.h1>

//           {/* Role tag */}
//           <motion.div variants={itemVar} style={{
//             display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px',
//           }}>
//             <span style={{
//               fontFamily: 'var(--font-display)', fontSize: '1.1rem',
//               color: 'var(--muted)', fontWeight: 500,
//             }}>
//               Junior Frontend Developer
//             </span>
//             <span style={{ width: 40, height: 1, background: 'var(--border)' }} />
//             <span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Toshkent, O'zbekiston 🇺🇿</span>
//           </motion.div>

//           {/* Description */}
//           <motion.p variants={itemVar} style={{
//             maxWidth: 520, fontSize: '1.05rem', lineHeight: 1.8,
//             color: 'var(--muted)', marginBottom: '48px',
//           }}>
//             React va Tailwind CSS bilan zamonaviy, tezkor va estetik web ilovalar yarataман. 
//             Har bir loyiha — bu muammo emas, ijod!
//           </motion.p>

//           {/* CTA */}
//           <motion.div variants={itemVar} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
//             <motion.a
//               href="#projects"
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.97 }}
//               style={{
//                 display: 'inline-flex', alignItems: 'center', gap: '10px',
//                 padding: '14px 32px', borderRadius: '100px',
//                 background: 'var(--grad)', color: '#fff',
//                 textDecoration: 'none', fontFamily: 'var(--font-display)',
//                 fontWeight: 700, fontSize: '15px',
//                 boxShadow: '0 0 40px rgba(124,92,252,0.3)',
//               }}
//             >
//               Loyihalarni ko'rish
//               <FiArrowDownRight size={18} />
//             </motion.a>
//             <motion.a
//               href="#contact"
//               whileHover={{ scale: 1.04 }}
//               whileTap={{ scale: 0.97 }}
//               style={{
//                 display: 'inline-flex', alignItems: 'center', gap: '10px',
//                 padding: '14px 32px', borderRadius: '100px',
//                 border: '1.5px solid var(--border)', color: 'var(--text)',
//                 textDecoration: 'none', fontFamily: 'var(--font-display)',
//                 fontWeight: 600, fontSize: '15px',
//                 background: 'rgba(255,255,255,0.04)',
//               }}
//             >
//               Bog'lanish
//             </motion.a>
//           </motion.div>

//           {/* Social + scroll */}
//           <motion.div variants={itemVar} style={{
//             display: 'flex', alignItems: 'center', gap: '20px', marginTop: '60px',
//           }}>
//             {[
//               { href: 'https://github.com', icon: <FiGithub size={18} />, label: 'GitHub' },
//               { href: 'https://linkedin.com', icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
//             ].map((s) => (
//               <motion.a
//                 key={s.label}
//                 href={s.href}
//                 target="_blank"
//                 rel="noreferrer"
//                 whileHover={{ y: -3 }}
//                 style={{
//                   display: 'flex', alignItems: 'center', gap: '8px',
//                   color: 'var(--muted)', textDecoration: 'none',
//                   fontSize: '13px', transition: 'color 0.3s',
//                 }}
//                 onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
//                 onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
//               >
//                 {s.icon} {s.label}
//               </motion.a>
//             ))}
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Scroll indicator */}
//       <motion.div
//         animate={{ y: [0, 10, 0] }}
//         transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
//         style={{
//           position: 'absolute', bottom: 40, right: 40,
//           display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
//           zIndex: 2,
//         }}
//       >
//         <span style={{
//           writingMode: 'vertical-rl', fontSize: '11px',
//           letterSpacing: '3px', color: 'var(--muted)',
//           textTransform: 'uppercase', fontFamily: 'var(--font-display)',
//         }}>scroll</span>
//         <div style={{
//           width: 1, height: 60,
//           background: 'linear-gradient(to bottom, var(--accent1), transparent)',
//         }} />
//       </motion.div>

//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.4; }
//         }
//       `}</style>
//     </section>
//   );
// }

// /////////////////////////////////////////////////////

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiArrowDownRight } from 'react-icons/fi';

const floatingOrbs = [
  { size: 400, x: '70%', y: '10%', color: 'rgba(124,92,252,0.18)', delay: 0 },
  { size: 300, x: '15%', y: '55%', color: 'rgba(232,93,138,0.14)', delay: 1 },
  { size: 200, x: '80%', y: '70%', color: 'rgba(0,212,255,0.10)', delay: 2 },
];

export default function Hero() {
  const titleRef = useRef(null);

  const containerVar = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const itemVar = {
    hidden: { y: 60, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" style={{ position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', minHeight: '100vh' }}>
      {/* Animated orbs - Mobil ekranda joylashuvini to'g'rilash uchun className berildi */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`hero-orb hero-orb-${i}`}
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
          style={{
            position: 'absolute', left: orb.x, top: orb.y,
            width: orb.size, height: orb.size,
            borderRadius: '50%', background: orb.color,
            filter: 'blur(80px)', pointerEvents: 'none',
          }}
        />
      ))}

      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', paddingBottom: '80px' }}>
        <motion.div variants={containerVar} initial="hidden" animate="show">
          {/* Status badge */}
          <motion.div variants={itemVar} style={{ marginBottom: '32px' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', borderRadius: '100px',
              border: '1px solid rgba(124,92,252,0.35)',
              background: 'rgba(124,92,252,0.08)',
              fontSize: '13px', fontWeight: 500, color: 'var(--muted)',
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px #22c55e',
                animation: 'pulse 2s infinite',
              }} />
              Yangi loyihalarga ochiq
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1 variants={itemVar} ref={titleRef} style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(3rem, 9vw, 7rem)', lineHeight: 1.0,
            letterSpacing: '-0.03em', marginBottom: '12px',
          }}>
            Ozodbek
          </motion.h1>
          
          {/* Familiya uchun "hero-lastname" klassi qo'shildi (Mobilda nowrap o'chadi) */}
          <motion.h1 variants={itemVar} className="hero-lastname" style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6.2vw, 5.5rem)', 
            lineHeight: 1.1,
            letterSpacing: '-0.03em', marginBottom: '32px',
            background: 'var(--grad)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            whiteSpace: 'nowrap',
          }}>
            Abdukaharov
          </motion.h1>

          {/* Role tag - Mobil ekranda chiziq qisqarishi yoki flex-wrap bo'lishi uchun wrapper-class berildi */}
          <motion.div variants={itemVar} className="hero-role-tag" style={{
            display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '1.1rem',
              color: 'var(--muted)', fontWeight: 500,
            }}>
              Junior Frontend Developer
            </span>
            <span className="role-line" style={{ width: 40, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Toshkent, O'zbekiston 🇺🇿</span>
          </motion.div>

          {/* Description */}
          <motion.p variants={itemVar} style={{
            maxWidth: 520, fontSize: '1.05rem', lineHeight: 1.8,
            color: 'var(--muted)', marginBottom: '48px',
          }}>
            React va Tailwind CSS bilan zamonaviy, tezkor va estetik web ilovalar yarataman. 
            Har bir loyiha — bu muammo emas, ijod!
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVar} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '14px 32px', borderRadius: '100px',
                background: 'var(--grad)', color: '#fff',
                textDecoration: 'none', fontFamily: 'var(--font-display)',
                fontWeight: 700, fontSize: '15px',
                boxShadow: '0 0 40px rgba(124,92,252,0.3)',
              }}
            >
              Loyihalarni ko'rish
              <FiArrowDownRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '14px 32px', borderRadius: '100px',
                border: '1.5px solid var(--border)', color: 'var(--text)',
                textDecoration: 'none', fontFamily: 'var(--font-display)',
                fontWeight: 600, fontSize: '15px',
                background: 'rgba(255,255,255,0.04)',
              }}
            >
              Bog'lanish
            </motion.a>
          </motion.div>

          {/* Social */}
          <motion.div variants={itemVar} style={{
            display: 'flex', alignItems: 'center', gap: '20px', marginTop: '60px',
          }}>
            {[
              { href: 'https://github.com/ozod297', icon: <FiGithub size={18} />, label: 'GitHub' },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'var(--muted)', textDecoration: 'none',
                  fontSize: '13px', transition: 'color 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
              >
                {s.icon} {s.label}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator - Mobil ekranda yopishib qolmasligi uchun "hero-scroll" klassi berildi */}
      <motion.div
        className="hero-scroll"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', bottom: 40, right: 40,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          zIndex: 2,
        }}
      >
        <span style={{
          writingMode: 'vertical-rl', fontSize: '11px',
          letterSpacing: '3px', color: 'var(--muted)',
          textTransform: 'uppercase', fontFamily: 'var(--font-display)',
        }}>scroll</span>
        <div style={{
          width: 1, height: 60,
          background: 'linear-gradient(to bottom, var(--accent1), transparent)',
        }} />
      </motion.div>

      {/* Responsive muammolarni to'liq hal qiluvchi CSS qismi */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        
        @media (max-width: 768px) {
          .hero-lastname {
            white-space: normal !important; /* Telefonlarda familiya ekrandan chiqib ketmaydi */
            word-break: break-word !important;
          }
          .hero-scroll {
            display: none !important; /* O'rta va kichik ekranlarda elementlar ustiga chiqmasligi uchun yashiriladi */
          }
          .hero-orb-0 { left: 50% !important; top: 10% !important; width: 280px !important; height: 280px !important; }
          .hero-orb-1 { left: -10% !important; top: 60% !important; width: 220px !important; height: 220px !important; }
          .hero-orb-2 { display: none !important; }
        }

        @media (max-width: 48px) or (max-width: 520px) {
          .hero-role-tag {
            flex-wrap: wrap !important;
            gap: 8px !important;
          }
          .role-line {
            display: none !important; /* Judayam kichik ekranlarda o'rtadagi chiziqcha o'chadi */
          }
        }
      `}</style>
    </section>
  );
}