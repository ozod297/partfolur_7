// import { useRef, useState } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';

// const projects = [
//   {
//     num: '01',
//     title: 'Velta',
//     desc: 'Dori konpaina uchun web sayt',
//     tags: ['React', 'CSS', 'JavaScript'],
//     color: '#7c5cfc',
//     link: 'https://velta.uz',
//     github: '#',
//     year: '2026',
//   },
//   // {
//   //   num: '02',
//   //   title: 'Task Manager App',
//   //   desc: 'Vazifalarni boshqarish uchun qulay ilova. Drag-and-drop, kategoriyalar va local storage bilan.',
//   //   tags: ['React', 'Tailwind CSS', 'Hooks'],
//   //   color: '#e85d8a',
//   //   link: '#',
//   //   github: '#',
//   //   year: '2024',
//   // },
//   // {
//   //   num: '03',
//   //   title: 'Weather Dashboard',
//   //   desc: 'OpenWeather API bilan ishlagan ob-havo dasturi. Animatsiyalar va real-time ma\'lumotlar.',
//   //   tags: ['React', 'API', 'CSS'],
//   //   color: '#00d4ff',
//   //   link: '#',
//   //   github: '#',
//   //   year: '2025',
//   // },
//   // {
//   //   num: '04',
//   //   title: 'Portfolio Website',
//   //   desc: 'Shaxsiy portfolio — bu loyiha! Framer Motion animatsiyalari, zamonaviy dizayn va responsive.',
//   //   tags: ['React', 'Framer Motion', 'Vite'],
//   //   color: '#ff9a3c',
//   //   link: '#',
//   //   github: '#',
//   //   year: '2025',
//   // },
// ];

// function ProjectCard({ project, inView, i }) {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <motion.div
//       initial={{ y: 60, opacity: 0 }}
//       animate={inView ? { y: 0, opacity: 1 } : {}}
//       transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       data-hover
//       style={{
//         padding: '36px', borderRadius: '24px',
//         background: hovered
//           ? `linear-gradient(135deg, ${project.color}12, ${project.color}06)`
//           : 'var(--card)',
//         border: `1px solid ${hovered ? project.color + '40' : 'var(--border)'}`,
//         transition: 'all 0.4s ease',
//         transform: hovered ? 'translateY(-8px)' : 'none',
//         boxShadow: hovered ? `0 30px 80px ${project.color}20` : 'none',
//         cursor: 'pointer',
//       }}
//     >
//       {/* Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
//         <div>
//           <span style={{
//             fontFamily: 'var(--font-display)', fontSize: '11px',
//             color: project.color, letterSpacing: '3px',
//             textTransform: 'uppercase', fontWeight: 600,
//           }}>{project.num} — {project.year}</span>
//           <h3 style={{
//             fontFamily: 'var(--font-display)', fontWeight: 800,
//             fontSize: '1.4rem', marginTop: '6px',
//           }}>{project.title}</h3>
//         </div>
//         <motion.div
//           animate={{ rotate: hovered ? 45 : 0 }}
//           style={{
//             width: 44, height: 44, borderRadius: '12px',
//             background: `${project.color}20`,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             color: project.color, fontSize: '20px', flexShrink: 0,
//           }}
//         >
//           <FiArrowUpRight />
//         </motion.div>
//       </div>

//       <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '14px', marginBottom: '24px' }}>
//         {project.desc}
//       </p>

//       {/* Tags */}
//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
//         {project.tags.map(tag => (
//           <span key={tag} style={{
//             padding: '5px 14px', borderRadius: '100px',
//             background: `${project.color}15`,
//             border: `1px solid ${project.color}30`,
//             fontSize: '12px', fontWeight: 600, color: project.color,
//             fontFamily: 'var(--font-display)',
//           }}>{tag}</span>
//         ))}
//       </div>

//       {/* Links */}
//       <div style={{ display: 'flex', gap: '16px' }}>
//         <a href={project.github} style={{
//           display: 'flex', alignItems: 'center', gap: '6px',
//           color: 'var(--muted)', textDecoration: 'none', fontSize: '13px',
//           transition: 'color 0.3s',
//         }}
//           onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
//           onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
//         >
//           <FiGithub size={15} /> GitHub
//         </a>
//         <a href={project.link} style={{
//           display: 'flex', alignItems: 'center', gap: '6px',
//           color: 'var(--muted)', textDecoration: 'none', fontSize: '13px',
//           transition: 'color 0.3s',
//         }}
//           onMouseEnter={e => e.currentTarget.style.color = project.color}
//           onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
//         >
//           <FiExternalLink size={15} /> Live Demo
//         </a>
//       </div>
//     </motion.div>
//   );
// }

// export default function Projects() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: '-100px' });

//   return (
//     <section id="projects" style={{ position: 'relative' }}>
//       <div style={{
//         position: 'absolute', left: '30%', top: '10%',
//         width: 500, height: 500, borderRadius: '50%',
//         background: 'rgba(0,212,255,0.05)', filter: 'blur(100px)',
//         pointerEvents: 'none',
//       }} />

