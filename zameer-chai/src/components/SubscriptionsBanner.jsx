import React from 'react';
import { CalendarCheck, Flame, Users, Sparkles } from 'lucide-react';

export default function SubscriptionsBanner({ onSelectFlask }) {
  return (
    <section id="subscriptions" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-chai-900 text-cream-50 shadow-xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="p-8 sm:p-12 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron-400/15 px-3 py-1 text-xs font-bold text-saffron-400">
              <Sparkles className="h-3.5 w-3.5" />
              Morning Ritual &amp; Family Flasks
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cream-50 sm:text-4xl">
              Hosting guests or working from home? Get a 500 ml thermal flask in 10 minutes.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream-200/85 sm:text-base">
              Keep chai at 80°C for up to 90 minutes. Every home flask includes baked terracotta
              kulhads, wooden stirrers, and extra ginger-cardamom sachets—zero cleanup needed.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs text-cream-100">
              <div className="flex items-center gap-2 rounded-xl bg-chai-800/70 px-3.5 py-2.5">
                <Users className="h-4 w-4 text-saffron-400 shrink-0" />
                <span>Serves 4 to 8 cups</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-chai-800/70 px-3.5 py-2.5">
                <Flame className="h-4 w-4 text-saffron-400 shrink-0" />
                <span>90-min heat retention</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-chai-800/70 px-3.5 py-2.5">
                <CalendarCheck className="h-4 w-4 text-saffron-400 shrink-0" />
                <span>Daily morning slots</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectFlask('family-flask-500')}
                className="rounded-full bg-saffron-400 px-6 py-3 text-sm font-bold text-chai-950 transition hover:bg-saffron-500"
              >
                Add 500 ml Family Flask · ₹179
              </button>
              <button
                type="button"
                onClick={() => onSelectFlask('chai-party-1000')}
                className="rounded-full border border-cream-200/30 px-6 py-3 text-sm font-semibold text-cream-50 transition hover:bg-chai-800"
              >
                Add 1L Mega Flask · ₹329
              </button>
            </div>
          </div>

          <div className="h-64 lg:col-span-5 lg:h-full">
            <img
              src="/images/kashmiri-chai.jpg"
              alt="Artisanal Kashmiri Pink Chai and brass kettle"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
