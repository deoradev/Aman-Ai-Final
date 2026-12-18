import React, { useEffect, useRef, useState } from 'react';

/** Scroll-reveal wrapper: fades/rises children in when they enter the viewport. */
const Reveal: React.FC<{ children: React.ReactNode; delay?: 0 | 1 | 2 | 3; className?: string }> = ({ children, delay = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`aman-reveal ${delay ? `aman-reveal-d${delay}` : ''} ${inView ? 'aman-in' : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Reveal;
