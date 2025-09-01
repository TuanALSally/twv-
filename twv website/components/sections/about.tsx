
'use client'

import { FloatingIcons } from "../floating-icons";
import { CheckCircle } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 relative overflow-hidden">
      <FloatingIcons />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-1 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Why Travel With Wanderlust?</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              In a world of endless options, we offer clarity and excellence. At The Wanderlust Vacations, we believe travel should be transformative, not transactional. We combine deep-rooted destination knowledge with a passion for perfection, ensuring your journey is seamless, immersive, and truly unforgettable.
            </p>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span><strong>Perfectly Tailored Itineraries:</strong> Forget cookie-cutter tours. Your journey is a masterpiece, co-created with our specialists to reflect your unique passions and pace.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span><strong>Exclusive Access & Privileges:</strong> Our global connections are your golden ticket. Enjoy private viewings, elusive reservations, and VIP treatment that elevates your experience from great to extraordinary.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <span><strong>24/7 Peace of Mind:</strong> Travel with the ultimate confidence. Our dedicated team, backed by our AI-powered assistant, provides round-the-clock support, ensuring a smooth and worry-free adventure.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
