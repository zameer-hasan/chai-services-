import React from 'react';
import { ArrowRight, Clock, ShieldCheck, Thermometer, Sparkles } from 'lucide-react';

export default function HeroSection({ selectedZone, onQuickOrderMasala }) {
  return (
    <section id="top" className="relative overflow-hidden bg-chai-950 text-cream-50">
      {/* Background Image with Atmospheric Scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-chai.jpg"
          alt="Steaming handcrafted terracotta kulhad of Zameer Masala Chai"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-chai-950 via-chai-950/85 to-chai-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-chai-950/80 via-transparent to-chai-950/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          {/* Live Hub Status Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron-400/30 bg-chai-900/75 px-3.5 py-1.5 text-xs font-medium text-cream-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              Kettle Live in <strong className="text-saffron-400">{selectedZone.name}</strong> ·{' '}
              {selectedZone.eta} doorstep delivery
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-cream-50 sm:text-5xl lg:text-6xl leading-[1.08]">
            Piping hot kettle chai at home in{' '}
            <span className="font-script text-5xl font-normal text-saffron-400 sm:text-6xl lg:text-7xl">
              10 minutes.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-200/90 sm:text-lg">
            No premixes. No lukewarm plastic cups. Zameer Chai Services simmers fresh Assam leaves,
            hand-pounded cardamom, and crushed ginger per order—dispatched in thermal-sealed clay
            kulhads straight to your home.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-6 py-3.5 text-sm font-bold text-chai-950 shadow-lg shadow-chai-950/40 transition hover:bg-saffron-500"
            >
              <span>Explore Chai Menu</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onQuickOrderMasala}
              className="inline-flex items-center gap-2 rounded-full border border-cream-200/30 bg-chai-900/60 px-6 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition hover:border-saffron-400/60 hover:bg-chai-900/90"
            >
              <Sparkles className="h-4 w-4 text-saffron-400" />
              <span>Quick Add Royal Masala · ₹49</span>
            </button>
          </div>

          {/* Key Service Guarantees */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-cream-100/15 pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-chai-800/80 p-2 text-saffron-400">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-cream-50">10-Min Guarantee</p>
                <p className="text-xs text-cream-200/75">Or your next kulhad is free</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-chai-800/80 p-2 text-saffron-400">
                <Thermometer className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-cream-50">82°C Thermal Seal</p>
                <p className="text-xs text-cream-200/75">Zero-spill insulated sleeves</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-chai-800/80 p-2 text-saffron-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-cream-50">Zero Delivery Fee</p>
                <p className="text-xs text-cream-200/75">On home orders above ₹149</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
