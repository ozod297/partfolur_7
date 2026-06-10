// import { useRef, useState } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { FiMail, FiGithub, FiLinkedin, FiSend, FiMessageCircle } from 'react-icons/fi';

// const socials = [
//   { icon: <FiGithub />, label: 'GitHub', href: 'https://github.com', value: 'https://github.com/ozod297' },
//   // { icon: <FiLinkedin />, label: 'LinkedIn', href: 'https://linkedin.com', value: 'linkedin.com/in/ozodbek' },
//   { icon: <FiMail />, label: 'Email', href: 'mailto:ozod20932981@gmail.com', value: 'ozod20932981@gmail.com' },
//   { icon: <FiMessageCircle />, label: 'Telegram', href: 'https://t.me', value: '@lord_as_09' },
// ];

// export default function Contact() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: '-100px' });
//   const [form, setForm] = useState({ name: '', email: '', message: '' });
//   const [sent, setSent] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSent(true);
//     setTimeout(() => setSent(false), 3000);
//   };

//   return (
//     <section id="contact" style={{ position: 'relative', paddingBottom: '60px' }}>
//       <div style={{
//         position: 'absolute', right: '20%', bottom: '20%',
//         width: 400, height: 400, borderRadius: '50%',
//         background: 'rgba(124,92,252,0.08)', filter: 'blur(80px)',
//         pointerEvents: 'none',
//       }} />

//       <div className="container" ref={ref}>
//         <motion.div
//           initial={{ y: 40, opacity: 0 }}
//           animate={inView ? { y: 0, opacity: 1 } : {}}
//           style={{ textAlign: 'center', marginBottom: '64px' }}
//         >
//           <p className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>04 — Aloqa</p>
//           <h2 className="section-title" style={{ textAlign: 'center' }}>
//             Keling<br />
//             <span className="gradient-text">suhbatlashaylik!</span>
//           </h2>
//           <p style={{ color: 'var(--muted)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>
//             Yangi loyiha, hamkorlik yoki shunchaki salom aytmoqchimisiz? 
//             Doim ochiqman!
//           </p>
//         </motion.div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
//           {/* Left: form */}
//           <motion.div
//             initial={{ x: -40, opacity: 0 }}
//             animate={inView ? { x: 0, opacity: 1 } : {}}
//             transition={{ delay: 0.2, duration: 0.8 }}
//           >
//             <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               {[
//                 { name: 'name', placeholder: 'Ismingiz', type: 'text' },
//                 { name: 'email', placeholder: 'Email manzilingiz', type: 'email' },
//               ].map((f) => (
//                 <input
//                   key={f.name}
//                   type={f.type}
//                   placeholder={f.placeholder}
//                   required
//                   value={form[f.name]}
//                   onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
//                   style={{
//                     padding: '16px 20px', borderRadius: '14px',
//                     background: 'rgba(255,255,255,0.05)',
//                     border: '1px solid var(--border)',
//                     color: 'var(--text)', outline: 'none',
//                     fontSize: '15px', fontFamily: 'var(--font-body)',
//                     transition: 'border-color 0.3s',
//                   }}
//                   onFocus={e => e.target.style.borderColor = 'var(--accent1)'}
//                   onBlur={e => e.target.style.borderColor = 'var(--border)'}
//                 />
//               ))}
//               <textarea
//                 placeholder="Xabaringiz..."
//                 required
//                 rows={5}
//                 value={form.message}
//                 onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
//                 style={{
//                   padding: '16px 20px', borderRadius: '14px',
//                   background: 'rgba(255,255,255,0.05)',
//                   border: '1px solid var(--border)',
//                   color: 'var(--text)', outline: 'none',
//                   fontSize: '15px', fontFamily: 'var(--font-body)',
//                   resize: 'vertical', transition: 'border-color 0.3s',
//                 }}
//                 onFocus={e => e.target.style.borderColor = 'var(--accent1)'}
//                 onBlur={e => e.target.style.borderColor = 'var(--border)'}
//               />
//               <motion.button
//                 type="submit"
//                 whileHover={{ scale: 1.03 }}
//                 whileTap={{ scale: 0.97 }}
//                 style={{
//                   padding: '16px', borderRadius: '14px',
//                   background: sent ? '#22c55e' : 'var(--grad)',
//                   border: 'none', color: '#fff',
//                   fontFamily: 'var(--font-display)', fontWeight: 700,
//                   fontSize: '15px', display: 'flex', alignItems: 'center',
//                   justifyContent: 'center', gap: '10px',
//                   boxShadow: '0 10px 40px rgba(124,92,252,0.3)',
//                   transition: 'background 0.4s',
//                 }}
//               >
//                 {sent ? '✓ Yuborildi!' : <><FiSend /> Yuborish</>}
//               </motion.button>
//             </form>
//           </motion.div>