//       <div className="container" ref={ref}>
//         <motion.div
//           initial={{ y: 40, opacity: 0 }}
//           animate={inView ? { y: 0, opacity: 1 } : {}}
//           style={{ marginBottom: '64px' }}
//         >
//           <p className="section-label">03 — Loyihalar</p>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
//             <h2 className="section-title" style={{ marginBottom: 0 }}>
//               Mening<br />
//               <span className="gradient-text">ishlarim</span>
//             </h2>
//             <p style={{ maxWidth: 320, color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8 }}>
//               Har bir loyiha — yangi tajriba va o'sish imkoniyati.
//             </p>
//           </div>
//         </motion.div>

//         <div style={{
//           display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px',
//         }}>
//           {projects.map((p, i) => (
//             <ProjectCard key={p.num} project={p} inView={inView} i={i} />
//           ))}
//         </div>
//       </div>

//       <style>{`
//         @media (max-width: 768px) {
//           #projects .container > div:last-child { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </section>
//   );
// }
// //////////////////////////////////////
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    num: '01',
    title: 'Velta',
    desc: 'Dori kompaniyasi uchun mukammal web sayt',
    tags: ['React', 'CSS', 'JavaScript'],
    color: '#ffffff',
    link: 'https://velta.uz',
    github: '#',
    year: '2026',
  },
  {
    num: '02',
    title: 'TechZone',
    desc: 'Konpiyeta sotuv sayti',
    tags: ['React', 'Tailwind CSS', 'JavaScript'],
    color: '#ffffff',
    link:'https://tech-zone-six.vercel.app/#',
    github: '#',
    year: '2024',
  },
];

function ProjectCard({ project, inView, i }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
      style={{
        padding: '36px', borderRadius: '24px',
        background: hovered
          ? `linear-gradient(135deg, ${project.color}12, ${project.color}06)`
          : 'var(--card)',
        border: `1px solid ${hovered ? project.color + '40' : 'var(--border)'}`,
        transition: 'all 0.4s ease',
        transform: hovered ? 'translateY(-8px)' : 'none',
        boxShadow: hovered ? `0 30px 80px ${project.color}20` : 'none',
        cursor: 'pointer',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '11px',
            color: project.color, letterSpacing: '3px',
            textTransform: 'uppercase', fontWeight: 600,
          }}>{project.num} — {project.year}</span>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: '1.4rem', marginTop: '6px',
          }}>{project.title}</h3>
        </div>
        <motion.div
          animate={{ rotate: hovered ? 45 : 0 }}
          style={{
            width: 44, height: 44, borderRadius: '12px',
            background: `${project.color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: project.color, fontSize: '20px', flexShrink: 0,
          }}
        >
          <FiArrowUpRight />
        </motion.div>
      </div>

      <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '14px', marginBottom: '24px' }}>
        {project.desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            padding: '5px 14px', borderRadius: '100px',
            background: `${project.color}15`,
            border: `1px solid ${project.color}30`,
            fontSize: '12px', fontWeight: 600, color: project.color,
            fontFamily: 'var(--font-display)',
          }} id="project-tag">{tag}</span>
        ))}
      </div>

      {/* Links - Havolalar yangi oynada ochilishi uchun target qo'shildi */}
      <div style={{ display: 'flex', gap: '16px' }}>
        <a href={project.github} target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          color: 'var(--muted)', textDecoration: 'none', fontSize: '13px',
          transition: 'color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
        >
          <FiGithub size={15} /> GitHub
        </a>
        <a href={project.link} target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          color: 'var(--muted)', textDecoration: 'none', fontSize: '13px',
          transition: 'color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.color = project.color}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
        >
          <FiExternalLink size={15} /> Live Demo
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background decoration blob */}
      <div className="projects-blob" style={{
        position: 'absolute', left: '30%', top: '10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'rgba(0,212,255,0.05)', filter: 'blur(100px)',
        pointerEvents: 'none',
      }} />

      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          style={{ marginBottom: '64px' }}
        >
          <p className="section-label">03 — Loyihalar</p>
          {/* Mobil ekranda tartib buzilmasligi uchun sarlavha wrapperiga "projects-header" klassi berildi */}
          <div className="projects-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Mening<br />
              <span className="gradient-text">ishlarim</span>
            </h2>
            <p style={{ maxWidth: 320, color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8 }}>
              Har bir loyiha — yangi tajriba va o'sish imkoniyati.
            </p>
          </div>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px',
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.num} project={p} inView={inView} i={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .container > div:last-child { grid-template-columns: 1fr !important; }
          .projects-header { 
            flex-direction: column !important; 
            align-items: flex-start !important; 
            gap: 16px !important; 
          }
        }
        @media (max-width: 480px) {
          .projects-blob {
            width: 300px !important;
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
}