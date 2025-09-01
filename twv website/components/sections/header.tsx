
"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "../logo";

const navLinks = [
  { href: "/#destinations", label: "Destinations" },
  { href: "/#packages", label: "Packages" },
  { href: "/#about", label: "About Us" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Use a consistent base path for hash links on the homepage
  const getNavLink = (href: string) => {
    if (href.startsWith('/#')) {
        if (typeof window !== 'undefined' && window.location.pathname !== '/') {
          return `/${href}`;
        }
        return href;
    }
    return href;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-12 w-auto" />
        </Link>
        
        <nav className="hidden flex-1 md:flex items-center justify-center space-x-2 text-sm font-medium">
          {navLinks.map((link) => (
             <Link 
                key={link.href} 
                href={getNavLink(link.href)} 
                className="px-3 py-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {link.label}
              </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end space-x-2 md:flex-grow-0 flex-1">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/#packages">Book Now</Link>
          </Button>

          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background/90 text-foreground">
              <div className="flex flex-col h-full">
                <div className="flex items-center space-x-2 mb-8">
                  <Logo className="h-12 w-auto" />
                </div>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={getNavLink(link.href)}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-lg transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Button asChild className="mt-auto">
                    <Link href="/#packages" onClick={() => setIsMenuOpen(false)}>Book Now</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
