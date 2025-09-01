
'use client';

import { Marquee } from '../marquee';
import { PackageVideoCard } from '../package-video-card';
import { ExpandableText } from '../expandable-text';
import type { Package } from '@/lib/packages';
import { cn } from '@/lib/utils';

type Destination = {
  id: string;
  name: string;
  description: string;
  videoUrl: string;
}

interface DestinationSpotlightProps {
  destination: Destination;
  packages: Package[];
  reverseLayout?: boolean;
}

export function DestinationSpotlight({ destination, packages, reverseLayout = false }: DestinationSpotlightProps) {
  return (
    <section className="py-20 sm:py-24 bg-background overflow-hidden border-b">
        <div 
            className="container"
        >
            <div className={cn(
                "grid lg:grid-cols-2 gap-12 items-center",
                reverseLayout && "lg:grid-flow-col-dense"
            )}>
                <div className={cn("max-w-lg", reverseLayout && "lg:col-start-2")}>
                    <h3 className="text-3xl font-bold font-headline">{destination.name}</h3>
                    <ExpandableText text={destination.description} />
                </div>
                <div className={cn(
                    "rounded-lg overflow-hidden shadow-xl aspect-video",
                    reverseLayout && "lg:col-start-1"
                )}>
                    <video
                        key={destination.videoUrl}
                        src={destination.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <div className="mt-16">
                <h4 className="text-2xl font-bold text-center mb-2">Popular Packages in {destination.name}</h4>
                {packages.length > 0 ? (
                    <Marquee pauseOnHover className="[--duration:90s] [--gap:1rem]" direction="right-to-left" repeat={7}>
                        {packages.map((pkg) => (
                            <PackageVideoCard
                            key={pkg.id}
                            {...pkg}
                            className="w-80 mx-4"
                            />
                        ))}
                    </Marquee>
                ) : (
                    <p className="text-center text-muted-foreground">No packages currently available for this destination.</p>
                )}
            </div>
        </div>
    </section>
  );
}
