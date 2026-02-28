import Link from 'next/link';
import { Code, Mail, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left relative">
          <div className="flex items-center gap-2 md:w-1/3">
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg font-headline">Vanity Crew</span>
          </div>
          <p className="text-sm text-muted-foreground order-last md:order-none md:absolute md:left-1/2 md:-translate-x-1/2 text-center">
            &copy; {new Date().getFullYear()} Vanity Crew, IIIT Pune. All rights reserved.
          </p>
          <div className="flex items-center gap-4 md:w-1/3 md:justify-end">
            <Link href="mailto:vanitycrew@iiitp.ac.in" aria-label="Email">
              <Mail className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link href="https://www.instagram.com/vanity_crew_iiitp" target="_blank" aria-label="Instagram">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
