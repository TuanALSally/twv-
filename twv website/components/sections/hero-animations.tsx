"use client";

import { useEffect, useRef } from "react";

export function HeroAnimations() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing animations or elements
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    return () => {
      // Cleanup on unmount
      if (container) {
        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0" />;
}
