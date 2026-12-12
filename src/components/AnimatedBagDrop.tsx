import { AnimatePresence, motion } from 'motion/react';
import { Garment } from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';

export interface DropAnimationEvent {
  id: number;
  garments: Garment[];
}

interface AnimatedBagDropProps {
  event: DropAnimationEvent | null;
}

export function AnimatedBagDrop({ event }: AnimatedBagDropProps) {
  return (
    <AnimatePresence>
      {event && (
        <motion.div
          key={event.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="fixed inset-0 z-50 pointer-events-none flex items-end justify-center pb-6 sm:pb-16"
          aria-live="polite"
        >
          <div className="relative w-72 h-96 flex items-end justify-center scale-[0.82] sm:scale-100 origin-bottom">
            {/* Falling Garment(s) masked cleanly at the top rim of the BRAVELYN bag */}
            <div className="absolute inset-x-0 top-0 bottom-[164px] overflow-hidden flex items-end justify-center z-10">
              {event.garments.map((garment, idx) => (
                <motion.div
                  key={`${event.id}-${garment.id}-${idx}`}
                  initial={{
                    y: -210,
                    x: (idx - (event.garments.length - 1) / 2) * 30,
                    scale: 0.85,
                    rotate: idx % 2 === 0 ? -6 : 6,
                    opacity: 0,
                  }}
                  animate={{
                    y: [-210, -25, 145],
                    scale: [0.85, 0.72, 0.44],
                    rotate: [idx % 2 === 0 ? -6 : 6, 0, idx % 2 === 0 ? 3 : -3],
                    opacity: [0, 1, 1],
                  }}
                  transition={{
                    duration: 0.68,
                    delay: idx * 0.11,
                    times: [0, 0.45, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute bottom-0 w-36 h-48"
                >
                  <GarmentVisual garment={garment} onHanger={false} />
                </motion.div>
              ))}
            </div>

            {/* 3D Luxury BRAVELYN Paper Shopping Bag */}
            <motion.div
              initial={{ y: 180, scale: 0.84, opacity: 0 }}
              animate={{
                y: [180, 0, 8, 0, 0, 180],
                scale: [0.84, 1, 0.98, 1.01, 1, 0.9],
                opacity: [0, 1, 1, 1, 1, 0],
              }}
              transition={{
                duration: 1.85,
                times: [0, 0.22, 0.48, 0.56, 0.82, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-52 h-56 drop-shadow-[0_26px_38px_rgba(20,20,19,0.22)]"
            >
              {/* Back Interior Rim of Bag (behind falling garment) */}
              <svg
                viewBox="0 0 220 240"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="bagFront" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="70%" stopColor="#F5F3EE" />
                    <stop offset="100%" stopColor="#EAE6DD" />
                  </linearGradient>
                  <linearGradient id="bagSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E4E0D6" />
                    <stop offset="100%" stopColor="#D6D1C5" />
                  </linearGradient>
                </defs>

                {/* Back Cord Handle */}
                <path
                  d="M78 52 C78 14, 142 14, 142 52"
                  fill="none"
                  stroke="#2B2A28"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />

                {/* Dark Interior Opening */}
                <polygon
                  points="26,56 178,50 198,66 44,72"
                  fill="#262421"
                />

                {/* Right Gusset Side Fold */}
                <polygon
                  points="178,50 198,66 198,224 176,232"
                  fill="url(#bagSide)"
                  stroke="#CEC8BA"
                  strokeWidth="0.9"
                />
                <line
                  x1="188"
                  y1="58"
                  x2="188"
                  y2="228"
                  stroke="#C4BEB0"
                  strokeWidth="0.9"
                />

                {/* Main White Front Face */}
                <polygon
                  points="26,56 178,50 176,232 24,226"
                  fill="url(#bagFront)"
                  stroke="#DDD8CC"
                  strokeWidth="1"
                />

                {/* Subtle top fold line */}
                <line
                  x1="26"
                  y1="66"
                  x2="178"
                  y2="60"
                  stroke="#E8E4DA"
                  strokeWidth="0.8"
                />

                {/* BRAVELYN Logo Printed on Front Face */}
                <image
                  href="/src/assets/images/bravelyn-logo.png"
                  x="39"
                  y="130"
                  width="124"
                  height="33"
                  preserveAspectRatio="xMidYMid meet"
                />

                {/* Front Cord Handle */}
                <path
                  d="M68 62 C68 18, 134 18, 134 60"
                  fill="none"
                  stroke="#141413"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />
                {/* Handle Eyelets */}
                <circle cx="68" cy="63" r="2.6" fill="#141413" />
                <circle cx="134" cy="60" r="2.6" fill="#141413" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
