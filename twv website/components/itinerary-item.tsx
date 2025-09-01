
"use client";

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

type ItineraryDay = {
  day: number;
  title: string;
  description: string;
  points: { value: string }[];
};

interface ItineraryItemProps {
  day: ItineraryDay;
  index: number;
}

export function ItineraryItem({ day, index }: ItineraryItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className={cn(
        'transition-all duration-700 ease-in-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
        <div className="flex gap-6 items-start">
            <div className="flex flex-col items-center flex-shrink-0 z-10">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {day.day}
                </div>
            </div>
            <div className="bg-black/40 p-4 rounded-lg backdrop-blur-sm w-full">
               <Accordion type="single" collapsible>
                  <AccordionItem value={`item-${day.day}`} className="border-b-0">
                     <AccordionTrigger className="text-xl font-bold text-primary hover:no-underline py-2">
                        {day.title}
                     </AccordionTrigger>
                     <AccordionContent>
                        <p className="mt-2 text-white/90">{day.description}</p>
                        <ul className="mt-4 space-y-2 list-disc pl-5 text-white/80">
                           {day.points.map((point, i) => (
                              <li key={i}>{point.value}</li>
                           ))}
                        </ul>
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>
      </div>
    </div>
  );
}
