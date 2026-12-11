import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  Garment,
  GarmentSize,
  RAIL_GARMENTS,
  formatEuro,
} from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';

interface TheRailSectionProps {
  selectedGarment: Garment | null;
  onSelectGarment: (garment: Garment | null) => void;
  onAddToBag: (garment: Garment, size: GarmentSize, quantity: number) => void;
}

export function TheRailSection({
  selectedGarment,
  onSelectGarment,
  onAddToBag,
}: TheRailSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const dragState = useRef({
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  // Cursor-tracking spring for crimson VIEW badge on The Rail
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  useEffect(() => {
    if (selectedGarment) {
      setSelectedSize(selectedGarment.defaultSize);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [selectedGarment]);

  useEffect(() => {
    if (!selectedGarment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectGarment(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedGarment, onSelectGarment]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (selectedGarment) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      hasMoved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      cursorX.set(e.clientX - rect.left);
      cursorY.set(e.clientY - rect.top);
    }
    if (!isDragging || !scrollContainerRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) {
      dragState.current.hasMoved = true;
    }
    scrollContainerRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleAddSelected = () => {
    if (!selectedGarment) return;
    onAddToBag(selectedGarment, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <section
      id="the-rail"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative w-full min-h-screen pt-20 pb-12 bg-[#F4F3EF] flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Seasonal Sub-Header */}
      <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-10">
        <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#76736C]">
          BRAVELYN · Autumn / Winter 2026
        </p>
      </div>

      {/* THE HORIZONTAL RAIL STAGE (Dimmed cleanly when a garment is opened inline) */}
      <div
        className={`relative w-full flex-1 flex flex-col justify-center transition-all duration-500 ${
          selectedGarment
            ? 'opacity-15 blur-[2.5px] pointer-events-none'
            : 'opacity-100 blur-0'
        }`}
      >
        {/* Edge-to-Edge Brushed Steel Rod aligned to chrome hanger hooks */}
        <div
          aria-hidden="true"
          className="absolute top-[51px] inset-x-0 h-[2.5px] z-20 pointer-events-none bg-gradient-to-b from-[#66635D] via-[#262522] to-[#52504A] shadow-[0_3px_8px_rgba(20,20,19,0.2)]"
        />

        {/* Horizontal Hanging Garments */}
        <div
          ref={scrollContainerRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            handlePointerUp();
            setHoveredId(null);
          }}
          className={`no-scrollbar overflow-x-auto flex items-start justify-start xl:justify-center gap-3 sm:gap-4 lg:gap-5 px-6 lg:px-10 pt-8 pb-8 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {RAIL_GARMENTS.map((garment) => {
            const isHovered = hoveredId === garment.id;

            return (
              <div
                key={garment.id}
                onMouseEnter={() => setHoveredId(garment.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative shrink-0 w-[180px] sm:w-[195px] xl:w-[196px] 2xl:w-[212px] flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={() => {
                    if (!dragState.current.hasMoved) {
                      onSelectGarment(garment);
                    }
                  }}
                  aria-label={`Inspect ${garment.name}, ${formatEuro(
                    garment.price
                  )}`}
                  animate={{
                    rotate: isHovered ? [0, -2.4, 1.5, -0.5, 0] : 0,
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{
                    rotate: { duration: 0.75, ease: 'easeOut' },
                    scale: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                  }}
                  style={{
                    transformOrigin: '50% 24px',
                    marginTop: `${garment.railHookOffsetPx ?? 0}px`,
                  }}
                  className="relative w-full h-[300px] sm:h-[330px] flex items-start justify-center cursor-pointer focus-visible:outline-none"
                >
                  <GarmentVisual garment={garment} onHanger={true} />
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cursor-Tracking Crimson VIEW Circle on Rail Hover */}
      {!selectedGarment && (
        <motion.div
          style={{
            left: smoothX,
            top: smoothY,
            x: '-50%',
            y: '-50%',
          }}
          animate={{
            opacity: hoveredId ? 1 : 0,
            scale: hoveredId ? 1 : 0.65,
          }}
          transition={{ duration: 0.16 }}
          className="hidden md:flex pointer-events-none absolute z-30 w-12 h-12 rounded-full bg-[#B81D24] text-white text-[9.5px] font-semibold tracking-[0.18em] uppercase items-center justify-center shadow-[0_8px_20px_rgba(184,29,36,0.32)]"
        >
          VIEW
        </motion.div>
      )}

      {/* Bottom Split: Giant "The Rail" Title + Instruction Text (Frame 00:11) */}
      <div
        className={`max-w-[1440px] w-full mx-auto px-6 lg:px-10 pt-4 flex flex-col md:flex-row md:items-end justify-between gap-6 transition-opacity duration-300 ${
          selectedGarment ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <h2 className="font-display text-[3.5rem] sm:text-[4.75rem] lg:text-[5.75rem] font-bold tracking-[-0.03em] leading-[0.92] text-[#141413]">
          The Rail
        </h2>

        <p className="text-[10px] leading-[1.7] tracking-[0.16em] uppercase text-[#76736C] max-w-[340px] md:text-right">
          BRAVELYN Curated Edit — Hover a piece to inspect. Click to open on the
          rail, or drag across the rack.
        </p>
      </div>

      {/* INLINE RAIL PRODUCT DETAIL OVERLAY (Exact match to frames 00:13 - 00:17) */}
      <AnimatePresence>
        {selectedGarment && (
          <motion.div
            key={selectedGarment.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rail-inline-title"
            className="absolute inset-0 z-30 flex items-center justify-center px-6 lg:px-16 pt-16 pb-10"
          >
            {/* Click dimmed background to return to rail */}
            <div
              onClick={() => onSelectGarment(null)}
              className="absolute inset-0"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* LEFT: Selected Garment on Wooden Hanger stepped forward off the rail */}
              <motion.div
                initial={{ scale: 0.78, y: -30, rotate: -2.2 }}
                animate={{ scale: 1, y: 0, rotate: [-2.2, 1.2, 0] }}
                exit={{ scale: 0.82, opacity: 0 }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '50% 24px' }}
                className="md:col-span-6 h-[340px] sm:h-[460px] flex items-center justify-center pointer-events-none"
              >
                <div className="w-full max-w-[340px] h-full">
                  <GarmentVisual garment={selectedGarment} onHanger={true} />
                </div>
              </motion.div>

              {/* RIGHT: Contiguous Purchase Module */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-6 max-w-md"
              >
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#76736C]">
                  {selectedGarment.category}
                </p>

                <h3
                  id="rail-inline-title"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#141413] mt-1.5"
                >
                  {selectedGarment.name}
                </h3>

                <p className="text-lg font-medium tabular-nums text-[#141413] mt-1.5">
                  {formatEuro(selectedGarment.price)}
                </p>

                <p className="text-[13px] text-[#76736C] leading-relaxed mt-4">
                  {selectedGarment.description}
                </p>

                <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#76736C] mt-4 pb-4 border-b border-[#DCD9D0]">
                  {selectedGarment.fabricSpec}
                </p>

                {/* Size Selector */}
                <div className="pt-4 space-y-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#76736C] mb-2">
                      Select Size
                    </p>
                    <div
                      className="flex items-center gap-2"
                      role="group"
                      aria-label={`Select size for ${selectedGarment.name}`}
                    >
                      {selectedGarment.sizes.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`w-10 h-10 text-xs font-semibold tracking-wider border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#141413] border-[#141413] text-[#F4F3EF]'
                                : 'bg-transparent border-[#D4D0C8] text-[#141413] hover:border-[#141413]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quantity + ADD TO BAG + BACK TO RAIL */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex items-center h-10 border border-[#D4D0C8]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-9 h-full flex items-center justify-center text-[#141413] hover:bg-[#EAE8E2] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                        aria-label="Increase quantity"
                        className="w-9 h-full flex items-center justify-center text-[#141413] hover:bg-[#EAE8E2] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddSelected}
                      className={`flex-1 min-w-[140px] h-10 px-5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        justAdded
                          ? 'bg-[#B81D24] text-white'
                          : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#2A2927]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to Bag</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectGarment(null)}
                      className="h-10 px-4 border border-[#D4D0C8] text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#141413] hover:border-[#141413] hover:bg-[#EAE8E2] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Back to Rail
                    </button>
                  </div>
                </div>

                <p className="text-[9.5px] tracking-[0.15em] uppercase text-[#76736C] mt-5 leading-relaxed">
                  Free shipping on orders over €250 · Complimentary garment bag
                  included
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
