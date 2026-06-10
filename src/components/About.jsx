// import { motion } from 'framer-motion';
// import { useInView } from 'framer-motion';
// import { useRef } from 'react';
// import { FiCode, FiLayout, FiZap, FiHeart } from 'react-icons/fi';

// const traits = [
//   { icon: <FiCode />, title: 'Clean Code', desc: 'Toza va o\'qilishi oson kod yozishga e\'tibor beraman.' },
//   { icon: <FiLayout />, title: 'UI/UX', desc: 'Foydalanuvchi uchun qulay va chiroyli dizaynlarni sevaman.' },
//   { icon: <FiZap />, title: 'Performance', desc: 'Tezkor va optimallashtirilgan web ilovalar yarataman.' },
//   { icon: <FiHeart />, title: 'Ishtiyoq', desc: 'Dasturlashga bo\'lgan ishtiyoq meni oldinga yetaklaydi.' },
// ];

// export default function About() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: '-100px' });

//   return (
//     <section id="about" style={{ position: 'relative' }}>
//       {/* Gradient blob */}
//       <div style={{
//         position: 'absolute', left: '-10%', top: '20%',
//         width: 500, height: 500, borderRadius: '50%',
//         background: 'rgba(124,92,252,0.07)', filter: 'blur(100px)',
//         pointerEvents: 'none',
//       }} />

//       <div className="container" ref={ref}>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
//           {/* Left */}
//           <motion.div
//             initial={{ x: -60, opacity: 0 }}
//             animate={inView ? { x: 0, opacity: 1 } : {}}
//             transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
//           >
//             <p className="section-label">01 — Men haqimda</p>
//             <h2 className="section-title">
//               Kod orqali<br />
//               <span className="gradient-text">dunyoni o'zgartiraman</span>
//             </h2>
//             <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '20px', fontSize: '1rem' }}>
//               Men Ozodbek Abdukaharov — Toshkentlik Junior Frontend Developer. 
//               React va Tailwind CSS texnologiyalari bilan zamonaviy web ilovalar 
//               yaratishga ixtisoslashganman.
//             </p>
//             <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '36px', fontSize: '1rem' }}>
//               Har bir loyihaga ijodkorlik va professionallik bilan yondashaman. 
//               Ustoz Mavlon Haqijonovdan o'rganib, o'z yo'limni shakllantirmoqdaman.
//             </p>

//             {/* Stats */}
//             <div style={{ display: 'flex', gap: '40px' }}>
//               {[
//                 { num: '10+', label: 'Loyihalar' },
//                 { num: '1+', label: 'Yil tajriba' },
//                 { num: '∞', label: 'Ishtiyoq' },
//               ].map((s) => (
//                 <div key={s.label}>
//                   <div style={{
//                     fontFamily: 'var(--font-display)', fontSize: '2.5rem',
//                     fontWeight: 800, background: 'var(--grad)',
//                     WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
//                   }}>{s.num}</div>
//                   <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '4px' }}>{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Right: trait cards */}
//           <motion.div
//             initial={{ x: 60, opacity: 0 }}
//             animate={inView ? { x: 0, opacity: 1 } : {}}
//             transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
//             style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}
//           >
//             {traits.map((t, i) => (
//               <motion.div
//                 key={t.title}
//                 initial={{ y: 30, opacity: 0 }}
//                 animate={inView ? { y: 0, opacity: 1 } : {}}
//                 transition={{ delay: 0.1 * i + 0.4, duration: 0.7 }}
//                 whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(124,92,252,0.15)' }}
//                 style={{
//                   padding: '28px', borderRadius: '20px',
//                   background: 'var(--card)',
//                   border: '1px solid var(--border)',
//                   transition: 'all 0.3s ease',
//                 }}
//               >
//                 <div style={{
//                   width: 44, height: 44, borderRadius: '12px',
//                   background: 'rgba(124,92,252,0.15)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   color: 'var(--accent1)', fontSize: '20px', marginBottom: '16px',
//                 }}>
//                   {t.icon}
//                 </div>
//                 <h3 style={{
//                   fontFamily: 'var(--font-display)', fontWeight: 700,
//                   fontSize: '1rem', marginBottom: '8px',
//                 }}>{t.title}</h3>
//                 <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7 }}>{t.desc}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>

