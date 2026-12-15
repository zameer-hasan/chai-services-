import React, { useEffect, useState } from 'react';
import { X, Flame, PackageCheck, Bike, CheckCircle2, PhoneCall, FastForward } from 'lucide-react';

const STAGES = [
  { threshold: 450, label: 'Simmering in Brass Kettle', sub: 'Crushing fresh ginger & Assam leaves', icon: Flame },
  { threshold: 360, label: 'Sealed in Thermal Kulhad', sub: 'Locked at 82°C inside spill-proof sleeve', icon: PackageCheck },
  { threshold: 60, label: 'Rider Aarav En Route', sub: '0.7 km away · Taking express lane', icon: Bike },
  { threshold: 0, label: 'Delivered Hot at Your Door!', sub: 'Enjoy your Zameer Chai Services order', icon: CheckCircle2 },
];

export default function LiveOrderTracker({ order, isOpen, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(540); // 9:00 countdown

  useEffect(() => {
    if (!order) return;
    setSecondsLeft(540);
  }, [order]);

  useEffect(() => {
    if (!order || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [order, secondsLeft]);

  if (!order || !isOpen) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  let currentStageIdx = 0;
  if (secondsLeft <= 0) currentStageIdx = 3;
  else if (secondsLeft <= 360) currentStageIdx = 2;
  else if (secondsLeft <= 450) currentStageIdx = 1;

  const progressPct = Math.min(100, Math.round(((540 - secondsLeft) / 540) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-chai-950/65 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-cream-50 shadow-2xl">
        {/* Top Banner */}
        <div className="flex items-center justify-between bg-chai-900 px-6 py-5 text-cream-50">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-saffron-400">
              Order #{order.id} · Express Dispatch
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold">
              {secondsLeft === 0 ? 'Chai Has Arrived!' : `Arriving in ${mins}:${secs}`}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-chai-800 p-2 text-cream-100 hover:bg-chai-700"
            aria-label="Close live tracker"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-cream-200">
          <div
            className="h-full bg-cardamom-600 transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-6 space-y-5">
          {/* Stages */}
          <div className="space-y-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const done = idx < currentStageIdx;
              const active = idx === currentStageIdx;
              return (
                <div
                  key={stage.label}
                  className={`flex items-center gap-3.5 rounded-2xl border p-3.5 transition ${
                    active
                      ? 'border-chai-600 bg-chai-50 shadow-sm'
                      : done
                      ? 'border-cardamom-500/30 bg-cardamom-500/10'
                      : 'border-chai-900/10 bg-white opacity-55'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? 'bg-chai-800 text-saffron-400'
                        : done
                        ? 'bg-cardamom-600 text-cream-50'
                        : 'bg-cream-200 text-chai-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-chai-950">{stage.label}</p>
                    <p className="text-xs text-chai-600">{stage.sub}</p>
                  </div>
                  {active && secondsLeft > 0 && (
                    <span className="rounded-full bg-saffron-400/20 px-2.5 py-0.5 text-[11px] font-bold text-chai-800">
                      Live
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl border border-chai-900/10 bg-white p-4 text-xs text-chai-700">
            <div className="flex items-center justify-between font-bold text-chai-950">
              <span>Delivering to</span>
              <span>₹{order.total} Paid ({order.payment.toUpperCase()})</span>
            </div>
            <p className="mt-1 text-chai-600">{order.address}</p>
            <p className="mt-2 font-medium text-chai-800">
              {order.items.map((e) => `${e.qty}x ${e.item.name}`).join(' · ')}
            </p>
          </div>

          {/* Demo Helper Controls */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setSecondsLeft((s) => Math.max(0, s - 120))}
              disabled={secondsLeft === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-chai-900/20 px-4 py-2 text-xs font-semibold text-chai-800 hover:bg-cream-100 disabled:opacity-40"
            >
              <FastForward className="h-3.5 w-3.5" />
              <span>Simulate +2 Min</span>
            </button>

            <a
              href="tel:+919845012345"
              className="inline-flex items-center gap-1.5 rounded-full bg-chai-900 px-4 py-2 text-xs font-bold text-cream-50 hover:bg-chai-800"
            >
              <PhoneCall className="h-3.5 w-3.5 text-saffron-400" />
              <span>Call Rider Aarav</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
