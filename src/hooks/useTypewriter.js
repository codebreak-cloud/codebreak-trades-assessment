import { useEffect, useRef, useState } from 'react';

// Types `text` out at `speedMs` per character whenever `text` changes.
export function useTypewriter(text, speedMs = 26) {
  const [typed, setTyped] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    clearInterval(timerRef.current);
    setTyped('');
    if (!text) return undefined;
    let i = 0;
    timerRef.current = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(timerRef.current);
    }, speedMs);
    return () => clearInterval(timerRef.current);
  }, [text, speedMs]);

  return typed;
}