//       <style>{`
//         @media (max-width: 768px) {
//           #about .container > div { grid-template-columns: 1fr !important; gap: 48px !important; }
//         }
//       `}</style>
//     </section>
//   );
// }
// ///////////////////////////////////////////////////////////////////////////
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiLayout, FiZap, FiHeart } from 'react-icons/fi';

const traits = [
  { icon: <FiCode />, title: 'Clean Code', desc: "Toza va o'qilishi oson kod yozishga e'tibor beraman." },
  { icon: <FiLayout />, title: 'UI/UX', desc: 'Foydalanuvchi uchun qulay va chiroyli dizaynlarni sevaman.' },
  { icon: <FiZap />, title: 'Performance', desc: 'Tezkor va optimallashtirilgan web ilovalar yarataman.' },
  { icon: <FiHeart />, title: 'Ishtiyoq', desc: "Dasturlashga bo'lgan ishtiyoq meni oldinga yetaklaydi." },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" style={{ position: 'relative', overflow: 'hidden', width: '100%' }}>
      {/* Gradient blob - width va height qiymatlari max-width bilan cheqlandi, ekrandan chiqib ketmaydi */}
      <div 
        className="about-blob"
        style={{
          position: 'absolute', left: '-10%', top: '20%',
          width: '100%', height: '100%', maxWidth: '500px', maxHeight: '500px',
          borderRadius: '50%', background: 'rgba(124,92,252,0.07)', 
          filter: 'blur(100px)', pointerEvents: 'none',
        }} 
      />

      <div className="container" ref={ref} style={{ width: '100%', boxSizing: 'border-box' }}>
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', width: '100%' }}>
          
          {/* Left Side */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', maxWidth: '100%', overflowWrap: 'break-word' }}
          >
            <p className="section-label">01 — Men haqimda</p>
            <h2 className="section-title" style={{ wordBreak: 'keep-all', overflowWrap: 'break-word', hyphens: 'none' }}>
              Kod orqali<br />
              <span className="gradient-text">dunyoni o'zgartiraman</span>
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '20px', fontSize: '1rem', whiteSpace: 'normal' }}>
              Men Ozodbek Abdukaharov — Toshkentlik Junior Frontend Developer. 
              React va Tailwind CSS texnologiyalari bilan zamonaviy web ilovalar 
              yaratishga ixtisoslashganman.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '36px', fontSize: '1rem', whiteSpace: 'normal' }}>
              Har bir loyihaga ijodkorlik va professionallik bilan yondashaman. 
              Ustoz Mavlon Haqijonovdan o'rganib, o'z yo'limni shakllantirmoqdaman.
            </p>

            {/* Stats */}
            <div className="about-stats" style={{ display: 'flex', gap: '40px', width: '100%' }}>
              {[
                { num: '10+', label: 'Loyihalar' },
                { num: '1+', label: 'Yil tajriba' },
                { num: '∞', label: 'Ishtiyoq' },
              ].map((s) => (
                <div key={s.label} style={{ minWidth: '80px', flex: '1 1 auto' }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontSize: '2.5rem',
                    fontWeight: 800, background: 'var(--grad)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  }}>{s.num}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Trait Cards */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="traits-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}
          >
            {traits.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ y: 30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.1 * i + 0.4, duration: 0.7 }}
                whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(124,92,252,0.15)' }}
                style={{
                  padding: '28px', borderRadius: '20px',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s ease',
                  width: '100%',
                  boxSizing: 'border-box' /* Padding elementni tashqariga shishirmasligi uchun */
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: '12px',
                  background: 'rgba(124,92,252,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent1)', fontSize: '20px', marginBottom: '16px',
                  flexShrink: 0
                }}>
                  {t.icon}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '1rem', marginBottom: '8px',
                  wordBreak: 'keep-all'
                }}>{t.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7, whiteSpace: 'normal' }}>{t.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Responsive media so'rovlar dizaynni to'liq moslashtiradi */}
      <style>{`
        @media (max-width: 992px) {
          .about-grid { 
            grid-template-columns: 1fr !important; 
            gap: 48px !important; 
          }
        }
        @media (max-width: 550px) {
          .traits-grid { 
            grid-template-columns: 1fr !important; 
            gap: 12px !important;
          }
          .about-stats {
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 16px !important;
          }
          .about-blob {
            width: 250px !important;
            height: 250px !important;
          }
          /* Matnlar o'lchamini mobil ekranda mukammal sig'dirish */
          .section-title {
            font-size: clamp(1.8rem, 8vw, 2.4rem) !important;
          }
        }
      `}</style>
    </section>
  );
}