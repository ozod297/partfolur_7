import { useEffect, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppInner() {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('/click.wav');
    audioRef.current.volume = 0.5;

    const handleClick = () => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // Cursor hover endi Cursor.jsx ichida event delegation orqali ishlaydi
  // App.jsx'da alohida hover listener KERAK EMAS — olib tashlandi

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
