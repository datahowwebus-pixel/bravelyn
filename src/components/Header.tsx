interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  bagPulseKey: number;
}

export function Header({ bagCount, onOpenBag, bagPulseKey }: HeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-14 bg-[#F4F3EF]/80 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#lookbook"
          aria-label="BRAVELYN Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <img
            src="/src/assets/images/bravelyn-logo.png"
            alt="BRAVELYN"
            loading="eager"
            decoding="sync"
            className="h-7 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Minimal Single-line Editorial Nav */}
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

        {/* Zone 3: Minimal Bag Trigger matching video top-right */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            key={bagPulseKey}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#141413] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B81D24]"
          >
            <span>BAG</span>
            <span
              className={`tabular-nums inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold transition-colors ${
                bagCount > 0
                  ? 'bg-[#B81D24] text-white'
                  : 'border border-[#CFCBC2] text-[#141413]'
              }`}
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
