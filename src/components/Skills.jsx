// import { motion, useInView } from 'framer-motion';
// import { useRef } from 'react';

// const skills = [
//   { name: 'React.js', level: 75, color: '#61dafb', desc: 'Component-based UI' },
//   { name: 'Tailwind CSS', level: 82, color: '#38bdf8', desc: 'Utility-first styling' },
//   { name: 'JavaScript', level: 70, color: '#f7df1e', desc: 'Core web language' },
//   { name: 'HTML5', level: 90, color: '#e34f26', desc: 'Semantic markup' },
//   { name: 'CSS3', level: 85, color: '#1572b6', desc: 'Modern styling' },
//   { name: 'Git & GitHub', level: 68, color: '#f05032', desc: 'Version control' },
// ];

// const tools = ['VS Code', 'Figma', 'Vite', 'npm', 'Vercel', 'GitHub'];

// function SkillBar({ skill, inView, i }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -30 }}
//       animate={inView ? { opacity: 1, x: 0 } : {}}
//       transition={{ delay: i * 0.1 + 0.2, duration: 0.7 }}
//       style={{ marginBottom: '28px' }}
//     >
//       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//           <span style={{
//             width: 8, height: 8, borderRadius: '50%',
//             background: skill.color, boxShadow: `0 0 10px ${skill.color}`,
//           }} />
//           <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px' }}>{skill.name}</span>
//           <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{skill.desc}</span>
//         </div>
//         <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px', color: skill.color }}>
//           {skill.level}%
//         </span>
//       </div>
//       <div style={{
//         height: 6, borderRadius: 6, background: 'rgba(255,255,255,0.06)',
//         overflow: 'hidden',
//       }}>
//         <motion.div
//           initial={{ width: 0 }}
//           animate={inView ? { width: `${skill.level}%` } : {}}
//           transition={{ delay: i * 0.1 + 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
//           style={{
//             height: '100%', borderRadius: 6,
//             background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
//             boxShadow: `0 0 12px ${skill.color}60`,
//           }}
//         />
//       </div>
//     </motion.div>
//   );
// }

// export default function Skills() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: '-100px' });

//   return (
//     <section id="skills" style={{ position: 'relative' }}>
//       <div style={{
//         position: 'absolute', right: '-5%', top: '30%',
//         width: 400, height: 400, borderRadius: '50%',
//         background: 'rgba(232,93,138,0.07)', filter: 'blur(80px)',
//         pointerEvents: 'none',
//       }} />

//       <div className="container" ref={ref}>
//         <motion.div
//           initial={{ y: 40, opacity: 0 }}
//           animate={inView ? { y: 0, opacity: 1 } : {}}
//           transition={{ duration: 0.8 }}
//           style={{ textAlign: 'center', marginBottom: '70px' }}
//         >
//           <p className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>02 — Texnologiyalar</p>
//           <h2 className="section-title" style={{ textAlign: 'center' }}>
//             Men ishlatiydigan<br />
//             <span className="gradient-text">texnologiyalar</span>
//           </h2>
//         </motion.div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
//           {/* Skill bars */}
//           <div>
//             {skills.map((s, i) => (
//               <SkillBar key={s.name} skill={s} inView={inView} i={i} />
//             ))}
//           </div>

//           {/* Tools + Visual */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={inView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ delay: 0.3, duration: 0.9 }}
//           >
//             {/* Hexagon-ish visual */}
//             <div style={{
//               padding: '40px', borderRadius: '24px',
//               background: 'linear-gradient(135deg, rgba(124,92,252,0.08), rgba(232,93,138,0.06))',
//               border: '1px solid var(--border)', marginBottom: '28px',
//               textAlign: 'center',
//             }}>
//               <div style={{
//                 fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800,
//                 background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
//                 lineHeight: 1,
//               }}>OA</div>
//               <div style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '12px' }}>
//                 Frontend Developer
//               </div>
//               <div style={{
//                 display: 'flex', justifyContent: 'center', gap: '8px',
//                 marginTop: '20px', flexWrap: 'wrap',
//               }}>
//                 {['React', 'Tailwind', 'JS'].map(t => (
//                   <span key={t} style={{
//                     padding: '5px 14px', borderRadius: '100px',
//                     background: 'rgba(124,92,252,0.15)',
//                     border: '1px solid rgba(124,92,252,0.3)',
//                     fontSize: '12px', color: 'var(--accent1)', fontWeight: 600,
//                   }}>{t}</span>
//                 ))}
//               </div>
//             </div>

