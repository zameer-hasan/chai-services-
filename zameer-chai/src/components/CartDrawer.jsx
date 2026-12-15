import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, MapPin, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onQuickAdd,
  selectedZone,
  onPlaceOrder,
}) {
  const [address, setAddress] = useState('Flat 302, Banyan Courtyard, 12th Main');
  const [phone, setPhone] = useState('+91 98450 12345');
  const [payment, setPayment] = useState('upi');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
  const freeDeliveryThreshold = 149;
  const deliveryFee = subtotal === 0 || subtotal >= freeDeliveryThreshold ? 0 : 19;
  const total = subtotal + deliveryFee;
  const amountForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const upsells = MENU_ITEMS.filter((i) => i.id === 'bun-maska' || i.id === 'osmania-pack');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onPlaceOrder({
      items: cart,
      total,
      address: `${address}, ${selectedZone.name}`,
      phone,
      payment,
      eta: selectedZone.eta,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-chai-950/60 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-chai-900/10 bg-cream-100/70 px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-chai-950">Your Chai Tray</h2>
            <p className="text-xs font-medium text-cardamom-700">
              Dispatching from {selectedZone.name} ({selectedZone.eta})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-chai-700 hover:bg-chai-900/10"
            aria-label="Close tray"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-chai-900/20 bg-cream-100/50 p-8 text-center">
              <p className="font-display text-lg font-semibold text-chai-900">
                Your chai tray is empty
              </p>
              <p className="mt-1 text-xs text-chai-600">
                Add a hot kulhad or bun maska—your rider can be at your door in 10 minutes.
              </p>
            </div>
          ) : (
            <>
              {/* Free Delivery Progress */}
              <div className="rounded-2xl bg-cardamom-500/10 p-3.5 text-xs">
                {amountForFreeDelivery > 0 ? (
                  <p className="font-medium text-cardamom-700">
                    Add <strong>₹{amountForFreeDelivery}</strong> more for{' '}
                    <strong>FREE 10-min express delivery</strong>
                  </p>
                ) : (
                  <p className="font-semibold text-cardamom-700 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" />
                    Unlocked: ₹0 Express Delivery applied!
                  </p>
                )}
              </div>

              {/* Line Items */}
              <div className="space-y-3">
                {cart.map((entry) => (
                  <div
                    key={entry.cartKey}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-chai-900/10 bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex-1">
                      <p className="font-display text-sm font-bold text-chai-950">
                        {entry.item.name}
                      </p>
                      {entry.customization && (
                        <p className="mt-0.5 text-[11px] text-chai-600">
                          {entry.customization.vessel} · {entry.customization.sugar} ·{' '}
                          {entry.customization.strength}
                        </p>
                      )}
                      <p className="mt-1.5 text-xs font-bold text-chai-800">
                        ₹{entry.unitPrice * entry.qty}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-chai-900/15 bg-cream-50 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.cartKey, entry.qty - 1)}
                        className="rounded-full p-1 text-chai-800 hover:bg-cream-200"
                        aria-label="Decrease item quantity"
                      >
                        {entry.qty === 1 ? (
                          <Trash2 className="h-3.5 w-3.5 text-red-600" />
                        ) : (
                          <Minus className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-chai-950">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.cartKey, entry.qty + 1)}
                        className="rounded-full p-1 text-chai-800 hover:bg-cream-200"
                        aria-label="Increase item quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Snack Upsells */}
              <div className="pt-1">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-chai-600">
                  <Sparkles className="h-3.5 w-3.5 text-saffron-500" />
                  Best Paired With Your Chai
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {upsells.map((snack) => (
                    <button
                      key={snack.id}
                      type="button"
                      onClick={() => onQuickAdd(snack)}
                      className="flex flex-col justify-between rounded-xl border border-chai-900/10 bg-white p-2.5 text-left transition hover:border-chai-500"
                    >
                      <span className="text-xs font-bold text-chai-900 line-clamp-1">
                        {snack.name}
                      </span>
                      <span className="mt-1 text-[11px] font-semibold text-chai-600">
                        + Add ₹{snack.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Form */}
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-3 border-t border-chai-900/10 pt-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-chai-600">
                    Home Delivery Address
                  </label>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-chai-900/15 bg-white px-3 py-2">
                    <MapPin className="h-4 w-4 shrink-0 text-chai-500" />
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-transparent text-xs font-medium text-chai-950 outline-none"
                      placeholder="Flat / House No., Street"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-chai-600">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-chai-900/15 bg-white px-3 py-2 text-xs font-medium text-chai-950 outline-none focus:border-chai-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-chai-600">
                      Pay Via
                    </label>
                    <select
                      value={payment}
                      onChange={(e) => setPayment(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-chai-900/15 bg-white px-3 py-2 text-xs font-medium text-chai-950 outline-none focus:border-chai-600"
                    >
                      <option value="upi">Instant UPI</option>
                      <option value="cod">Cash on Delivery</option>
                      <option value="card">Card / Wallet</option>
                    </select>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-chai-900/10 bg-cream-100/80 px-6 py-4 space-y-3">
            <div className="space-y-1 text-xs text-chai-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>10-Min Express Delivery</span>
                <span className={deliveryFee === 0 ? 'font-bold text-cardamom-700' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-chai-900/10 pt-1.5 text-sm font-bold text-chai-950">
                <span>Total to Pay</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-chai-900 px-6 py-3.5 text-sm font-bold text-cream-50 shadow-lg transition hover:bg-chai-800"
            >
              <span>Place 10-Min Express Order · ₹{total}</span>
              <ArrowRight className="h-4 w-4 text-saffron-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
