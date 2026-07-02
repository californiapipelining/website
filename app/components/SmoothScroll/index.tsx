"use client";
import { ReactNode, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';

const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (lenis.current) {
      lenis.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  useEffect(() => {
    lenis.current = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.9,
      gestureOrientation: 'vertical',
    });

    function raf(time: number) {
      lenis.current?.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
