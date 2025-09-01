
'use client'

import { Marquee } from "@/components/marquee";
import { PackageVideoCard } from "../package-video-card";
import type { Package } from "@/lib/packages";

export function Packages({ packages }: { packages: Package[] }) {

  if (!packages || packages.length === 0) {
    return null; // Or a loading skeleton
  }

  return (
    <section id="packages" className="py-20 sm:py-32 bg-secondary/50 overflow-hidden">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Curated Journeys, Unforgettable Stories</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Each of our packages is more than a destination—it's a meticulously crafted narrative waiting to unfold. Explore our signature collections, designed to immerse you in the heart of culture, adventure, and luxury.
          </p>
        </div>
      </div>
       <div className="mt-12 w-full">
          <Marquee pauseOnHover className="[--duration:120s]" direction="right-to-left" repeat={7}>
            {packages.map((pkg) => (
              <PackageVideoCard
                key={pkg.id}
                {...pkg}
                className="w-80 mx-4"
              />
            ))}
          </Marquee>
        </div>
    </section>
  );
}
