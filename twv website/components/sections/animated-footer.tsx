
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Twitter, Facebook, Instagram, Linkedin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../ui/button";
import { Logo } from "../logo";

gsap.registerPlugin(ScrollTrigger);

export function AnimatedFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const socialIconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    gsap.fromTo(
      footer,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom-=100px",
          toggleActions: "play none none none",
        },
      }
    );
    
    if (socialIconsRef.current) {
        gsap.fromTo(
          socialIconsRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom-=150px",
            },
          }
        );
    }
  }, []);

  return (
    <footer ref={footerRef} className="bg-muted text-muted-foreground mt-20 overflow-hidden relative">
      <div className="container py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Logo className="h-14 w-auto" />
            </Link>
            <p className="text-sm max-w-xs">
              Crafting exceptional journeys that become lifelong memories. Travel transformed.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/#packages" className="hover:text-primary transition-colors">Packages</Link></li>
              <li><Link href="/#reviews" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Destinations</h4>
            <ul className="space-y-2">
                <li><Link href="/destinations/sri-lanka" className="hover:text-primary transition-colors">Sri Lanka</Link></li>
                <li><Link href="/destinations/bali" className="hover:text-primary transition-colors">Bali</Link></li>
                <li><Link href="/destinations/maldives" className="hover:text-primary transition-colors">Maldives</Link></li>
                <li><Link href="/destinations/uae" className="hover:text-primary transition-colors">UAE</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
            <div ref={socialIconsRef} className="flex justify-center md:justify-start space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} The Wanderlust Vacations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
