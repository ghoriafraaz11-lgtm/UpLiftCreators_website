"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

interface CustomWindow extends Window {
  __lenis?: Lenis;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Instantiate Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: true,
      touchMultiplier: 2,
    });

    // Make it globally accessible for custom link scrolls
    const customWindow = window as unknown as CustomWindow;
    customWindow.__lenis = lenis;

    // Request animation frame loop
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Clean up on unmount
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      customWindow.__lenis = undefined;
    };
  }, []);

  return <>{children}</>;
}
