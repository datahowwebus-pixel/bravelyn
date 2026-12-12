import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, Trash2, X, CheckCircle2, ArrowLeft } from 'lucide-react';
import { BagItem, GarmentSize, formatEuro } from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (garmentId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (garmentId: string, size: GarmentSize) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 250;

export function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [orderNumber, setOrderNumber] = useState('BRV-4092');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.garment.price * item.quantity,
    0
  );
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingFee = items.length === 0 || qualifiesFreeShipping ? 0 : 18;
  const grandTotal = subtotal + shippingFee;

  const handleClose = () => {
    onClose();
    if (step === 'confirmed') {
      window.setTimeout(() => setStep('bag'), 300);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `BRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(code);
    setConfirmedTotal(grandTotal);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#141413]/40 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag"
            className="relative z-10 w-full max-w-md h-[100dvh] bg-[#F4F3EF] border-l border-[#D6D1C5] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="h-16 px-4 sm:px-6 border-b border-[#D6D1C5] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Back to bag"
                    className="p-1 text-[#6D6A63] hover:text-[#141413] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-display text-sm font-bold tracking-[0.16em] uppercase text-[#141413]">
                  {step === 'bag'
                    ? 'Shopping Bag'
                    : step === 'checkout'
                    ? 'Client Details'
                    : 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="w-9 h-9 flex items-center justify-center text-[#6D6A63] hover:text-[#141413] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6">
              {step === 'confirmed' ? (
                <div className="py-10 space-y-5">
                  <img
                    src="/src/assets/images/bravelyn-logo.png"
                    alt="BRAVELYN"
                    className="h-6 w-auto object-contain mb-3"
                  />
                  <div className="inline-flex items-center gap-2 text-[#141413]">
                    <CheckCircle2 className="w-5 h-5 text-[#B81D24]" />
                    <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                      Order #{orderNumber} Confirmed
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#141413]">
                    Preparing BRAVELYN Shipment
                  </h3>
                  <p className="text-sm text-[#6D6A63] leading-relaxed">
                    Thank you{fullName ? `, ${fullName}` : ''}. Your garments are
                    being steamed, pressed, and packed in signature BRAVELYN
                    cotton garment bags.
                  </p>
                  <div className="border-t border-b border-[#D6D1C5] py-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#6D6A63]">Dispatch Window</span>
                      <span className="font-medium text-[#141413]">
                        24 Hours · Insured Courier
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6D6A63]">Total Settled</span>
                      <span className="font-semibold tabular-nums text-[#141413]">
                        {formatEuro(confirmedTotal)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="w-full h-11 bg-[#141413] text-[#F4F3EF] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2C2B28] transition-colors cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <img
                    src="/src/assets/images/bravelyn-logo.png"
                    alt="BRAVELYN"
                    className="h-7 w-auto object-contain mb-5"
                  />
                  <p className="font-display text-lg font-semibold text-[#141413]">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-[#6D6A63] mt-2 max-w-[240px] leading-relaxed">
                    Add pieces from the Lookbook or explore garments directly on
                    The Rail.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 px-6 py-2.5 bg-[#141413] text-[#F4F3EF] text-xs font-semibold tracking-[0.16em] uppercase cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : step === 'bag' ? (
                <div className="space-y-6">
                  {/* Free Shipping Progress */}
                  <div className="pb-4 border-b border-[#D6D1C5]">
                    <p className="text-[11px] font-medium tracking-[0.08em] text-[#6D6A63]">
                      {qualifiesFreeShipping
                        ? 'Complimentary express courier & garment bag unlocked.'
                        : `Add ${formatEuro(
                            remainingForFreeShipping
                          )} more for complimentary shipping.`}
                    </p>
                    <div className="mt-2 h-1 w-full bg-[#D6D1C5] overflow-hidden">
                      <div
                        className="h-full bg-[#141413] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            100,
                            (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-[#D6D1C5]">
                    {items.map(({ garment, size, quantity }) => (
                      <li
                        key={`${garment.id}-${size}`}
                        className="py-4 flex gap-4 items-start"
                      >
                        <div className="w-20 h-24 bg-[#E3DFD4] p-2 shrink-0 flex items-center justify-center">
                          <GarmentVisual garment={garment} onHanger={false} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#141413] truncate">
                              {garment.name}
                            </h3>
                            <span className="text-sm font-semibold tabular-nums text-[#141413]">
                              {formatEuro(garment.price * quantity)}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#6D6A63] mt-0.5 uppercase tracking-wider">
                            Size {size} · {formatEuro(garment.price)}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#CFCAC0]">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(garment.id, size, -1)
                                }
                                aria-label={`Decrease quantity for ${garment.name}`}
                                className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center text-[#141413] hover:bg-[#E3DFD4] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-medium tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(garment.id, size, 1)}
                                aria-label={`Increase quantity for ${garment.name}`}
                                className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center text-[#141413] hover:bg-[#E3DFD4] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(garment.id, size)}
                              aria-label={`Remove ${garment.name}`}
                              className="p-2 text-[#6D6A63] hover:text-[#B81D24] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <form
                  id="checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6D6A63] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Elena Vance"
                      className="w-full h-11 sm:h-10 px-3 bg-white/70 border border-[#CFCAC0] text-base sm:text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6D6A63] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@bravelyn.com"
                      className="w-full h-11 sm:h-10 px-3 bg-white/70 border border-[#CFCAC0] text-base sm:text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6D6A63] mb-1.5"
                    >
                      Shipping Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Calle de Velázquez 42"
                      className="w-full h-11 sm:h-10 px-3 bg-white/70 border border-[#CFCAC0] text-base sm:text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6D6A63] mb-1.5"
                    >
                      City & Postal Code
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="Madrid 28001"
                      className="w-full h-11 sm:h-10 px-3 bg-white/70 border border-[#CFCAC0] text-base sm:text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>

                  <p className="text-[11px] text-[#6D6A63] pt-2 leading-relaxed">
                    Cash on Delivery or BRAVELYN Concierge Invoice settled upon courier
                    handoff. Free returns within 30 days.
                  </p>
                </form>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="p-4 sm:p-6 border-t border-[#D6D1C5] bg-[#E3DFD4]/60 space-y-3 shrink-0">
                <div className="flex justify-between text-xs text-[#6D6A63]">
                  <span>Shipping</span>
                  <span className="tabular-nums font-medium text-[#141413]">
                    {shippingFee === 0 ? 'Complimentary' : formatEuro(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#141413]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatEuro(grandTotal)}</span>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full h-11 bg-[#141413] text-[#ECE9E0] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#2C2B28] transition-colors cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full h-11 bg-[#B81D24] text-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#9E171D] transition-colors cursor-pointer"
                  >
                    Confirm Order · {formatEuro(grandTotal)}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
