import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUp, Check, MoveHorizontal } from 'lucide-react';
import { GARMENTS, Garment, GarmentSize, formatEuro } from '../data/catalog';

interface FiveSectionsProps {
  onAddToBag: (garment: Garment, size: GarmentSize) => void;
  onAddPairToBag?: (items: { garment: Garment; size: GarmentSize }[]) => void;
}

const TOTAL_STAGES = 8;

function getStageFromProgress(progress: number): number {
  const clamped = Math.max(0, Math.min(0.9999, progress));
  return Math.min(TOTAL_STAGES - 1, Math.floor(clamped * TOTAL_STAGES));
}

function jumpToSectionStage(sectionEl: HTMLElement | null, stageIndex: number) {
  if (!sectionEl) return;
  const rect = sectionEl.getBoundingClientRect();
  const sectionTop = window.scrollY + rect.top;
  const maxTravel = sectionEl.offsetHeight - window.innerHeight;
  if (maxTravel <= 0) return;
  const targetRatio = (stageIndex + 0.38) / TOTAL_STAGES;
  window.scrollTo({
    top: sectionTop + maxTravel * targetRatio,
    behavior: 'smooth',
  });
}

function StageRail({
  sectionTitle,
  stageNames,
  activeStage,
  dark,
  onSelectStage,
}: {
  sectionTitle: string;
  stageNames: string[];
  activeStage: number;
  dark: boolean;
  onSelectStage: (idx: number) => void;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 sm:gap-4 border-b pb-2 sm:pb-3 ${
        dark ? 'border-white/15 text-[#F4F3EF]' : 'border-[#141413]/15 text-[#141413]'
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <img
          src={
            dark
              ? '/src/assets/images/bravelyn-logo-ivory.png'
              : '/src/assets/images/bravelyn-logo.png'
          }
          alt="BRAVELYN"
          loading="eager"
          decoding="sync"
          className="h-3 sm:h-4 w-auto object-contain shrink-0"
        />
        <span aria-hidden="true" className="opacity-35 shrink-0">
          ·
        </span>
        <span className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.16em] sm:tracking-[0.22em] uppercase truncate">
          {sectionTitle}
        </span>
        <span aria-hidden="true" className="opacity-40 hidden sm:inline shrink-0">
          ·
        </span>
        <span className="text-[10.5px] tracking-[0.14em] uppercase opacity-75 truncate hidden sm:inline">
          {stageNames[activeStage]}
        </span>
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" role="group" aria-label="Scroll stage navigation">
        <span className="text-[9.5px] sm:text-[10.5px] font-semibold tabular-nums tracking-[0.14em] sm:tracking-[0.16em] mr-1 sm:mr-2 opacity-80 whitespace-nowrap">
          0{activeStage + 1} / 0{TOTAL_STAGES}
        </span>
        {stageNames.map((label, idx) => {
          const active = idx === activeStage;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelectStage(idx)}
              title={`Stage 0${idx + 1}: ${label}`}
              aria-label={`Jump to stage ${idx + 1}: ${label}`}
              className="py-1.5 flex items-center cursor-pointer"
            >
              <span
                className={`block h-1.5 sm:h-2 transition-all duration-300 ${
                  active
                    ? 'w-5 sm:w-7 bg-[#B81D24]'
                    : dark
                    ? 'w-2 sm:w-2.5 bg-white/25 hover:bg-white/60'
                    : 'w-2 sm:w-2.5 bg-[#141413]/20 hover:bg-[#141413]/55'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SizeAndBagBar({
  garment,
  dark = false,
  onAddToBag,
}: {
  garment: Garment;
  dark?: boolean;
  onAddToBag: (garment: Garment, size: GarmentSize) => void;
}) {
  const [size, setSize] = useState<GarmentSize>(garment.defaultSize);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToBag(garment, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div
        className={`grid grid-cols-4 border divide-x ${
          dark
            ? 'border-white/25 divide-white/25'
            : 'border-[#CFCBC2] divide-[#CFCBC2]'
        }`}
        role="group"
        aria-label={`Select size for ${garment.name}`}
      >
        {garment.sizes.map((s) => {
          const active = size === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`h-7 sm:h-8 text-[10px] font-semibold tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? dark
                    ? 'bg-[#F4F3EF] text-[#141413]'
                    : 'bg-[#141413] text-[#F4F3EF]'
                  : dark
                  ? 'bg-transparent text-[#F4F3EF] hover:bg-white/10'
                  : 'bg-transparent text-[#141413] hover:bg-black/5'
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className={`w-full h-8 sm:h-9.5 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
          added
            ? 'bg-[#B81D24] text-white'
            : dark
            ? 'bg-[#F4F3EF] text-[#141413] hover:bg-[#E4E0D6]'
            : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#2A2927]'
        }`}
      >
        {added ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>Added to Bag</span>
          </>
        ) : (
          <span>Add to Bag · {formatEuro(garment.price)}</span>
        )}
      </button>
    </div>
  );
}

/* ============================================================================
   SECTION 01 — LIQUID SHAPE ATELIER (Monolith Cashmere + Alabaster Merino)
   8 Scroll Choreography Beats:
   01 Circular Iris -> 02 Cathedral Arch + Cutout -> 03 Opposing Parallelograms ->
   04 Macro Wool Loupe -> 05 Diamond Product Morph (Alabaster Knit) ->
   06 Full Pill Runway -> 07 Obsidian Darkroom Flip -> 08 Dual Atelier Checkout
   ============================================================================ */
const SEC1_STAGES = [
  'Circular Iris',
  'Cathedral Arch',
  'Diagonal Split',
  'Cashmere Loupe',
  'Diamond Morph',
  'Alabaster Pill',
  'Obsidian Flip',
  'Atelier Checkout',
];

function SectionOneLiquidAtelier({ onAddToBag, onAddPairToBag }: FiveSectionsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const coat = GARMENTS['monolith-cashmere-coat'];
  const merino = GARMENTS['alabaster-merino-set'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 24, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStage(getStageFromProgress(v));
  });

  const driftA = useTransform(smooth, [0, 1], [-18, 18]);
  const driftB = useTransform(smooth, [0, 1], [22, -22]);
  const ribbonX = useTransform(smooth, [0, 1], ['8%', '-28%']);

  const dark = stage >= 6;
  const bgClass =
    stage <= 1
      ? 'bg-[#F4F3EF]'
      : stage <= 3
      ? 'bg-[#EAE5DA]'
      : stage <= 5
      ? 'bg-[#DED8CA]'
      : 'bg-[#171615]';

  // Stage-driven geometry for Cashmere Model frame
  const coatModelStyle = (() => {
    switch (stage) {
      case 0:
        return {
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          clipPath: 'circle(42% at 50% 50%)',
          borderRadius: '999px',
        };
      case 1:
        return {
          x: -24,
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 240px 240px 0px 0px)',
          borderRadius: '240px 240px 0 0',
        };
      case 2:
        return {
          x: -30,
          y: -8,
          scale: 1.03,
          rotate: -2,
          opacity: 1,
          clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
          borderRadius: '0px',
        };
      case 3:
        return {
          x: 0,
          y: 0,
          scale: 1.46,
          rotate: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 36px)',
          borderRadius: '36px',
        };
      case 4:
        return {
          x: -260,
          y: 30,
          scale: 0.72,
          rotate: -4,
          opacity: 0.16,
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          borderRadius: '12px',
        };
      case 5:
        return {
          x: -320,
          y: 0,
          scale: 0.65,
          rotate: 0,
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          borderRadius: '0px',
        };
      case 6:
        return {
          x: 0,
          y: -10,
          scale: 1,
          rotate: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 200px 200px 16px 16px)',
          borderRadius: '200px 200px 16px 16px',
        };
      default:
        return {
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 0.25,
          clipPath: 'inset(0% 0% 0% 0%)',
          borderRadius: '0px',
        };
    }
  })();

  return (
    <section
      ref={containerRef}
      id="section-01"
      className="relative w-full h-[520vh] border-t border-[#DCD9D0]"
    >
      <div
        className={`sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${bgClass} ${
          dark ? 'text-[#F4F3EF]' : 'text-[#141413]'
        }`}
      >
        {/* Background Kinetic Marquee Ribbon (visible in stages 4–6) */}
        <motion.div
          style={{ x: ribbonX }}
          animate={{ opacity: stage >= 4 && stage <= 6 ? 0.14 : 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap select-none"
        >
          <span className="font-display text-[12vw] font-bold tracking-tight uppercase">
            BRAVELYN EDITION 01 · MONOLITH CASHMERE · ALABASTER MERINO ·
          </span>
        </motion.div>

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-3 sm:pb-6 flex flex-col justify-between">
          <StageRail
            sectionTitle="Edition 01 · Liquid Atelier"
            stageNames={SEC1_STAGES}
            activeStage={stage}
            dark={dark}
            onSelectStage={(idx) => jumpToSectionStage(containerRef.current, idx)}
          />

          {/* Main Kinetic Stage */}
          <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-6 items-center my-1 sm:my-2 min-h-0">
            {/* LEFT / CENTER-LEFT STAGE */}
            <div className="lg:col-span-6 relative h-[32dvh] min-h-[185px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Coat Model Frame (Always Mounted) */}
              <motion.div
                style={{ y: driftA }}
                animate={coatModelStyle}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] overflow-hidden will-change-transform"
              >
                <img
                  src={coat.modelImageUrl}
                  alt={`${coat.name} editorial portrait`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Alabaster Merino Cutout — Diamond Morph in Stage 4 / Pedestal in Stage 7 */}
              <motion.div
                style={{ y: driftB }}
                animate={
                  stage === 4
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                        x: 0,
                        clipPath: 'polygon(50% 0%, 96% 50%, 50% 100%, 4% 50%)',
                      }
                    : stage === 7
                    ? {
                        opacity: 1,
                        scale: 0.92,
                        rotate: 0,
                        x: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 4px)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.8,
                        rotate: -6,
                        x: -60,
                        clipPath: 'polygon(50% 0%, 96% 50%, 50% 100%, 4% 50%)',
                      }
                }
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={merino.imageUrl}
                  alt={merino.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04] ${
                    merino.imageCropClass ?? ''
                  }`}
                />
              </motion.div>

              {/* Merino Model in Stage 5 (Full Pill Sweep) */}
              <motion.div
                animate={
                  stage === 5
                    ? {
                        opacity: 1,
                        scale: 1.02,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 999px)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.88,
                        y: 60,
                        clipPath: 'inset(0% 0% 0% 0% round 999px)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[420px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={merino.modelImageUrl}
                  alt={`${merino.name} worn on model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Stage 7 Left Product Overlay Tag when in Checkout */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#201F1D]/95 border border-white/15 p-2.5 sm:p-4 transition-all duration-300 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#F4F3EF]">
                    {merino.name}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums text-[#F4F3EF]">
                    {formatEuro(merino.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={merino} dark onAddToBag={onAddToBag} />
              </div>
            </div>

            {/* RIGHT / EDITORIAL & SECOND PRODUCT STAGE */}
            <div className="lg:col-span-6 relative h-[34dvh] min-h-[205px] sm:h-[40dvh] lg:h-[68vh] flex flex-col justify-center">
              <div className="relative h-full w-full flex items-center justify-center">
                {/* Cashmere Studio Garment (Stages 1, 2, 7) */}
                <motion.div
                  style={{ y: driftB }}
                  animate={
                    stage === 1
                      ? {
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          rotate: 0,
                          clipPath: 'inset(0% 0% 0% 0% round 0px)',
                        }
                      : stage === 2
                      ? {
                          opacity: 1,
                          x: 16,
                          scale: 1.04,
                          rotate: 3,
                          clipPath: 'polygon(0% 0%, 90% 0%, 100% 100%, 10% 100%)',
                        }
                      : stage === 7
                      ? {
                          opacity: 1,
                          x: 0,
                          scale: 0.92,
                          rotate: 0,
                          clipPath: 'inset(0% 0% 0% 0% round 4px)',
                        }
                      : {
                          opacity: 0,
                          x: 90,
                          scale: 0.85,
                          rotate: 4,
                          clipPath: 'inset(0% 0% 0% 0% round 0px)',
                        }
                  }
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 max-w-[430px] mx-auto bg-[#EAE7DF] p-5 overflow-hidden will-change-transform"
                >
                  <img
                    src={coat.imageUrl}
                    alt={coat.name}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                  />
                </motion.div>

                {/* Merino Model (Stage 6 Obsidian Twin Totem) */}
                <motion.div
                  style={{ y: driftB }}
                  animate={
                    stage === 6
                      ? {
                          opacity: 1,
                          scale: 1,
                          y: 12,
                          clipPath: 'inset(0% 0% 0% 0% round 200px 200px 16px 16px)',
                        }
                      : {
                          opacity: 0,
                          scale: 0.86,
                          y: 60,
                          clipPath: 'inset(0% 0% 0% 0% round 200px 200px 16px 16px)',
                        }
                  }
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-4 overflow-hidden will-change-transform"
                >
                  <img
                    src={merino.modelImageUrl}
                    alt={`${merino.name} studio look`}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                  />
                </motion.div>

                {/* Editorial Typographic Overlay (Stages 0, 3, 4, 5) */}
                <div
                  className={`relative z-20 max-w-md space-y-1.5 sm:space-y-3 lg:space-y-5 px-2 sm:px-4 transition-all duration-400 ${
                    stage === 0 || stage === 3 || stage === 4 || stage === 5
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 pointer-events-none translate-y-4'
                  }`}
                >
                  <p
                    className={`text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase ${
                      dark ? 'text-[#A19D94]' : 'text-[#6D6961]'
                    }`}
                  >
                    {stage >= 4 ? merino.category : coat.category}
                  </p>
                  <h2 className="font-display text-xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.04] text-balance">
                    {stage >= 4 ? merino.name : coat.name}
                  </h2>
                  <p className={`text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-none ${dark ? 'text-[#C8C3B8]' : 'text-[#5C5850]'}`}>
                    {stage >= 4 ? merino.description : coat.description}
                  </p>
                  <div className="flex items-baseline gap-3 sm:gap-4 pt-1">
                    <span className="font-display text-xl sm:text-2xl font-semibold tabular-nums">
                      {formatEuro(stage >= 4 ? merino.price : coat.price)}
                    </span>
                    <span className="text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase opacity-70 truncate">
                      {stage >= 4 ? merino.fabricSpec : coat.fabricSpec}
                    </span>
                  </div>
                </div>

                {/* Stage 7 Right Product Checkout Overlay */}
                <div
                  className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#201F1D]/95 border border-white/15 p-2.5 sm:p-4 transition-all duration-300 z-30 ${
                    stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                    <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#F4F3EF]">
                      {coat.name}
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold tabular-nums text-[#F4F3EF]">
                      {formatEuro(coat.price)}
                    </span>
                  </div>
                  <SizeAndBagBar garment={coat} dark onAddToBag={onAddToBag} />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-current/15 text-[10px] sm:text-[11px]">
            <span className="tracking-[0.12em] sm:tracking-[0.16em] uppercase opacity-75 truncate min-w-0 flex-1">
              {stage < 4
                ? `${coat.name} · Scroll to explore all 8 liquid stages`
                : stage < 7
                ? `${merino.name} · Merino Rib Archive`
                : 'BRAVELYN Edition 01 Complete · Scroll down to Edition 02'}
            </span>
            {onAddPairToBag && (
              <button
                type="button"
                onClick={() =>
                  onAddPairToBag([
                    { garment: coat, size: coat.defaultSize },
                    { garment: merino, size: merino.defaultSize },
                  ])
                }
                className={`px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  dark
                    ? 'bg-[#F4F3EF] text-[#141413] hover:bg-[#E0DCD2]'
                    : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#B81D24]'
                }`}
              >
                Add Edition 01 Duo · {formatEuro(coat.price + merino.price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   SECTION 02 — THE KINETIC SHUTTER (Nocturne Nappa Trench + Valverde Shearling)
   8 Scroll Choreography Beats:
   01 Cinema Letterbox Slit -> 02 Triple Shutter Blades -> 03 3D Facing Book ->
   04 Crimson Octagon Lapel -> 05 Vertical Drop (Aviator) -> 06 Beveled Cross Slide ->
   07 Orbiting Dual Cards -> 08 Darkroom Acquisition Grid
   ============================================================================ */
const SEC2_STAGES = [
  'Cinema Letterbox',
  'Shutter Unfold',
  '3D Perspective',
  'Crimson Octagon',
  'Elevator Drop',
  'Beveled Glide',
  'Dual Orbit',
  'Darkroom Grid',
];

function SectionTwoKineticShutter({ onAddToBag, onAddPairToBag }: FiveSectionsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const trench = GARMENTS['nocturne-leather-trench'];
  const aviator = GARMENTS['valverde-shearling-aviator'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 165, damping: 24, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStage(getStageFromProgress(v));
  });

  const swayY = useTransform(smooth, [0, 1], [-24, 24]);
  const counterY = useTransform(smooth, [0, 1], [24, -24]);

  const bgClass =
    stage <= 1
      ? 'bg-[#121211]'
      : stage === 2
      ? 'bg-[#1C1B19]'
      : stage === 3
      ? 'bg-[#3B1216]'
      : 'bg-[#241A15]';

  return (
    <section ref={containerRef} id="section-02" className="relative w-full h-[520vh]">
      <div
        className={`sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${bgClass} text-[#F4F3EF]`}
      >
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-3 sm:pb-6 flex flex-col justify-between">
          <StageRail
            sectionTitle="Edition 02 · Kinetic Shutter"
            stageNames={SEC2_STAGES}
            activeStage={stage}
            dark
            onSelectStage={(idx) => jumpToSectionStage(containerRef.current, idx)}
          />

          <div
            className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-6 items-center my-1 sm:my-2 min-h-0"
            style={{ perspective: '1200px' }}
          >
            {/* LEFT SLOT */}
            <div className="lg:col-span-6 relative h-[32dvh] min-h-[185px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Nocturne Leather Model */}
              <motion.div
                style={{ y: swayY }}
                animate={
                  stage === 0
                    ? {
                        opacity: 1,
                        scale: 1.06,
                        rotateY: 0,
                        x: 0,
                        clipPath: 'inset(22% 0% 22% 0%)',
                      }
                    : stage === 1
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotateY: 0,
                        x: -10,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                    : stage === 2
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotateY: 14,
                        x: 10,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                    : stage === 3
                    ? {
                        opacity: 1,
                        scale: 1.42,
                        rotateY: 0,
                        x: 0,
                        clipPath:
                          'polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)',
                      }
                    : stage === 4
                    ? {
                        opacity: 0.14,
                        scale: 0.78,
                        rotateY: 0,
                        x: -120,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                    : stage === 6
                    ? {
                        opacity: 1,
                        scale: 0.94,
                        rotateY: 8,
                        x: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 180px 180px 8px 8px)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.85,
                        rotateY: 0,
                        x: -80,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={trench.modelImageUrl}
                  alt={`${trench.name} worn by model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Valverde Shearling Aviator Cutout (Stages 4 & 7) */}
              <motion.div
                style={{ y: counterY }}
                animate={
                  stage === 4
                    ? {
                        opacity: 1,
                        y: 0,
                        rotateZ: 0,
                        scale: 1.04,
                        clipPath: 'inset(0% 0% 0% 0% round 16px)',
                      }
                    : stage === 7
                    ? {
                        opacity: 1,
                        y: 0,
                        rotateZ: 0,
                        scale: 0.92,
                        clipPath: 'inset(0% 0% 0% 0% round 4px)',
                      }
                    : {
                        opacity: 0,
                        y: -90,
                        rotateZ: -6,
                        scale: 0.84,
                        clipPath: 'inset(0% 0% 0% 0% round 16px)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={aviator.imageUrl}
                  alt={aviator.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Valverde Shearling Model (Stage 5 Beveled Glide) */}
              <motion.div
                animate={
                  stage === 5
                    ? {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        clipPath: 'polygon(0% 0%, 92% 0%, 100% 100%, 8% 100%)',
                      }
                    : {
                        opacity: 0,
                        x: -140,
                        scale: 0.9,
                        clipPath: 'polygon(0% 0%, 92% 0%, 100% 100%, 8% 100%)',
                      }
                }
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[450px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={aviator.modelImageUrl}
                  alt={`${aviator.name} on model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Stage 7 Left Checkout Card */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#121211]/95 border border-white/20 p-2.5 sm:p-4 transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{aviator.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(aviator.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={aviator} dark onAddToBag={onAddToBag} />
              </div>
            </div>

            {/* RIGHT SLOT */}
            <div className="lg:col-span-6 relative h-[34dvh] min-h-[205px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Nocturne Leather Trench Cutout (Stages 1, 2, 7) */}
              <motion.div
                style={{ y: counterY }}
                animate={
                  stage === 1
                    ? { opacity: 1, rotateY: 0, scale: 1, x: 0 }
                    : stage === 2
                    ? { opacity: 1, rotateY: -14, scale: 1.03, x: -10 }
                    : stage === 7
                    ? { opacity: 1, rotateY: 0, scale: 0.92, x: 0 }
                    : { opacity: 0, rotateY: -20, scale: 0.86, x: 80 }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={trench.imageUrl}
                  alt={trench.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Valverde Aviator Model in Stage 6 Orbit */}
              <motion.div
                style={{ y: swayY }}
                animate={
                  stage === 6
                    ? {
                        opacity: 1,
                        rotateY: -8,
                        scale: 0.96,
                        clipPath: 'inset(0% 0% 0% 0% round 180px 180px 8px 8px)',
                      }
                    : {
                        opacity: 0,
                        rotateY: 0,
                        scale: 0.84,
                        clipPath: 'inset(0% 0% 0% 0% round 180px 180px 8px 8px)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] p-4 overflow-hidden will-change-transform"
              >
                <img
                  src={aviator.modelImageUrl}
                  alt={`${aviator.name} portrait`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Narrative Editorial Panel (Stages 0, 3, 4, 5) */}
              <div
                className={`relative z-20 max-w-md space-y-1.5 sm:space-y-3 lg:space-y-5 px-2 sm:px-4 transition-all duration-400 ${
                  stage === 0 || stage === 3 || stage === 4 || stage === 5
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 pointer-events-none translate-y-4'
                }`}
              >
                <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#C9B9AA]">
                  {stage >= 4 ? aviator.category : trench.category}
                </p>
                <h2 className="font-display text-xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.04] text-balance">
                  {stage >= 4 ? aviator.name : trench.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#D6CEC5] leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {stage >= 4 ? aviator.description : trench.description}
                </p>
                <div className="flex items-baseline gap-3 sm:gap-4 border-t border-white/15 pt-2 sm:pt-4">
                  <span className="font-display text-xl sm:text-3xl font-semibold tabular-nums">
                    {formatEuro(stage >= 4 ? aviator.price : trench.price)}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase text-[#C9B9AA] truncate">
                    {stage >= 4 ? aviator.fabricSpec : trench.fabricSpec}
                  </span>
                </div>
              </div>

              {/* Stage 7 Right Checkout Card */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#121211]/95 border border-white/20 p-2.5 sm:p-4 transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{trench.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(trench.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={trench} dark onAddToBag={onAddToBag} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-white/15 text-[10px] sm:text-[11px]">
            <span className="tracking-[0.12em] sm:tracking-[0.16em] uppercase text-[#C9B9AA] truncate min-w-0 flex-1">
              {stage < 4
                ? `${trench.name} · Drum-Dyed Spanish Nappa`
                : stage < 7
                ? `${aviator.name} · Merino Shearling Collar`
                : 'BRAVELYN Edition 02 Complete · Scroll down to Edition 03'}
            </span>
            {onAddPairToBag && (
              <button
                type="button"
                onClick={() =>
                  onAddPairToBag([
                    { garment: trench, size: trench.defaultSize },
                    { garment: aviator, size: aviator.defaultSize },
                  ])
                }
                className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-[#F4F3EF] text-[#141413] text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase hover:bg-[#B81D24] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Add Leather &amp; Shearling Pair · {formatEuro(trench.price + aviator.price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   SECTION 03 — THE ORBITAL PRISM (Sculpted Charcoal Cape + Toledo Saffron Dress)
   8 Scroll Choreography Beats:
   01 Compass Orbital Circle -> 02 Stepped Architectural Plinth ->
   03 50/50 Vertical Polarity Split -> 04 Wool Squircle Loupe ->
   05 Ochre Octagonal Prism (Saffron Dress) -> 06 Saffron Runway Sweep ->
   07 Mirrored Pill Capsules -> 08 Twin Spec & Bag Stage
   ============================================================================ */
const SEC3_STAGES = [
  'Orbital Compass',
  'Stepped Plinth',
  'Polarity Split',
  'Wool Loupe',
  'Ochre Prism',
  'Saffron Runway',
  'Mirrored Pills',
  'Edition Checkout',
];

function SectionThreeOrbitalPrism({ onAddToBag, onAddPairToBag }: FiveSectionsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const cape = GARMENTS['sculpted-wool-cape'];
  const saffron = GARMENTS['toledo-saffron-dress'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 165, damping: 24, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStage(getStageFromProgress(v));
  });

  const compassRotate = useTransform(smooth, [0, 1], [0, 220]);
  const stepA = useTransform(smooth, [0, 1], [28, -28]);
  const stepB = useTransform(smooth, [0, 1], [-28, 28]);

  const dark = stage >= 6;
  const bgClass =
    stage <= 1
      ? 'bg-[#E5E1D8]'
      : stage <= 3
      ? 'bg-[#DDD7CA]'
      : stage <= 5
      ? 'bg-[#DFCBB3]'
      : 'bg-[#242321]';

  return (
    <section ref={containerRef} id="section-03" className="relative w-full h-[520vh]">
      <div
        className={`sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${bgClass} ${
          dark ? 'text-[#F4F3EF]' : 'text-[#141413]'
        }`}
      >
        {/* 50/50 Polarity Split Backing in Stages 2 & 3 */}
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#242321] transition-transform duration-500 ease-out ${
            stage === 2 || stage === 3 ? 'translate-x-0' : 'translate-x-full'
          }`}
        />

        {/* Rotating Orbital Compass SVG Ring */}
        <motion.svg
          style={{ rotate: compassRotate }}
          animate={{ opacity: stage === 0 || stage === 4 || stage === 6 ? 0.28 : 0.08 }}
          viewBox="0 0 400 400"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[56vw] sm:w-[78vh] h-[56vw] sm:h-[78vh]"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="0.75" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.6" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.6" />
        </motion.svg>

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-3 sm:pb-6 flex flex-col justify-between">
          <StageRail
            sectionTitle="Edition 03 · Orbital Prism"
            stageNames={SEC3_STAGES}
            activeStage={stage}
            dark={dark}
            onSelectStage={(idx) => jumpToSectionStage(containerRef.current, idx)}
          />

          <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-6 items-center my-1 sm:my-2 min-h-0">
            {/* LEFT FRAME */}
            <div className="lg:col-span-6 relative h-[32dvh] min-h-[185px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Sculpted Charcoal Cape Model (Stages 0, 1, 3, 6) */}
              <motion.div
                style={{ y: stepA }}
                animate={
                  stage === 0
                    ? { opacity: 1, scale: 1, clipPath: 'circle(44% at 50% 50%)' }
                    : stage === 1
                    ? { opacity: 1, scale: 0.96, clipPath: 'inset(0% 0% 0% 0% round 0px)' }
                    : stage === 3
                    ? { opacity: 1, scale: 1.44, clipPath: 'inset(0% 0% 0% 0% round 48px)' }
                    : stage === 6
                    ? { opacity: 1, scale: 0.95, clipPath: 'inset(0% 0% 0% 0% round 999px)' }
                    : { opacity: 0, scale: 0.85, clipPath: 'circle(44% at 50% 50%)' }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={cape.modelImageUrl}
                  alt={`${cape.name} model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Sculpted Cape Cutout (Stage 2 Polarity Split & Stage 7 Checkout) */}
              <motion.div
                style={{ y: stepB }}
                animate={
                  stage === 2
                    ? { opacity: 1, scale: 1, rotate: -2 }
                    : stage === 7
                    ? { opacity: 1, scale: 0.92, rotate: 0 }
                    : { opacity: 0, scale: 0.86, rotate: -4 }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={cape.imageUrl}
                  alt={cape.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Toledo Saffron Dress Cutout (Stage 4 Ochre Prism) */}
              <motion.div
                animate={
                  stage === 4
                    ? {
                        opacity: 1,
                        scale: 1.04,
                        clipPath:
                          'polygon(20% 0%, 80% 0%, 100% 25%, 100% 75%, 80% 100%, 20% 100%, 0% 75%, 0% 25%)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.8,
                        clipPath:
                          'polygon(40% 20%, 60% 20%, 80% 40%, 80% 60%, 60% 80%, 40% 80%, 20% 60%, 20% 40%)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={saffron.imageUrl}
                  alt={saffron.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Toledo Saffron Model (Stage 5 Runway) */}
              <motion.div
                animate={
                  stage === 5
                    ? { opacity: 1, x: 0, scale: 1.02, rotate: 0 }
                    : { opacity: 0, x: -90, scale: 0.88, rotate: -3 }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={saffron.modelImageUrl}
                  alt={`${saffron.name} worn by model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Stage 7 Left Checkout Card */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#1D1C1A]/95 border border-white/20 p-2.5 sm:p-4 text-[#F4F3EF] transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{cape.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(cape.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={cape} dark onAddToBag={onAddToBag} />
              </div>
            </div>

            {/* RIGHT FRAME */}
            <div className="lg:col-span-6 relative h-[34dvh] min-h-[205px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Sculpted Cape Cutout (Stage 1 Stepped Plinth) */}
              <motion.div
                style={{ y: stepB }}
                animate={
                  stage === 1
                    ? { opacity: 1, y: 24, scale: 0.96 }
                    : { opacity: 0, y: 70, scale: 0.84 }
                }
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[420px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={cape.imageUrl}
                  alt={cape.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Charcoal Cape Model inverted right on Polarity Split (Stage 2) */}
              <motion.div
                style={{ y: stepA }}
                animate={
                  stage === 2
                    ? { opacity: 1, scale: 0.98 }
                    : { opacity: 0, scale: 0.86 }
                }
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[420px] mx-auto bg-[#F4F3EF] p-4 overflow-hidden will-change-transform"
              >
                <img
                  src={cape.modelImageUrl}
                  alt={`${cape.name} dark contrast`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Saffron Dress Model (Stage 6 Pill) & Cutout (Stage 7 Checkout) */}
              <motion.div
                style={{ y: stepB }}
                animate={
                  stage === 6
                    ? {
                        opacity: 1,
                        scale: 0.96,
                        clipPath: 'inset(0% 0% 0% 0% round 999px)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.84,
                        clipPath: 'inset(0% 0% 0% 0% round 999px)',
                      }
                }
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[420px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={saffron.modelImageUrl}
                  alt={`${saffron.name} mirrored pill`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              <motion.div
                animate={
                  stage === 7
                    ? { opacity: 1, scale: 0.92 }
                    : { opacity: 0, scale: 0.82 }
                }
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[420px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={saffron.imageUrl}
                  alt={saffron.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Typographic Story Panel (Stages 0, 3, 4, 5) */}
              <div
                className={`relative z-20 max-w-md space-y-1.5 sm:space-y-3 lg:space-y-5 px-2 sm:px-4 transition-all duration-400 ${
                  stage === 0 || stage === 3 || stage === 4 || stage === 5
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 pointer-events-none translate-y-4'
                } ${stage === 3 ? 'text-[#F4F3EF]' : ''}`}
              >
                <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase opacity-75">
                  {stage >= 4 ? saffron.category : cape.category}
                </p>
                <h2 className="font-display text-xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.04] text-balance">
                  {stage >= 4 ? saffron.name : cape.name}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85 line-clamp-2 sm:line-clamp-none">
                  {stage >= 4 ? saffron.description : cape.description}
                </p>
                <div className="flex items-baseline gap-3 sm:gap-4 pt-1.5 sm:pt-2 border-t border-current/20">
                  <span className="font-display text-xl sm:text-3xl font-semibold tabular-nums">
                    {formatEuro(stage >= 4 ? saffron.price : cape.price)}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase opacity-70 truncate">
                    {stage >= 4 ? saffron.fabricSpec : cape.fabricSpec}
                  </span>
                </div>
              </div>

              {/* Stage 7 Right Checkout Card */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#1D1C1A]/95 border border-white/20 p-2.5 sm:p-4 text-[#F4F3EF] transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{saffron.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(saffron.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={saffron} dark onAddToBag={onAddToBag} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-current/15 text-[10px] sm:text-[11px]">
            <span className="tracking-[0.12em] sm:tracking-[0.16em] uppercase opacity-75 truncate min-w-0 flex-1">
              {stage < 4
                ? `${cape.name} · Biella Virgin Wool Melton`
                : stage < 7
                ? `${saffron.name} · Burnt Ochre Mulberry Satin`
                : 'BRAVELYN Edition 03 Complete · Scroll down to Edition 04'}
            </span>
            {onAddPairToBag && (
              <button
                type="button"
                onClick={() =>
                  onAddPairToBag([
                    { garment: cape, size: cape.defaultSize },
                    { garment: saffron, size: saffron.defaultSize },
                  ])
                }
                className={`px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  dark
                    ? 'bg-[#F4F3EF] text-[#141413] hover:bg-[#B81D24] hover:text-white'
                    : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#B81D24]'
                }`}
              >
                Add Sculptural Duo · {formatEuro(cape.price + saffron.price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   SECTION 04 — METROPOLITAN HORIZON (Castellana Midnight + Granada Cobalt Coat)
   8 Scroll Choreography Beats:
   01 3D Corridor Approach -> 02 Pinstripe Curtain -> 03 Horizontal Filmstrip Pan ->
   04 Chalk-White Gallery Flash -> 05 Cobalt Arch Portal -> 06 Asymmetric Skewed Model ->
   07 Horizon Floating Elevation -> 08 Tailoring Concierge Lounge
   ============================================================================ */
const SEC4_STAGES = [
  'Corridor Depth',
  'Pinstripe Reveal',
  'Filmstrip Pan',
  'Chalk Inversion',
  'Cobalt Arch',
  'Skewed Runway',
  'Horizon Levitation',
  'Tailoring Lounge',
];

function SectionFourMetropolitanHorizon({
  onAddToBag,
  onAddPairToBag,
}: FiveSectionsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const midnight = GARMENTS['castellana-midnight-blazer'];
  const cobalt = GARMENTS['granada-cobalt-coat'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 165, damping: 24, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStage(getStageFromProgress(v));
  });

  const tunnelScale = useTransform(smooth, [0, 0.25], [0.76, 1.05]);
  const filmX = useTransform(smooth, [0.22, 0.4], [50, -50]);
  const floatA = useTransform(smooth, [0, 1], [-20, 20]);
  const floatB = useTransform(smooth, [0, 1], [20, -20]);

  const dark = stage !== 3;
  const bgClass =
    stage <= 2
      ? 'bg-[#0E1525]'
      : stage === 3
      ? 'bg-[#F3F2ED]'
      : stage <= 6
      ? 'bg-[#122342]'
      : 'bg-[#0B111E]';

  return (
    <section ref={containerRef} id="section-04" className="relative w-full h-[520vh]">
      <div
        className={`sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${bgClass} ${
          dark ? 'text-[#F4F3EF]' : 'text-[#0E1525]'
        }`}
      >
        {/* Subtle Pinstripe Architectural Lines (Stages 0–2) */}
        <div
          className={`pointer-events-none absolute inset-0 grid grid-cols-6 transition-opacity duration-500 ${
            stage <= 2 ? 'opacity-15' : 'opacity-0'
          }`}
        >
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="border-r border-[#9AA9C7]/40 h-full" />
          ))}
        </div>

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-3 sm:pb-6 flex flex-col justify-between">
          <StageRail
            sectionTitle="Edition 04 · Metropolitan Tailoring"
            stageNames={SEC4_STAGES}
            activeStage={stage}
            dark={dark}
            onSelectStage={(idx) => jumpToSectionStage(containerRef.current, idx)}
          />

          <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-6 items-center my-1 sm:my-2 min-h-0">
            {/* LEFT FRAME */}
            <div className="lg:col-span-6 relative h-[32dvh] min-h-[185px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Castellana Midnight Model */}
              <motion.div
                style={{ scale: tunnelScale, x: filmX }}
                className="absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <motion.div
                  animate={
                    stage === 0
                      ? { opacity: 1, scale: 1.02, clipPath: 'inset(0% 8% 0% 8%)' }
                      : stage === 1
                      ? { opacity: 1, scale: 0.96, clipPath: 'inset(0% 0% 0% 0%)' }
                      : stage === 2
                      ? { opacity: 1, scale: 0.98, clipPath: 'inset(0% 0% 0% 0%)' }
                      : stage === 3
                      ? { opacity: 1, scale: 1.4, clipPath: 'inset(0% 0% 0% 0% round 8px)' }
                      : stage === 6
                      ? { opacity: 1, scale: 0.94, clipPath: 'inset(0% 0% 0% 0%)' }
                      : { opacity: 0, scale: 0.84, clipPath: 'inset(0% 0% 0% 0%)' }
                  }
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full max-w-[430px] bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
                >
                  <img
                    src={midnight.modelImageUrl}
                    alt={`${midnight.name} model`}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                  />
                </motion.div>
              </motion.div>

              {/* Granada Cobalt Coat Hanger (Stages 4 & 7) */}
              <motion.div
                style={{ y: floatA }}
                animate={
                  stage === 4
                    ? {
                        opacity: 1,
                        scale: 1.02,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 210px 210px 0px 0px)',
                      }
                    : stage === 7
                    ? {
                        opacity: 1,
                        scale: 0.92,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 4px)',
                      }
                    : {
                        opacity: 0,
                        scale: 0.82,
                        y: 70,
                        clipPath: 'inset(0% 0% 0% 0% round 210px 210px 0px 0px)',
                      }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={cobalt.imageUrl}
                  alt={cobalt.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Granada Cobalt Model (Stage 5 Skewed Runway) */}
              <motion.div
                animate={
                  stage === 5
                    ? { opacity: 1, skewY: 0, scale: 1.02, x: 0 }
                    : { opacity: 0, skewY: -4, scale: 0.88, x: -90 }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={cobalt.modelImageUrl}
                  alt={`${cobalt.name} worn by model`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Stage 7 Left Checkout */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#0E1525]/95 border border-white/20 p-2.5 sm:p-4 text-[#F4F3EF] transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{cobalt.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(cobalt.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={cobalt} dark onAddToBag={onAddToBag} />
              </div>
            </div>

            {/* RIGHT FRAME */}
            <div className="lg:col-span-6 relative h-[34dvh] min-h-[205px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Midnight Blazer Cutout (Stages 1, 2, 7) */}
              <motion.div
                style={{ x: filmX, y: floatB }}
                className="absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <motion.div
                  animate={
                    stage === 1 || stage === 2
                      ? { opacity: 1, scale: 1 }
                      : stage === 7
                      ? { opacity: 1, scale: 0.92 }
                      : { opacity: 0, scale: 0.84 }
                  }
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full max-w-[430px] bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
                >
                  <img
                    src={midnight.imageUrl}
                    alt={midnight.name}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                  />
                </motion.div>
              </motion.div>

              {/* Cobalt Model on Stage 6 Levitation */}
              <motion.div
                style={{ y: floatB }}
                animate={stage === 6 ? { opacity: 1, scale: 0.96 } : { opacity: 0, scale: 0.84 }}
                transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={cobalt.modelImageUrl}
                  alt={`${cobalt.name} tailoured silhouette`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Editorial Story Panel (Stages 0, 3, 4, 5) */}
              <div
                className={`relative z-20 max-w-md space-y-1.5 sm:space-y-3 lg:space-y-5 px-2 sm:px-4 transition-all duration-400 ${
                  stage === 0 || stage === 3 || stage === 4 || stage === 5
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 pointer-events-none translate-y-4'
                }`}
              >
                <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase opacity-75">
                  {stage >= 4 ? cobalt.category : midnight.category}
                </p>
                <h2 className="font-display text-xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.04] text-balance">
                  {stage >= 4 ? cobalt.name : midnight.name}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85 line-clamp-2 sm:line-clamp-none">
                  {stage >= 4 ? cobalt.description : midnight.description}
                </p>
                <div className="flex items-baseline gap-3 sm:gap-4 pt-1.5 sm:pt-2 border-t border-current/20">
                  <span className="font-display text-xl sm:text-3xl font-semibold tabular-nums">
                    {formatEuro(stage >= 4 ? cobalt.price : midnight.price)}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase opacity-70 truncate">
                    {stage >= 4 ? cobalt.fabricSpec : midnight.fabricSpec}
                  </span>
                </div>
              </div>

              {/* Stage 7 Right Checkout */}
              <div
                className={`absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3 max-w-[400px] mx-auto bg-[#0E1525]/95 border border-white/20 p-2.5 sm:p-4 text-[#F4F3EF] transition-all duration-300 z-30 ${
                  stage === 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="flex items-baseline justify-between mb-1.5 sm:mb-2">
                  <span className="text-[11px] sm:text-xs font-semibold">{midnight.name}</span>
                  <span className="text-[11px] sm:text-xs font-semibold tabular-nums">
                    {formatEuro(midnight.price)}
                  </span>
                </div>
                <SizeAndBagBar garment={midnight} dark onAddToBag={onAddToBag} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-current/15 text-[10px] sm:text-[11px]">
            <span className="tracking-[0.12em] sm:tracking-[0.16em] uppercase opacity-75 truncate min-w-0 flex-1">
              {stage < 4
                ? `${midnight.name} · Super 130s Chalk-Stripe`
                : stage < 7
                ? `${cobalt.name} · Silk-Wool Broadcloth`
                : 'BRAVELYN Edition 04 Complete · Scroll down to Edition 05'}
            </span>
            {onAddPairToBag && (
              <button
                type="button"
                onClick={() =>
                  onAddPairToBag([
                    { garment: midnight, size: midnight.defaultSize },
                    { garment: cobalt, size: cobalt.defaultSize },
                  ])
                }
                className={`px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  dark
                    ? 'bg-[#F4F3EF] text-[#0E1525] hover:bg-[#B81D24] hover:text-white'
                    : 'bg-[#0E1525] text-[#F4F3EF] hover:bg-[#B81D24]'
                }`}
              >
                Add Evening Tailoring Set · {formatEuro(midnight.price + cobalt.price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   SECTION 05 — THE BOTANICAL PRISM (Retiro Emerald Silk Finale)
   8 Scroll Choreography Beats:
   01 Emerald Circle Iris -> 02 Diagonal Silk Curtain -> 03 Kinetic Ribbon Tilt ->
   04 Daylight Ivory Flip -> 05 Interactive 50/50 Live Wipe ->
   06 Botanical Sage Arches -> 07 Obsidian Collar Loupe -> 08 Museum Checkout Finale
   ============================================================================ */
const SEC5_STAGES = [
  'Emerald Iris',
  'Diagonal Curtain',
  'Ribbon Tilt',
  'Daylight Ivory',
  'Live Wipe',
  'Botanical Arches',
  'Silk Collar Loupe',
  'Atelier Finale',
];

function SectionFiveBotanicalFinale({ onAddToBag }: FiveSectionsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [wipePercent, setWipePercent] = useState(52);
  const silk = GARMENTS['retiro-emerald-shirt'];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 165, damping: 24, mass: 0.35 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setStage(getStageFromProgress(v));
  });

  const ribbonX = useTransform(smooth, [0, 1], ['12%', '-32%']);
  const archY = useTransform(smooth, [0, 1], [-18, 18]);

  const dark = stage !== 3;
  const bgClass =
    stage <= 2
      ? 'bg-[#0E1F1A]'
      : stage === 3
      ? 'bg-[#F4F3EF]'
      : stage <= 5
      ? 'bg-[#1D382F]'
      : 'bg-[#141413]';

  return (
    <section ref={containerRef} id="section-05" className="relative w-full h-[520vh]">
      <div
        className={`sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${bgClass} ${
          dark ? 'text-[#F4F3EF]' : 'text-[#141413]'
        }`}
      >
        {/* Kinetic Scroll Typography Ribbon (Stages 2 & 4) */}
        <motion.div
          style={{ x: ribbonX }}
          animate={{ opacity: stage === 2 || stage === 4 ? 0.14 : 0 }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap select-none"
        >
          <span className="font-display text-[11vw] font-bold tracking-tight uppercase">
            BRAVELYN HOUSE SILK · RETIRO EMERALD · 22-MOMME MULBERRY ·
          </span>
        </motion.div>

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-3 sm:pb-6 flex flex-col justify-between">
          <StageRail
            sectionTitle="Edition 05 · Botanical Silk"
            stageNames={SEC5_STAGES}
            activeStage={stage}
            dark={dark}
            onSelectStage={(idx) => jumpToSectionStage(containerRef.current, idx)}
          />

          <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-6 items-center my-1 sm:my-2 min-h-0">
            {/* LEFT / INTERACTIVE WIPE & MODEL STAGE */}
            <div className="lg:col-span-6 relative h-[32dvh] min-h-[185px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Retiro Emerald Model */}
              <motion.div
                style={{ y: archY }}
                animate={
                  stage === 0
                    ? { opacity: 1, scale: 1, rotate: 0, clipPath: 'circle(42% at 50% 50%)' }
                    : stage === 1
                    ? {
                        opacity: 1,
                        scale: 0.98,
                        rotate: 0,
                        clipPath: 'polygon(0% 10%, 100% 0%, 100% 90%, 0% 100%)',
                      }
                    : stage === 2
                    ? { opacity: 1, scale: 0.96, rotate: -3.5, clipPath: 'inset(0% 0% 0% 0%)' }
                    : stage === 3
                    ? { opacity: 1, scale: 1.02, rotate: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                    : stage === 5
                    ? {
                        opacity: 1,
                        scale: 0.96,
                        rotate: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 200px 200px 8px 8px)',
                      }
                    : stage === 6
                    ? { opacity: 1, scale: 1.46, rotate: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }
                    : stage === 7
                    ? { opacity: 1, scale: 0.94, rotate: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0, scale: 0.85, rotate: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-3 overflow-hidden will-change-transform"
              >
                <img
                  src={silk.modelImageUrl}
                  alt={`${silk.name} editorial portrait`}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                />
              </motion.div>

              {/* Stage 4 Interactive Live 50/50 Comparison Wipe */}
              <div
                className={`absolute inset-0 max-w-[440px] mx-auto bg-[#F4F3EF] overflow-hidden select-none transition-all duration-350 ${
                  stage === 4
                    ? 'opacity-100 scale-100 pointer-events-auto z-30'
                    : 'opacity-0 scale-95 pointer-events-none -z-10'
                }`}
              >
                <div className="absolute inset-0 p-5 flex items-center justify-center">
                  <img
                    src={silk.imageUrl}
                    alt={silk.name}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04] ${
                      silk.imageCropClass ?? ''
                    }`}
                  />
                </div>
                <div
                  className="absolute inset-0 bg-[#F4F3EF] p-3 flex items-center justify-center"
                  style={{ clipPath: `inset(0 ${100 - wipePercent}% 0 0)` }}
                >
                  <img
                    src={silk.modelImageUrl}
                    alt={`${silk.name} model comparison`}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04]"
                  />
                </div>
                <div
                  className="absolute inset-y-0 w-[2px] bg-[#B81D24] pointer-events-none z-20"
                  style={{ left: `${wipePercent}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#B81D24] text-white flex items-center justify-center shadow-lg">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={wipePercent}
                  onChange={(e) => setWipePercent(Number(e.target.value))}
                  aria-label="Drag to compare model view and emerald silk shirt cutout"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 touch-none"
                />
              </div>
            </div>

            {/* RIGHT / SILK CUTOUT & CHECKOUT STAGE */}
            <div className="lg:col-span-6 relative h-[34dvh] min-h-[205px] sm:h-[40dvh] lg:h-[68vh] flex items-center justify-center">
              {/* Retiro Emerald Shirt Studio Cutout (Stages 1, 2, 3, 5) */}
              <motion.div
                animate={
                  stage === 1
                    ? {
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                        clipPath: 'polygon(0% 0%, 100% 10%, 100% 100%, 0% 90%)',
                      }
                    : stage === 2
                    ? { opacity: 1, scale: 0.96, rotate: 3.5, clipPath: 'inset(0% 0% 0% 0%)' }
                    : stage === 3
                    ? { opacity: 1, scale: 1.02, rotate: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                    : stage === 5
                    ? {
                        opacity: 1,
                        scale: 0.96,
                        rotate: 0,
                        clipPath: 'inset(0% 0% 0% 0% round 200px 200px 8px 8px)',
                      }
                    : { opacity: 0, scale: 0.85, rotate: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                }
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 max-w-[430px] mx-auto bg-[#F4F3EF] p-5 overflow-hidden will-change-transform"
              >
                <img
                  src={silk.imageUrl}
                  alt={silk.name}
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.04] ${
                    silk.imageCropClass ?? ''
                  }`}
                />
              </motion.div>

              {/* Editorial Story & Checkout Panel (Stages 0, 4, 6, 7) */}
              <div
                className={`relative z-20 max-w-md w-full space-y-1.5 sm:space-y-3 lg:space-y-5 px-2 sm:px-4 transition-all duration-400 ${
                  stage === 0 || stage === 4 || stage === 6 || stage === 7
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 pointer-events-none translate-y-4'
                }`}
              >
                <p className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] uppercase opacity-75">
                  BRAVELYN Edition 05 · {silk.category}
                </p>
                <h2 className="font-display text-xl sm:text-3xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.04] text-balance">
                  {silk.name}
                </h2>
                <p
                  className={`text-xs sm:text-sm leading-relaxed opacity-85 line-clamp-2 sm:line-clamp-none ${
                    stage === 7 ? 'hidden sm:block' : ''
                  }`}
                >
                  {silk.description}
                </p>
                <div className="flex items-baseline gap-3 sm:gap-4 pt-1.5 sm:pt-2 border-t border-current/20">
                  <span className="font-display text-xl sm:text-3xl font-semibold tabular-nums">
                    {formatEuro(silk.price)}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase opacity-70 truncate">
                    {silk.fabricSpec}
                  </span>
                </div>

                {stage === 4 && (
                  <div className="flex items-center gap-4 text-[10px] tracking-[0.16em] uppercase pt-1">
                    <button
                      type="button"
                      onClick={() => setWipePercent(92)}
                      className="py-1 underline underline-offset-4 cursor-pointer"
                    >
                      Model
                    </button>
                    <button
                      type="button"
                      onClick={() => setWipePercent(50)}
                      className="py-1 underline underline-offset-4 cursor-pointer"
                    >
                      Split 50/50
                    </button>
                    <button
                      type="button"
                      onClick={() => setWipePercent(8)}
                      className="py-1 underline underline-offset-4 cursor-pointer"
                    >
                      Cutout
                    </button>
                  </div>
                )}

                {stage === 7 && (
                  <div className="pt-1 sm:pt-2">
                    <SizeAndBagBar garment={silk} dark onAddToBag={onAddToBag} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-current/15 text-[10px] sm:text-[11px]">
            <span className="tracking-[0.12em] sm:tracking-[0.16em] uppercase opacity-75 truncate min-w-0 flex-1">
              {silk.name} · BRAVELYN House 22-Momme Mulberry Silk Twill
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                dark
                  ? 'bg-[#F4F3EF] text-[#141413] hover:bg-[#B81D24] hover:text-white'
                  : 'bg-[#141413] text-[#F4F3EF] hover:bg-[#B81D24]'
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Lookbook</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FiveDistinctSections({
  onAddToBag,
  onAddPairToBag,
}: FiveSectionsProps) {
  return (
    <>
      <SectionOneLiquidAtelier
        onAddToBag={onAddToBag}
        onAddPairToBag={onAddPairToBag}
      />
      <SectionTwoKineticShutter
        onAddToBag={onAddToBag}
        onAddPairToBag={onAddPairToBag}
      />
      <SectionThreeOrbitalPrism
        onAddToBag={onAddToBag}
        onAddPairToBag={onAddPairToBag}
      />
      <SectionFourMetropolitanHorizon
        onAddToBag={onAddToBag}
        onAddPairToBag={onAddPairToBag}
      />
      <SectionFiveBotanicalFinale
        onAddToBag={onAddToBag}
        onAddPairToBag={onAddPairToBag}
      />
    </>
  );
}
