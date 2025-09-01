
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Logo({ className }: { className?: string }) {
  const logoRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const logo = logoRef.current;
    if (logo) {
      const wPath = logo.querySelector("#w-path");
      const greyPath = logo.querySelector("#grey-path");
      const texts = logo.querySelectorAll("text");

      gsap.set([wPath, greyPath, ...texts], { autoAlpha: 0 });

      const tl = gsap.timeline();
      tl.fromTo(
        [wPath, greyPath],
        {  x: -20 },
        {  x: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out", stagger: 0.1 }
      ).fromTo(
        texts,
        { y: 10 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out", stagger: 0.1 },
        "-=0.4"
      );
    }
  }, []);

  return (
    <svg
      ref={logoRef}
      className={className}
      width="400"
      height="80"
      viewBox="0 0 400 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        id="w-path"
        d="M2.5 0V80H21.25L43.75 35L65.75 80H85V0H65.75L43.75 45L21.25 0H2.5Z"
        fill="#b81f71"
      />
      <path
        id="grey-path"
        d="M54.5 54.5L43.75 72.5L33 54.5L43.75 35L54.5 54.5Z"
        fill="#808080"
      />
      <text
        style={{ whiteSpace: "pre" }}
        fontFamily="Inter"
        fontSize="16"
        fontWeight="300"
        fill="hsl(var(--foreground))"
        x="105"
        y="20"
      >
        THE
      </text>
      <text
        style={{ whiteSpace: "pre" }}
        fontFamily="Inter"
        fontSize="24"
        fontWeight="300"
        fill="hsl(var(--foreground))"
        x="105"
        y="45"
      >
        WANDERLUST
      </text>
      <text
        style={{ whiteSpace: "pre" }}
        fontFamily="Inter"
        fontSize="24"
        fontWeight="300"
        fill="hsl(var(--foreground))"
        x="105"
        y="70"
      >
        VACATIONS
      </text>
    </svg>
  );
}
