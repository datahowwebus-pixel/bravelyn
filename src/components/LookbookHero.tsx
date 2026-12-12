import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  GARMENTS,
  Garment,
  GarmentSize,
  LOOKS,
  formatEuro,
} from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';

interface LookbookHeroProps {
  onAddToBag: (garment: Garment, size: GarmentSize) => void;
  onAddLookToBag: (items: { garment: Garment; size: GarmentSize }[]) => void;
  onInspectLookOnRail: (garmentId: string) => void;
}

const CARD_SIZES: GarmentSize[] = ['S', 'M', 'L'];

// Compute shortest circular signed distance (-1 = left, 0 = center, +1 = right, 2 = back)
function getCircularSlot(index: number, activeIndex: number, total: number) {
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function LookbookHero({
  onAddToBag,
  onAddLookToBag,
  onInspectLookOnRail,
}: LookbookHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // Track which garment of each look is currently worn by the left-side model
  const [wornGarmentByLook, setWornGarmentByLook] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    LOOKS.forEach((look) => {
      initial[look.id] = look.garmentIds[0];
    });
    return initial;
  });

  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>(() => {
    const initial: Record<string, GarmentSize> = {};
    Object.values(GARMENTS).forEach((g) => {
      initial[g.id] = g.defaultSize === 'XS' ? 'S' : g.defaultSize;
    });
    return initial;
  });
  const [recentlyAddedIds, setRecentlyAddedIds] = useState<Record<string, boolean>>({});
  const [addedAllLookId, setAddedAllLookId] = useState<string | null>(null);
  const [isHoveringCenter, setIsHoveringCenter] = useState(false);

  // Cursor-tracking spring for the floating crimson VIEW badge
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  // Scroll-driven discrete look stepping evenly across all LOOKS (01..07 = 6 scroll steps)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const total = LOOKS.length;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.min(total - 1, Math.floor(clamped * total));

    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const navigateToLook = (targetIdx: number) => {
    const total = LOOKS.length;
    const wrapped = ((targetIdx % total) + total) % total;
    setActiveIndex(wrapped);

    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const targetProgress = wrapped === 0 ? 0.01 : (wrapped + 0.45) / total;
    const targetY = sectionTop + scrollableDistance * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeLook = LOOKS[activeIndex];
  const activeGarments = activeLook.garmentIds.map((id) => GARMENTS[id]);
  const lookTotal = activeGarments.reduce((sum, g) => sum + g.price, 0);
  const activeWornGarmentId =
    wornGarmentByLook[activeLook.id] ?? activeLook.garmentIds[0];

  const handleSelectProductTryOn = (garmentId: string) => {
    setWornGarmentByLook((prev) => ({
      ...prev,
      [activeLook.id]: garmentId,
    }));
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handleSizeSelect = (garmentId: string, size: GarmentSize) => {
    setSelectedSizes((prev) => ({ ...prev, [garmentId]: size }));
  };

  const handleAddSingle = (garment: Garment) => {
    const chosenSize = selectedSizes[garment.id] ?? garment.defaultSize;
    onAddToBag(garment, chosenSize);
    setRecentlyAddedIds((prev) => ({ ...prev, [garment.id]: true }));
    window.setTimeout(() => {
      setRecentlyAddedIds((prev) => ({ ...prev, [garment.id]: false }));
    }, 1500);
  };

  const handleAddAll = () => {
    const items = activeGarments.map((garment) => ({
      garment,
      size: selectedSizes[garment.id] ?? garment.defaultSize,
    }));
    onAddLookToBag(items);
    setAddedAllLookId(activeLook.id);
    window.setTimeout(() => {
      setAddedAllLookId(null);
    }, 1700);
  };

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className="relative w-full h-[360vh] bg-[#F4F3EF]"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center pt-14">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-5 lg:gap-10 items-center h-full py-2 sm:py-4">
          {/* LEFT COLUMN: Circular 3D Depth Carousel (Left + Center + Right cleanly framed) */}
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseEnter={() => setIsHoveringCenter(true)}
            onMouseLeave={() => setIsHoveringCenter(false)}
            className="lg:col-span-6 relative h-[35dvh] min-h-[205px] sm:h-[46dvh] lg:h-[82vh] flex items-center justify-center select-none overflow-hidden"
          >
            {LOOKS.map((look, idx) => {
              const slot = getCircularSlot(idx, activeIndex, LOOKS.length);
              const isCenter = slot === 0;
              const isVisible = Math.abs(slot) <= 1;

              // Position left (-34%) and right (+34%) so side models stand cleanly beside the center model
              const targetX =
                slot === -1 ? '-34%' : slot === 1 ? '34%' : '0%';
              const targetScale = isCenter ? 1 : isVisible ? 0.56 : 0.35;
              const targetOpacity = isCenter ? 1 : isVisible ? 0.72 : 0;
              const targetBlur = isCenter ? 'blur(0px)' : 'blur(1.5px)';
              const targetZ = isCenter ? 25 : isVisible ? 10 : 0;

              // When this look is in the center, render the model wearing whichever garment the user clicked!
              const lookWornGarment =
                GARMENTS[wornGarmentByLook[look.id] ?? look.garmentIds[0]];
              const displayImageUrl = isCenter
                ? lookWornGarment.modelImageUrl
                : look.modelImageUrl;
              const displayCropClass = isCenter
                ? lookWornGarment.modelCropClass ?? ''
                : look.modelCropClass ?? '';

              return (
                <motion.div
                  key={look.id}
                  initial={false}
                  animate={{
                    x: targetX,
                    scale: targetScale,
                    opacity: targetOpacity,
                    filter: targetBlur,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 25,
                    mass: 0.9,
                  }}
                  style={{ zIndex: targetZ }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <button
                    type="button"
                    onClick={() =>
                      isCenter
                        ? onInspectLookOnRail(activeWornGarmentId)
                        : navigateToLook(idx)
                    }
                    aria-label={
                      isCenter
                        ? `Inspect ${lookWornGarment.name} on The Rail`
                        : `Switch to ${look.title}`
                    }
                    className={`relative h-[86%] w-[48%] sm:w-[52%] flex items-center justify-center cursor-pointer focus-visible:outline-none ${
                      isVisible ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={displayImageUrl}
                        initial={{ opacity: 0.35, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full overflow-hidden flex items-center justify-center"
                      >
                        <img
                          src={displayImageUrl}
                          alt={`${look.title} — ${lookWornGarment.name}`}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.05] select-none pointer-events-none ${displayCropClass}`}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>
                </motion.div>
              );
            })}

            {/* Swipe Drag Capture Layer on Center (Works on Touch & Desktop) */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(_, info) => {
                if (info.offset.x < -35) navigateToLook(activeIndex + 1);
                else if (info.offset.x > 35) navigateToLook(activeIndex - 1);
              }}
              onClick={() => onInspectLookOnRail(activeWornGarmentId)}
              className="block absolute inset-y-[8%] inset-x-[22%] sm:inset-x-[26%] z-20 cursor-pointer touch-pan-y"
              aria-hidden="true"
            />

            {/* Cursor-Tracking Crimson VIEW Circle (Desktop Hover) */}
            <motion.div
              style={{
                left: smoothX,
                top: smoothY,
                x: '-50%',
                y: '-50%',
              }}
              animate={{
                opacity: isHoveringCenter ? 1 : 0,
                scale: isHoveringCenter ? 1 : 0.6,
              }}
              transition={{ duration: 0.16 }}
              className="hidden lg:flex pointer-events-none absolute z-30 w-12 h-12 rounded-full bg-[#B81D24] text-white text-[9.5px] font-semibold tracking-[0.18em] uppercase items-center justify-center shadow-[0_8px_20px_rgba(184,29,36,0.32)]"
            >
              VIEW
            </motion.div>

            {/* Touch/Mobile VIEW Trigger positioned clear of center model */}
            <button
              type="button"
              onClick={() => onInspectLookOnRail(activeWornGarmentId)}
              aria-label={`View ${GARMENTS[activeWornGarmentId].name} on The Rail`}
              className="lg:hidden absolute right-2 top-2 z-30 w-10 h-10 rounded-full bg-[#B81D24] text-white text-[8.5px] font-semibold tracking-[0.16em] uppercase flex items-center justify-center shadow-lg cursor-pointer"
            >
              VIEW
            </button>

            {/* Bottom Carousel Index & Arrows */}
            <div className="absolute bottom-0 inset-x-0 z-30 flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => navigateToLook(activeIndex - 1)}
                  aria-label="Previous look"
                  className="w-8 h-8 sm:w-8 sm:h-8 border border-[#D4D0C8] bg-[#F4F3EF]/90 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToLook(activeIndex + 1)}
                  aria-label="Next look"
                  className="w-8 h-8 sm:w-8 sm:h-8 border border-[#D4D0C8] bg-[#F4F3EF]/90 flex items-center justify-center text-[#141413] hover:bg-[#141413] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10.5px] font-medium tracking-[0.18em] text-[#76736C] tabular-nums ml-1 sm:ml-1.5">
                  {activeLook.indexLabel}
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5">
                {LOOKS.map((look, idx) => (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => navigateToLook(idx)}
                    aria-label={`Select ${look.title}`}
                    className={`py-2 flex items-center cursor-pointer`}
                  >
                    <span
                      className={`block h-1 transition-all ${
                        idx === activeIndex
                          ? 'w-5 sm:w-6 bg-[#141413]'
                          : 'w-2 bg-[#CFCBC2] hover:bg-[#8C8982]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: IN THIS LOOK Panel (Click any product to dress the left model!) */}
          <div className="lg:col-span-6 flex flex-col justify-center min-h-0">
            <div className="flex items-end justify-between gap-3 pb-2 sm:pb-3 border-b border-[#DCD9D0]">
              <div className="min-w-0">
                <p className="text-[9px] sm:text-[9.5px] font-semibold tracking-[0.22em] text-[#76736C] uppercase">
                  BRAVELYN · IN THIS LOOK
                </p>
                <h1 className="font-display text-xs sm:text-base font-semibold tracking-[0.06em] uppercase text-[#141413] mt-0.5 truncate">
                  {activeLook.title}
                </h1>
              </div>
              <span className="hidden sm:inline text-[11px] text-[#76736C] text-right max-w-[230px] leading-snug">
                {activeLook.subtitle}
              </span>
              <span className="sm:hidden text-[9.5px] text-[#76736C] whitespace-nowrap shrink-0">
                Tap item to try
              </span>
            </div>

            {/* 3-Column Real Photographic Garment Cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5 py-2 sm:py-4"
              >
                {activeGarments.map((garment) => {
                  const chosenSize =
                    selectedSizes[garment.id] ?? garment.defaultSize;
                  const isJustAdded = Boolean(recentlyAddedIds[garment.id]);
                  const isWornOnModel = activeWornGarmentId === garment.id;

                  return (
                    <article key={garment.id} className="flex flex-col min-w-0">
                      {/* Click garment image to preview model wearing it on the left */}
                      <button
                        type="button"
                        onClick={() => handleSelectProductTryOn(garment.id)}
                        aria-pressed={isWornOnModel}
                        aria-label={`Show model wearing ${garment.name}`}
                        className={`group relative aspect-square sm:aspect-[3/4] w-full flex items-center justify-center overflow-hidden cursor-pointer transition-all focus-visible:outline-none ${
                          isWornOnModel
                            ? 'ring-1 ring-[#141413]'
                            : 'ring-1 ring-transparent hover:ring-[#CFCBC2]'
                        }`}
                      >
                        <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]">
                          <GarmentVisual garment={garment} onHanger={false} />
                        </div>
                        <span
                          className={`absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase transition-opacity pointer-events-none whitespace-nowrap ${
                            isWornOnModel
                              ? 'text-[#141413] opacity-100'
                              : 'text-[#76736C] opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          {isWornOnModel ? 'On Model' : 'Try On'}
                        </span>
                      </button>

                      {/* Clicking title also switches model to wear this piece */}
                      <div className="pt-1.5 sm:pt-2 flex-1 flex flex-col">
                        <button
                          type="button"
                          onClick={() => handleSelectProductTryOn(garment.id)}
                          className="text-left cursor-pointer focus-visible:outline-none"
                        >
                          <h2 className="text-[10.5px] sm:text-[12.5px] font-semibold text-[#141413] leading-snug line-clamp-1 hover:underline underline-offset-2">
                            {garment.name}
                          </h2>
                        </button>
                        <p className="hidden sm:line-clamp-2 text-[10px] text-[#76736C] leading-snug mt-0.5 min-h-[1.75rem]">
                          {garment.subtitle}
                        </p>
                        <p className="text-[10.5px] sm:text-[11.5px] font-semibold tabular-nums text-[#141413] mt-0.5 sm:mt-1.5">
                          {formatEuro(garment.price)}
                        </p>

                        {/* Compact Segmented Size Selector */}
                        <div
                          className="grid grid-cols-3 border border-[#D4D0C8] divide-x divide-[#D4D0C8] mt-1.5 sm:mt-2"
                          role="group"
                          aria-label={`Select size for ${garment.name}`}
                        >
                          {CARD_SIZES.map((size) => {
                            const active = chosenSize === size;
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() => handleSizeSelect(garment.id, size)}
                                className={`h-7 text-[9.5px] sm:text-[10px] font-semibold tracking-wider transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#141413] text-[#F4F3EF]'
                                    : 'bg-transparent text-[#141413] hover:bg-[#EAE8E2]'
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>

                        {/* Sharp Black ADD Button */}
                        <button
                          type="button"
                          onClick={() => handleAddSingle(garment)}
                          className={`mt-1 sm:mt-1.5 h-8 w-full text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                            isJustAdded
                              ? 'bg-[#B81D24] text-white'
                              : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#2A2927]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Added</span>
                            </>
                          ) : (
                            <span>Add</span>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* COMPLETE THE LOOK Bottom Bar */}
            <div className="pt-2 sm:pt-3 border-t border-[#DCD9D0] flex items-center justify-between gap-3">
              <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#141413] whitespace-nowrap">
                Complete The Look
              </span>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <span className="text-xs font-semibold tabular-nums text-[#141413]">
                  {formatEuro(lookTotal)}
                </span>
                <button
                  type="button"
                  onClick={handleAddAll}
                  className={`px-4 sm:px-5 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    addedAllLookId === activeLook.id
                      ? 'bg-[#B81D24] text-white'
                      : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#2A2927]'
                  }`}
                >
                  {addedAllLookId === activeLook.id ? 'Added All ✓' : 'Add All'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
