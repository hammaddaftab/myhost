import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { uiStrings } from '../content';

interface NavbarProps {
  onOpenBooking: (mode?: 'calendar' | 'form') => void;
  onOpenFreeFiveModal?: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { navbar } = uiStrings;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 shadow-elevation-1 py-2'
          : 'bg-surface/80 backdrop-blur-sm border-b border-outline-variant/30 py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a 
            href="/" 
            aria-label={navbar.homeAriaLabel} 
            className="inline-flex items-center gap-2.5 text-xl sm:text-[1.5rem] font-(family-name:--font-serif-display) font-bold text-on-surface select-none tracking-tight [font-variation-settings:'opsz'_28,'wght'_700] hover:opacity-90 transition-opacity"
          >
            <img
              src="/assets/logo.svg"
              alt=""
              aria-hidden="true"
              className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 object-contain"
            />
            <span>
              {navbar.brandPrefix}<span className="text-primary">{navbar.brandSuffix}</span>
            </span>
          </a>

          <button
            onClick={() => onOpenBooking('calendar')}
            className="group inline-flex items-center justify-center gap-2 px-4 py-[10px] rounded-xl text-xs sm:text-sm font-semibold bg-primary text-on-primary hover:bg-primary/90 transition-all duration-200 active:scale-95"
          >
            <Calendar className="w-4 h-4 text-on-primary" />
            <span>{navbar.bookAudit}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
