import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const followerPos = useRef({ x: -100, y: -100 });
  const raf = useRef(null);
  const isHover = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    // Mouse harakatini kuzatish
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.style.opacity = '1';
      follower.style.opacity = '1';
    };

    // Smooth follower animatsiyasi
    const animate = () => {
      followerPos.current.x += (pos.current.x - followerPos.current.x) * 0.12;
      followerPos.current.y += (pos.current.y - followerPos.current.y) * 0.12;
      follower.style.left = followerPos.current.x + 'px';
      follower.style.top = followerPos.current.y + 'px';
      raf.current = requestAnimationFrame(animate);
    };

    // Event delegation — yangi elementlar qo'shilsa ham ishlaydi
    // Har bir element uchun alohida listener emas, document'da bitta
    const onMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-hover]');
      if (target && !isHover.current) {
        isHover.current = true;
        cursor.classList.add('hover');
        follower.classList.add('hover');
      }
    };

    const onMouseOut = (e) => {
      const target = e.target.closest('a, button, [data-hover]');
      if (target) {
        // Hali ham hover elementning ichidami tekshirish
        const related = e.relatedTarget;
        if (!related || !target.contains(related)) {
          isHover.current = false;
          cursor.classList.remove('hover');
          follower.classList.remove('hover');
        }
      }
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div
        id="cursor"
        ref={cursorRef}
        style={{ opacity: 0 }}
      />
      <div
        id="cursor-follower"
        ref={followerRef}
        style={{ opacity: 0 }}
      />
      <style>{`
        @media (pointer: coarse), (hover: none) {
          #cursor, #cursor-follower {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