//           {/* Right: socials */}
//           <motion.div
//             initial={{ x: 40, opacity: 0 }}
//             animate={inView ? { x: 0, opacity: 1 } : {}}
//             transition={{ delay: 0.3, duration: 0.8 }}
//             style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}
//           >
//             <div style={{
//               padding: '32px', borderRadius: '20px',
//               background: 'linear-gradient(135deg, rgba(124,92,252,0.1), rgba(232,93,138,0.06))',
//               border: '1px solid var(--border)', marginBottom: '24px',
//             }}>
//               <h3 style={{
//                 fontFamily: 'var(--font-display)', fontWeight: 800,
//                 fontSize: '1.2rem', marginBottom: '12px',
//               }}>Ishlashga tayyorman!</h3>
//               <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8 }}>
//                 Qiziqarli loyihalar va hamkorlik uchun murojaat qiling. 
//                 Tez javob qaytaraman.
//               </p>
//               <div style={{
//                 marginTop: '20px', display: 'inline-flex', alignItems: 'center', gap: '8px',
//                 padding: '8px 16px', borderRadius: '100px',
//                 background: 'rgba(34,197,94,0.1)',
//                 border: '1px solid rgba(34,197,94,0.3)',
//               }}>
//                 <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
//                 <span style={{ fontSize: '12px', color: '#22c55e', fontWeight: 600 }}>Hozir faol</span>
//               </div>
//             </div>

//             {socials.map((s, i) => (
//               <motion.a
//                 key={s.label}
//                 href={s.href}
//                 target="_blank"
//                 rel="noreferrer"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={inView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ delay: i * 0.1 + 0.5 }}
//                 whileHover={{ x: 6 }}
//                 data-hover
//                 style={{
//                   display: 'flex', alignItems: 'center', gap: '16px',
//                   padding: '18px 20px', borderRadius: '14px',
//                   background: 'var(--card)', border: '1px solid var(--border)',
//                   textDecoration: 'none', color: 'var(--text)',
//                   transition: 'border-color 0.3s, background 0.3s',
//                 }}
//                 onMouseEnter={e => {
//                   e.currentTarget.style.borderColor = 'var(--accent1)';
//                   e.currentTarget.style.background = 'rgba(124,92,252,0.08)';
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.borderColor = 'var(--border)';
//                   e.currentTarget.style.background = 'var(--card)';
//                 }}
//               >
//                 <span style={{
//                   width: 40, height: 40, borderRadius: '10px',
//                   background: 'rgba(124,92,252,0.15)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   color: 'var(--accent1)', fontSize: '18px',
//                 }}>{s.icon}</span>
//                 <div>
//                   <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px' }}>{s.label}</div>
//                   <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{s.value}</div>
//                 </div>
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </div>

//       <style>{`
//         @media (max-width: 768px) {
//           #contact .container > div:last-child { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </section>
//   );
// }

// //////////////////////

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiMessageCircle } from 'react-icons/fi';

