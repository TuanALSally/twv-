
"use client";

import Link from 'next/link';
import { Plane } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnimatedNavLinkProps {
  href: string;
  label: string;
}

export function AnimatedNavLink({ href, label }: AnimatedNavLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'relative group inline-block overflow-hidden rounded-md px-3 py-1.5 text-sm font-medium text-foreground transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'hover:text-primary-foreground'
      )}
    >
      <span
        className="absolute left-0 top-0 h-full w-full origin-left transform bg-primary transition-transform duration-300 ease-in-out group-hover:scale-x-100 scale-x-0 z-0"
        aria-hidden="true"
      />
      
      <span className="relative z-10 flex items-center">
        <span 
          aria-hidden="true"
          className="absolute left-0 -translate-x-full transition-transform duration-500 ease-in-out group-hover:translate-x-40"
        >
          <Plane className="h-4 w-4" />
        </span>
        <span className="relative z-10">
          {label}
        </span>
      </span>
    </Link>
  );
}
