// import { motion } from 'framer-motion';

// export default function Footer() {
//   return (
//     <footer style={{
//       borderTop: '1px solid var(--border)', padding: '32px 0',
//       background: 'rgba(0,0,0,0.3)',
//     }}>
//       <div className="container" style={{
//         display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px',
//       }}>
//         <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
//           Ozodbek<span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.</span>
//         </div>
//         <div style={{ color: 'var(--muted)', fontSize: '13px' }}>
//           © 2025 Ozodbek Abdukaharov. Barcha huquqlar himoyalangan.
//         </div>
//         <div style={{ color: 'var(--muted)', fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center' }}>
//           React + Vite bilan yaratilgan
//           <span style={{ color: '#e85d8a' }}>♥</span>
//         </div>
//       </div>
//     </footer>
//   );
// }
// //////////////////////////////
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)', padding: '32px 0',
      background: 'rgba(0,0,0,0.3)',
    }}>
      {/* Mobil ekranda hamma narsa markazga tekislanishi uchun "footer-container" klassi berildi */}
      <div className="container footer-container" style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          Ozodbek<span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.</span>
        </div>
        <div style={{ color: 'var(--muted)', fontSize: '13px' }}>
          © 2025 Ozodbek Abdukaharov. Barcha huquqlar himoyalangan.
        </div>
        <div style={{ color: 'var(--muted)', fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center' }}>
          React + Vite bilan yaratilgan
          <span style={{ color: '#e85d8a' }}>♥</span>
        </div>
      </div>

      {/* Faqatgina kichik ekranlarda markazlashtirishni ta'minlaydigan CSS */}
      <style>{`
        @media (max-width: 640px) {
          .footer-container {
            flex-direction: column !important;
            text-align: center !important;
            justify-content: center !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </footer>
  );
}