import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  bagPulseKey: number;
}

const MOBILE_NAV_LINKS = [
  { href: '#lookbook', label: 'Lookbook 01 — 07' },
  { href: '#the-rail', label: 'The Rail' },
  { href: '#section-01', label: 'Edition 01 · Liquid Atelier' },
  { href: '#section-02', label: 'Edition 02 · Kinetic Shutter' },
  { href: '#section-03', label: 'Edition 03 · Orbital Prism' },
  { href: '#section-04', label: 'Edition 04 · Metropolitan' },
  { href: '#section-05', label: 'Edition 05 · Botanical Silk' },
  { href: '#archive', label: 'Maison BRAVELYN' },
];

export function Header({ bagCount, onOpenBag, bagPulseKey }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#F4F3EF]/88 backdrop-blur-md border-b border-[#DCD9D0]/60 md:border-b-0">
      <div className="max-w-[1440px] mx-auto h-14 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#lookbook"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="BRAVELYN Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <img
            src="/src/assets/images/bravelyn-logo.png"
            alt="BRAVELYN"
            loading="eager"
            decoding="sync"
            className="h-5 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Minimal Single-line Editorial Nav (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase text-[#76736C]"
        >
          <a
            href="#lookbook"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Lookbook
          </a>
          <a
            href="#the-rail"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            The Rail
          </a>
          <a
            href="#section-01"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Editions
          </a>
          <a
            href="#archive"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            Maison
          </a>
        </nav>

        {/* Zone 3: Bag Trigger + Mobile Navigation Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBag();
            }}
            key={bagPulseKey}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex items-center gap-2 min-h-[40px] px-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#141413] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B81D24]"
          >
            <span>BAG</span>
            <span
              className={`tabular-nums inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[10px] font-semibold transition-colors ${
                bagCount > 0
                  ? 'bg-[#B81D24] text-white'
                  : 'border border-[#CFCBC2] text-[#141413]'
              }`}
            >
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D4D0C8] bg-[#F4F3EF] text-[#141413] hover:bg-[#EAE8E2] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F4F3EF] border-t border-[#DCD9D0] border-b border-[#D4D0C8] px-4 py-4 shadow-lg"
        >
          <ul className="grid grid-cols-1 divide-y divide-[#E4E1D8]">
            {MOBILE_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] hover:text-[#B81D24] transition-colors"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-[#76736C]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