const socials = [
  { icon: <FiGithub />, label: 'GitHub', href: 'https://github.com', value: 'https://github.com/ozod297' },
  // { icon: <FiLinkedin />, label: 'LinkedIn', href: 'https://linkedin.com', value: 'linkedin.com/in/ozodbek' },
  { icon: <FiMail />, label: 'Email', href: 'mailto:ozod20932981@gmail.com', value: 'ozod20932981@gmail.com' },
  { icon: <FiMessageCircle />, label: 'Telegram', href: 'https://t.me/lord_as_09', value: '@lord_as_09' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // TELEGRAM BOT MA'LUMOTLARINGIZNI SHU YERGA YOZING:
  const TELEGRAM_BOT_TOKEN = "8913027438:AAEu5atOdPsDF_zbuabsuM-RnBoo0lLLSh0";
  const TELEGRAM_CHAT_ID = "5815558533";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const telegramMessage = `
🔔 *Yangi xabar portfoliodan!*

👤 *Ism:* ${form.name}
📧 *Email:* ${form.email}
📞 *Telefon:* ${form.phone}
💬 *Xabar:* ${form.message}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: telegramMessage,
          parse_mode: 'Markdown',
        }),
      });

      if (response.ok) {
        setSent(true);
        setForm({ name: '', email: '', phone: '', message: '' }); 
        setTimeout(() => setSent(false), 3000);
      } else {
        alert("Xabar yuborishda xatolik yuz berdi. Qayta urinib ko'ring.");
      }
    } catch (error) {
      console.error("Telegram API xatosi:", error);
      alert("Tarmoq xatosi yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ position: 'relative', paddingBottom: '60px' }}>
      <div style={{
        position: 'absolute', right: '20%', bottom: '20%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'rgba(124,92,252,0.08)', filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <p className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>04 — Aloqa</p>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Keling<br />
            <span className="gradient-text">suhbatlashaylik!</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8 }}>
            Yangi loyiha, hamkorlik yoki shunchaki salom aytmoqchimisiz? 
            Doim ochiqman!
          </p>
        </motion.div>

        {/* Responsive boshqaruvi uchun "contact-main-grid" klassi qo'shildi, inline-stillar o'zgarishsiz qoldi */}
        <div className="contact-main-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
          {/* Left: form */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { name: 'name', placeholder: 'Ismingiz', type: 'text' },
                { name: 'email', placeholder: 'Email manzilingiz', type: 'email' },
                { name: 'phone', placeholder: 'Telefon raqamingiz', type: 'tel' },
              ].map((f) => (
                <input
                  key={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  required
                  value={form[f.name]}
                  onChange={e => {
                    let val = e.target.value;
                    if (f.name === 'phone') {
                      val = val.replace(/[^0-9+]/g, '');
                    }
                    setForm(p => ({ ...p, [f.name]: val }));
                  }}
                  style={{
                    padding: '16px 20px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)', outline: 'none',
                    fontSize: '15px', fontFamily: 'var(--font-body)',
                    transition: 'border-color 0.3s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent1)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              ))}
              <textarea
                placeholder="Xabaringiz..."
                required
                rows={5}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                style={{
                  padding: '16px 20px', borderRadius: '14px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)', outline: 'none',
                  fontSize: '15px', fontFamily: 'var(--font-body)',
                  resize: 'vertical', transition: 'border-color 0.3s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent1)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '16px', borderRadius: '14px',
                  background: sent ? '#22c55e' : 'var(--grad)',
                  border: 'none', color: '#fff',
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '15px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: '10px',
                  boxShadow: '0 10px 40px rgba(124,92,252,0.3)',
                  transition: 'background 0.4s',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1
                }}
              >
                {sent ? '✓ Yuborildi!' : loading ? 'Yuborilmoqda...' : <><FiSend /> Yuborish</>}
              </motion.button>
            </form>
          </motion.div>

          {/* Right: socials */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}
          >
            <div style={{
              padding: '32px', borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(124,92,252,0.1), rgba(232,93,138,0.06))',
              border: '1px solid var(--border)', marginBottom: '24px',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: '1.2rem', marginBottom: '12px',
              }}>Ishlashga tayyorman!</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8 }}>
                Qiziqarli loyihalar va hamkorlik uchun murojaat qiling. 
                Tez javob qaytaraman.
              </p>
              <div style={{
                marginTop: '20px', display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '8px 16px', borderRadius: '100px',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                <span style={{ fontSize: '12px', color: '#22c55e', fontWeight: 600 }}>Hozir faol</span>
              </div>
            </div>

            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ x: 6 }}
                data-hover
                className="social-item-link"
                style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '18px 20px', borderRadius: '14px',
                  background: 'var(--card)', border: '1px solid var(--border)',
                  textDecoration: 'none', color: 'var(--text)',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent1)';
                  e.currentTarget.style.background = 'rgba(124,92,252,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.background = 'var(--card)';
                }}
              >
                <span style={{
                  width: 40, height: 40, borderRadius: '10px',
                  background: 'rgba(124,92,252,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent1)', fontSize: '18px',
                  flexShrink: 0 // Mobil ekranda ikonka dumalog'i siqilib tuxumsimon bo'lib qolmasligi uchun
                }}>{s.icon}</span>
                {/* Uzun matnlar (masalan email) mobil ekranda chetdan chiqib ketmasligi uchun xavfsiz blok */}
                <div style={{ overflow: 'hidden', minWidth: 0, flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px' }}>{s.label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Faqatgina joylashuvni responsive qiluvchi CSS */}
      <style>{`
        @media (max-width: 992px) {
          .contact-main-grid { 
            grid-template-columns: 1fr !important; 
            gap: 40px !important; 
          }
        }
        @media (max-width: 480px) {
          .section-title {
            font-size: 2rem !important;
          }
          /* Kichik telefonlarda havola kartasining ichki chekka masofasini (padding) biroz moslash */
          .social-item-link {
            padding: 14px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}