import { useEffect, useRef, useState } from 'react';

// Cursor-following targeting reticle. Hidden on touch devices.
export function useReticle(active) {
  const ref = useRef(null);
  const [isTouch] = useState(() => window.matchMedia('(pointer: coarse)').matches);

  useEffect(() => {
    if (!active || isTouch) return undefined;
    const onMove = (e) => {
      const el = ref.current;
      if (el) el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [active, isTouch]);

  return { ref, visible: active && !isTouch };
}
