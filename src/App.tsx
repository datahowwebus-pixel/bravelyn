import { useEffect, useRef, useState } from 'react';
import {
  BagItem,
  GARMENTS,
  Garment,
  GarmentSize,
} from './data/catalog';
import { Header } from './components/Header';
import { LookbookHero } from './components/LookbookHero';
import { TheRailSection } from './components/TheRailSection';
import { FiveDistinctSections } from './components/FiveDistinctSections';
import {
  AnimatedBagDrop,
  DropAnimationEvent,
} from './components/AnimatedBagDrop';
import { BagDrawer } from './components/BagDrawer';
import { AtelierFooter } from './components/AtelierFooter';

const STORAGE_KEY = 'bravelyn_shopping_bag_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as {
        garmentId: string;
        size: GarmentSize;
        quantity: number;
      }[];
      return parsed
        .map((entry) => {
          const garment = GARMENTS[entry.garmentId];
          if (!garment) return null;
          return {
            garment,
            size: entry.size,
            quantity: Math.max(1, entry.quantity),
          };
        })
        .filter((x): x is BagItem => x !== null);
    } catch {
      return [];
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedRailGarment, setSelectedRailGarment] =
    useState<Garment | null>(null);
  const [dropEvent, setDropEvent] = useState<DropAnimationEvent | null>(null);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const dropTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const compact = bagItems.map((item) => ({
        garmentId: item.garment.id,
        size: item.size,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    const urls = new Set<string>([
      '/src/assets/images/bravelyn-logo.png',
      '/src/assets/images/bravelyn-logo-ivory.png',
    ]);
    Object.values(GARMENTS).forEach((g) => {
      if (g.imageUrl) urls.add(g.imageUrl);
      if (g.modelImageUrl) urls.add(g.modelImageUrl);
    });
    urls.forEach((src) => {
      const img = new window.Image();
      img.decoding = 'sync';
      img.src = src;
    });
  }, []);

  const triggerBagDrop = (garments: Garment[]) => {
    if (dropTimerRef.current !== null) {
      window.clearTimeout(dropTimerRef.current);
    }
    const id = Date.now();
    setDropEvent({ id, garments });
    setBagPulseKey((k) => k + 1);
    dropTimerRef.current = window.setTimeout(() => {
      setDropEvent(null);
    }, 1900);
  };

  const addItemToBag = (
    garment: Garment,
    size: GarmentSize,
    quantity = 1
  ) => {
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.garment.id === garment.id && item.size === size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
        };
        return next;
      }
      return [...prev, { garment, size, quantity }];
    });
    triggerBagDrop([garment]);
  };

  const addLookToBag = (items: { garment: Garment; size: GarmentSize }[]) => {
    setBagItems((prev) => {
      const next = [...prev];
      items.forEach(({ garment, size }) => {
        const idx = next.findIndex(
          (entry) => entry.garment.id === garment.id && entry.size === size
        );
        if (idx > -1) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ garment, size, quantity: 1 });
        }
      });
      return next;
    });
    triggerBagDrop(items.map((i) => i.garment));
  };

  const updateBagQuantity = (
    garmentId: string,
    size: GarmentSize,
    delta: number
  ) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.garment.id === garmentId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeBagItem = (garmentId: string, size: GarmentSize) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.garment.id === garmentId && item.size === size)
      )
    );
  };

  const handleInspectFromLookbook = (garmentId: string) => {
    const railTarget = GARMENTS[garmentId];
    const railSection = document.getElementById('the-rail');
    if (railSection) {
      railSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (railTarget) {
      window.setTimeout(() => {
        setSelectedRailGarment(railTarget);
      }, 450);
    }
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#141413]">
      <Header
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        bagPulseKey={bagPulseKey}
      />

      <main>
        {/* 1. Lookbook Hero Section */}
        <LookbookHero
          onAddToBag={(garment, size) => addItemToBag(garment, size, 1)}
          onAddLookToBag={addLookToBag}
          onInspectLookOnRail={handleInspectFromLookbook}
        />

        {/* 2. The Rail Directly Below Hero */}
        <TheRailSection
          selectedGarment={selectedRailGarment}
          onSelectGarment={setSelectedRailGarment}
          onAddToBag={addItemToBag}
        />

        {/* 3. Five Distinct Immediate-Render Scroll Sections */}
        <FiveDistinctSections
          onAddToBag={(garment, size) => addItemToBag(garment, size, 1)}
          onAddPairToBag={addLookToBag}
        />

        <AtelierFooter />
      </main>

      <AnimatedBagDrop event={dropEvent} />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={updateBagQuantity}
        onRemoveItem={removeBagItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
