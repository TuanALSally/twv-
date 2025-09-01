
"use client";

import { AnimatedCTAButton } from "@/components/animated-cta-button";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Hero() {
  const headlineRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(headlineRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(textRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .fromTo(buttonRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.5");
  }, []);

  return (
    <section id="home" className="relative h-[90vh] w-full overflow-hidden">
      <video
        src="https://videos.pexels.com/video-files/3254013/3254013-hd_1920_1080_25fps.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/50 z-0"></div>
      <div className="container relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <div className="bg-black/20 p-8 rounded-lg">
          <h1 ref={headlineRef} className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline uppercase">
            Journeys Beyond the Ordinary
          </h1>
          <p ref={textRef} className="mt-6 max-w-2xl text-lg sm:text-xl text-white/90">
            We don't just plan trips; we craft experiences. Discover a world of personalized adventures, designed exclusively for you.
          </p>
          <div ref={buttonRef} className="mt-8">
            <AnimatedCTAButton />
          </div>
        </div>
      </div>
    </section>
  );
}
