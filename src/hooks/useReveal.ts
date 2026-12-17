import { useEffect, useRef, useState } from 'react';

interface UseRevealResult {
  ref: React.RefObject<HTMLDivElement>;
  visible: boolean;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.15): UseRevealResult {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref: ref as React.RefObject<HTMLDivElement>, visible };
}