//             {/* Tools */}
//             <h3 style={{
//               fontFamily: 'var(--font-display)', fontWeight: 700,
//               fontSize: '1rem', marginBottom: '16px', color: 'var(--muted)',
//             }}>Asboblar</h3>
//             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
//               {tools.map((t, i) => (
//                 <motion.span
//                   key={t}
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   animate={inView ? { opacity: 1, scale: 1 } : {}}
//                   transition={{ delay: i * 0.07 + 0.6 }}
//                   whileHover={{ scale: 1.08, background: 'rgba(124,92,252,0.2)' }}
//                   style={{
//                     padding: '8px 18px', borderRadius: '100px',
//                     background: 'rgba(255,255,255,0.05)',
//                     border: '1px solid var(--border)',
//                     fontSize: '13px', fontWeight: 600,
//                     fontFamily: 'var(--font-display)',
//                     transition: 'all 0.2s',
//                   }}
//                 >{t}</motion.span>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       <style>{`
//         @media (max-width: 768px) {
//           #skills .container > div:last-child { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </section>
//   );
// }
////////////////////////////////////////////////////////////

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { name: 'React.js', level: 75, color: '#61dafb', desc: 'Component-based UI' },
  { name: 'Tailwind CSS', level: 82, color: '#38bdf8', desc: 'Utility-first styling' },
  { name: 'JavaScript', level: 70, color: '#f7df1e', desc: 'Core web language' },
  { name: 'HTML5', level: 90, color: '#e34f26', desc: 'Semantic markup' },
  { name: 'CSS3', level: 85, color: '#1572b6', desc: 'Modern styling' },
  { name: 'Git & GitHub', level: 68, color: '#f05032', desc: 'Version control' },
];

const tools = ['VS Code', 'Figma', 'Vite', 'npm', 'Vercel', 'GitHub'];

function SkillBar({ skill, inView, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: i * 0.1 + 0.2, duration: 0.7 }}
      style={{ marginBottom: '28px' }}
    >
      {/* Mobil ekranda elementlar chiroyli joylashishi uchun "skill-header" klassi berildi */}
      <div className="skill-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }} className="skill-info">
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: skill.color, boxShadow: `0 0 10px ${skill.color}`,
          }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px' }}>{skill.name}</span>
          <span style={{ fontSize: '12px', color: 'var(--muted)' }} className="skill-desc">— {skill.desc}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px', color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div style={{
        height: 6, borderRadius: 6, background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ delay: i * 0.1 + 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%', borderRadius: 6,
            background: `linear-gradient(90deg, ${skill.color}cc, ${skill.color})`,
            boxShadow: `0 0 12px ${skill.color}60`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background decoration blob - Mobil ekranda chetga chiqib ketmasligi uchun klass qo'shildi */}
      <div className="skills-blob" style={{
        position: 'absolute', right: '-5%', top: '30%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'rgba(232,93,138,0.07)', filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '70px' }}
        >
          <p className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>02 — Texnologiyalar</p>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Men ishlatadigan<br /> {/* Imlo xatosi tuzatildi */}
            <span className="gradient-text">texnologiyalar</span>
          </h2>
        </motion.div>

        {/* Grid wrapper - Mobil ekranda "skills-grid" orqali 1 ustunli bo'ladi */}
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          {/* Skill bars */}
          <div>
            {skills.map((s, i) => (
              <SkillBar key={s.name} skill={s} inView={inView} i={i} />
            ))}
          </div>

          {/* Tools + Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.9 }}
          >
            {/* Hexagon-ish visual */}
            <div style={{
              padding: '40px', borderRadius: '24px',
              background: 'linear-gradient(135deg, rgba(124,92,252,0.08), rgba(232,93,138,0.06))',
              border: '1px solid var(--border)', marginBottom: '28px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800,
                background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                lineHeight: 1,
              }}>OA</div>
              <div style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '12px' }}>
                Frontend Developer
              </div>
              <div style={{
                display: 'flex', justifyContent: 'center', gap: '8px',
                marginTop: '20px', flexWrap: 'wrap',
              }}>
                {['React', 'Tailwind', 'JS'].map(t => (
                  <span key={t} style={{
                    padding: '5px 14px', borderRadius: '100px',
                    background: 'rgba(124,92,252,0.15)',
                    border: '1px solid rgba(124,92,252,0.3)',
                    fontSize: '12px', color: 'var(--accent1)', fontWeight: 600,
                  }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: '1rem', marginBottom: '16px', color: 'var(--muted)',
            }}>Asboblar</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {tools.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.07 + 0.6 }}
                  whileHover={{ scale: 1.08, background: 'rgba(124,92,252,0.2)' }}
                  style={{
                    padding: '8px 18px', borderRadius: '100px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border)',
                    fontSize: '13px', fontWeight: 600,
                    fontFamily: 'var(--font-display)',
                    transition: 'all 0.2s',
                  }}
                >{t}</motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { 
            grid-template-columns: 1fr !important; 
            gap: 40px !important; 
          }
          .skills-blob {
            right: -20% !important;
            width: 300px !important;
            height: 300px !important;
          }
        }
        
        @media (max-width: 480px) {
          .skill-header {
            align-items: flex-start !important;
          }
          .skill-info {
            gap: 4px 8px !important;
          }
          .skill-desc {
            font-size: 11px !important;
            width: 100%;
            margin-left: 16px;
          }
        }
      `}</style>
    </section>
  );
}