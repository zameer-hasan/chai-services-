import React from 'react';
import { Star, Plus, SlidersHorizontal, Clock } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

export default function MenuSection({
  items,
  activeCategory,
  onCategoryChange,
  onQuickAdd,
  onCustomize,
}) {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-chai-600">
            Freshly Simmered Express Menu
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-chai-950 sm:text-4xl">
            Order your daily cup &amp; crispy pairings
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-chai-900 text-cream-50 shadow-sm'
                    : 'border border-chai-900/15 bg-cream-100/70 text-chai-800 hover:bg-cream-200/70'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-chai-900/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Card Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-cream-100">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chai-950/60 via-transparent to-transparent" />

              {item.badge && (
                <span className="absolute left-3.5 top-3.5 rounded-full bg-cream-50/95 px-3 py-1 text-[11px] font-bold text-chai-900 shadow-sm backdrop-blur-sm">
                  {item.badge}
                </span>
              )}

              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-cream-50">
                <span className="inline-flex items-center gap-1 rounded-full bg-chai-950/75 px-2.5 py-1 font-medium backdrop-blur-sm">
                  <Clock className="h-3 w-3 text-saffron-400" />
                  {item.prepMins + 6} min total ETA
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-chai-950/75 px-2.5 py-1 font-bold backdrop-blur-sm">
                  <Star className="h-3 w-3 fill-saffron-400 text-saffron-400" />
                  {item.rating}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-chai-950 leading-snug">
                  {item.name}
                </h3>
                <span className="shrink-0 font-display text-lg font-bold text-chai-800">
                  ₹{item.price}
                </span>
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-chai-700">
                {item.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-cream-100 px-2 py-0.5 text-[11px] font-medium text-chai-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="mt-5 flex items-center gap-2.5 border-t border-chai-900/10 pt-4">
                {item.customizable && (
                  <button
                    type="button"
                    onClick={() => onCustomize(item)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-chai-900/20 px-3.5 py-2.5 text-xs font-semibold text-chai-800 transition hover:border-chai-600 hover:bg-cream-100"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Customize</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onQuickAdd(item)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-chai-900 px-4 py-2.5 text-xs font-bold text-cream-50 transition hover:bg-chai-800"
                >
                  <Plus className="h-4 w-4 text-saffron-400" />
                  <span>Quick Add · ₹{item.price}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
