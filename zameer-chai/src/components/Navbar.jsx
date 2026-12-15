import React, { useState } from 'react';
import { MapPin, ShoppingBag, Clock, ChevronDown, Flame } from 'lucide-react';
import { DELIVERY_ZONES } from '../data/menuData';

export default function Navbar({
  selectedZone,
  onSelectZone,
  cartCount,
  onOpenCart,
  activeOrder,
  onOpenTracker,
}) {
  const [zoneOpen, setZoneOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-chai-900/10 bg-cream-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chai-800 text-saffron-400 shadow-sm transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold italic tracking-tight text-chai-950 sm:text-2xl">
                Zameer Chai
              </span>
              <span className="hidden rounded-full bg-cardamom-500/15 px-2 py-0.5 text-[11px] font-semibold text-cardamom-700 sm:inline-block">
                10-Min Express
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-chai-600 uppercase">
              Services · Kettle to Doorstep
            </p>
          </div>
        </a>

        {/* Delivery Zone Switcher */}
        <div className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setZoneOpen((prev) => !prev)}
            className="flex items-center gap-2.5 rounded-full border border-chai-900/15 bg-cream-100/80 px-4 py-2 text-left text-xs transition hover:border-chai-500/50 hover:bg-cream-100"
          >
            <MapPin className="h-4 w-4 text-chai-600 shrink-0" />
            <div>
              <span className="block font-semibold text-chai-900 leading-tight">
                {selectedZone.name}
              </span>
              <span className="text-[11px] text-cardamom-700 font-medium">
                Arriving in {selectedZone.eta} · {selectedZone.hub}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-chai-600 ml-1" />
          </button>

          {zoneOpen && (
            <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-chai-900/10 bg-cream-50 p-2 shadow-xl">
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-chai-500">
                Select 10-Min Express Hub
              </p>
              {DELIVERY_ZONES.map((zone) => {
                const active = zone.id === selectedZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      onSelectZone(zone);
                      setZoneOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition ${
                      active
                        ? 'bg-chai-800 text-cream-50'
                        : 'text-chai-900 hover:bg-cream-100'
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{zone.name}</p>
                      <p className={active ? 'text-chai-200' : 'text-chai-500'}>
                        {zone.hub}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ${
                        active
                          ? 'bg-saffron-400 text-chai-950'
                          : 'bg-cardamom-500/15 text-cardamom-700'
                      }`}
                    >
                      {zone.eta}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Navigation + Actions */}
        <div className="flex items-center gap-3">
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-chai-700 mr-2">
            <a href="#menu" className="hover:text-chai-950 transition">
              Menu
            </a>
            <a href="#promise" className="hover:text-chai-950 transition">
              10-Min Promise
            </a>
            <a href="#subscriptions" className="hover:text-chai-950 transition">
              Home Flasks
            </a>
          </nav>

          {activeOrder && (
            <button
              type="button"
              onClick={onOpenTracker}
              className="flex items-center gap-1.5 rounded-full bg-cardamom-600 px-3.5 py-2 text-xs font-semibold text-cream-50 shadow-sm hover:bg-cardamom-700 transition"
            >
              <Clock className="h-3.5 w-3.5 animate-pulse" />
              <span>Track Order</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full bg-chai-900 px-4 py-2 text-sm font-semibold text-cream-50 shadow-sm transition hover:bg-chai-800"
          >
            <ShoppingBag className="h-4 w-4 text-saffron-400" />
            <span>Tray</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron-400 px-1.5 text-xs font-bold text-chai-950">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
