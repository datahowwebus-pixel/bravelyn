import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowRight, Check } from 'lucide-react';

export function AtelierFooter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer
      id="archive"
      className="w-full bg-[#141413] text-[#F4F3EF] border-t border-[#2E2D29]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16 pb-8 sm:pb-10">
        {/* Top Maison Brand & Private Invitation Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-14 border-b border-white/15">
          <div className="lg:col-span-6 space-y-5">
            <img
              src="/src/assets/images/bravelyn-logo-ivory.png"
              alt="BRAVELYN"
              loading="eager"
              decoding="sync"
              className="h-9 sm:h-11 w-auto object-contain"
            />
            <p className="text-sm sm:text-[15px] text-[#C8C3B8] max-w-lg leading-relaxed">
              Architectural European outerwear, Italian brushed cashmere, drum-dyed Spanish
              nappa, and 22-momme mulberry silk tailoring crafted in numbered seasonal
              editions.
            </p>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A958B]">
              Madrid Atelier · Milan Showroom · London Mayfair
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-12 flex flex-col justify-between">
            <div className="space-y-2 mb-5">
              <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A958B]">
                Maison BRAVELYN · Private Invitation
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F4F3EF]">
                Receive seasonal lookbook previews &amp; private showroom appointments.
              </h3>
            </div>

            {submitted ? (
              <div className="flex items-center gap-3 py-3.5 px-4 border border-[#3E3C37] bg-[#1C1B19] text-xs tracking-[0.06em] text-[#F4F3EF]">
                <Check className="w-4 h-4 text-[#B81D24] shrink-0" />
                <span>
                  Thank you — your Private Invitation to BRAVELYN Autumn / Winter 2026 has
                  been registered.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3"
              >
                <label htmlFor="bravelyn-invitation-email" className="sr-only">
                  Email address for BRAVELYN Private Invitation
                </label>
                <input
                  id="bravelyn-invitation-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL"
                  className="flex-1 h-12 px-4 bg-[#1C1B19] border border-white/20 text-base sm:text-xs tracking-[0.06em] sm:tracking-[0.14em] text-[#F4F3EF] placeholder:text-xs placeholder:tracking-[0.14em] placeholder:text-[#847F75] focus:outline-none focus:border-[#F4F3EF] transition-colors"
                />
                <button
                  type="submit"
                  className="h-12 px-6 bg-[#F4F3EF] text-[#141413] text-[10.5px] font-semibold tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#B81D24] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Request Access</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Maison Directory Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-10 sm:py-12 border-b border-white/15">
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A958B]">
              Collections
            </p>
            <ul className="space-y-2.5 text-xs tracking-[0.12em] uppercase text-[#DEDBD2]">
              <li>
                <a href="#lookbook" className="hover:text-white transition-colors whitespace-nowrap">
                  Lookbook 01 — 07
                </a>
              </li>
              <li>
                <a href="#the-rail" className="hover:text-white transition-colors whitespace-nowrap">
                  The Rail Edit
                </a>
              </li>
              <li>
                <a href="#section-01" className="hover:text-white transition-colors whitespace-nowrap">
                  Edition 01 · Liquid Atelier
                </a>
              </li>
              <li>
                <a href="#section-02" className="hover:text-white transition-colors whitespace-nowrap">
                  Edition 02 · Kinetic Shutter
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A958B]">
              Seasonal Editions
            </p>
            <ul className="space-y-2.5 text-xs tracking-[0.12em] uppercase text-[#DEDBD2]">
              <li>
                <a href="#section-03" className="hover:text-white transition-colors whitespace-nowrap">
                  Edition 03 · Orbital Prism
                </a>
              </li>
              <li>
                <a href="#section-04" className="hover:text-white transition-colors whitespace-nowrap">
                  Edition 04 · Metropolitan
                </a>
              </li>
              <li>
                <a href="#section-05" className="hover:text-white transition-colors whitespace-nowrap">
                  Edition 05 · Botanical Silk
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A958B]">
              Maison Houses
            </p>
            <ul className="space-y-2.5 text-xs tracking-[0.08em] text-[#C8C3B8]">
              <li>Madrid · Calle de Serrano 44</li>
              <li>Milan · Via Solferino 18, Brera</li>
              <li>London · Mount Street, Mayfair</li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9A958B]">
              Private Client Concierge
            </p>
            <ul className="space-y-2.5 text-xs tracking-[0.08em] text-[#C8C3B8]">
              <li>client@bravelyn.com</li>
              <li>Textile Provenance · Biella &amp; Como</li>
              <li>Numbered Cotton Garment Care</li>
            </ul>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10.5px] tracking-[0.18em] uppercase text-[#9A958B]">
          <span>BRAVELYN · Autumn / Winter 2026</span>
          <div className="flex items-center gap-6">
            <span className="tabular-nums">© 2026 BRAVELYN</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-[#DEDBD2] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
