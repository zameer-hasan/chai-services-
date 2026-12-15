import React, { useState } from 'react';
import { X, Plus, Minus, Sparkles } from 'lucide-react';
import { CUSTOM_OPTIONS } from '../data/menuData';

export default function CustomizeModal({ item, onClose, onConfirm }) {
  const [vessel, setVessel] = useState(CUSTOM_OPTIONS.vessel[0]);
  const [sugar, setSugar] = useState(CUSTOM_OPTIONS.sugar[2]);
  const [strength, setStrength] = useState(CUSTOM_OPTIONS.strength[0]);
  const [qty, setQty] = useState(1);

  if (!item) return null;

  const unitPrice = item.price + vessel.extra;
  const totalPrice = unitPrice * qty;

  const handleConfirm = () => {
    onConfirm({
      item,
      qty,
      unitPrice,
      customization: {
        vessel: vessel.label,
        sugar: sugar.label,
        strength: strength.label,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-chai-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-chai-900/10 bg-cream-100/70 px-6 py-4">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-chai-600">
              <Sparkles className="h-3.5 w-3.5 text-saffron-500" />
              Brewed Fresh to Your Taste
            </span>
            <h3 className="mt-0.5 font-display text-xl font-bold text-chai-950">{item.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-chai-600 hover:bg-chai-900/10"
            aria-label="Close customization modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Options */}
        <div className="max-h-[70vh] space-y-6 overflow-y-auto px-6 py-5">
          {/* Vessel */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-chai-700">
              1. Serving Cup Style
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {CUSTOM_OPTIONS.vessel.map((opt) => {
                const selected = vessel.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVessel(opt)}
                    className={`rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-chai-700 bg-chai-800 text-cream-50 shadow-sm'
                        : 'border-chai-900/15 bg-white text-chai-900 hover:border-chai-400'
                    }`}
                  >
                    <p className="text-xs font-bold">{opt.label}</p>
                    <p className={`mt-0.5 text-[11px] ${selected ? 'text-chai-200' : 'text-chai-500'}`}>
                      {opt.extra > 0 ? `+₹${opt.extra}` : opt.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sugar */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-chai-700">
              2. Sweetness Level
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CUSTOM_OPTIONS.sugar.map((opt) => {
                const selected = sugar.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSugar(opt)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-chai-700 bg-chai-800 text-cream-50'
                        : 'border-chai-900/15 bg-white text-chai-900 hover:border-chai-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Strength */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-chai-700">
              3. Kettle Strength & Spice
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {CUSTOM_OPTIONS.strength.map((opt) => {
                const selected = strength.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStrength(opt)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-chai-700 bg-chai-800 text-cream-50'
                        : 'border-chai-900/15 bg-white text-chai-900 hover:border-chai-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-chai-900/10 bg-cream-100/60 px-6 py-4">
          <div className="flex items-center gap-3 rounded-full border border-chai-900/15 bg-white px-2 py-1">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="rounded-full p-1 text-chai-800 hover:bg-cream-100"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-chai-950">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="rounded-full p-1 text-chai-800 hover:bg-cream-100"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 rounded-full bg-chai-900 px-6 py-3 text-sm font-bold text-cream-50 shadow-md transition hover:bg-chai-800"
          >
            Add to Tray · ₹{totalPrice}
          </button>
        </div>
      </div>
    </div>
  );
}
