
"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

const icons = [
  { 
    id: 'plane',
    svg: (props: any) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
      </svg>
    ),
    position: { top: '10%', left: '15%' },
    size: { width: 60, height: 60 }
  },
  { 
    id: 'passport',
    svg: (props: any) => (
       <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    position: { top: '30%', right: '10%' },
    size: { width: 50, height: 50 }
  },
  { 
    id: 'suitcase',
    svg: (props: any) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M8 18v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><rect width="16" height="10" x="4" y="8" rx="2"/>
      </svg>
    ),
    position: { bottom: '15%', left: '20%' },
    size: { width: 55, height: 55 }
  },
  { 
    id: 'camera',
    svg: (props: any) => (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>
      </svg>
    ),
    position: { bottom: '40%', right: '25%' },
    size: { width: 45, height: 45 }
  },
];

export function FloatingIcons() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        const iconElements = containerRef.current.children;
        gsap.set(iconElements, { opacity: 0, y: 20 });

        gsap.to(iconElements, {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out'
        });

        Array.from(iconElements).forEach((icon) => {
          gsap.to(icon, {
            y: `+=${gsap.utils.random(-20, 20)}`,
            x: `+=${gsap.utils.random(-15, 15)}`,
            rotation: `+=${gsap.utils.random(-10, 10)}`,
            repeat: -1,
            yoyo: true,
            duration: gsap.utils.random(3, 5),
            ease: 'sine.inOut',
            delay: gsap.utils.random(0, 2)
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full -z-10 opacity-30 dark:opacity-10">
      {icons.map(icon => {
          const IconComponent = icon.svg;
          return (
            <IconComponent 
                key={icon.id}
                className="absolute text-primary/50"
                style={{
                    ...icon.position,
                    width: icon.size.width,
                    height: icon.size.height,
                }}
            />
          )
      })}
    </div>
  );
}
