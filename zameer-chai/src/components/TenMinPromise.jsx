import React from 'react';
import { Flame, PackageCheck, Bike, Home } from 'lucide-react';

const STEPS = [
  {
    time: '00:00 – 03:00',
    title: 'Simmered to Order',
    desc: 'Fresh Assam CTC leaves, whole crushed ginger, and green cardamom simmer in brass kettles—never pre-brewed.',
    icon: Flame,
  },
  {
    time: '03:00 – 04:00',
    title: 'Kulhad Thermal Lock',
    desc: 'Poured into baked terracotta kulhads and sealed inside a foil-lined spill-proof thermal sleeve.',
    icon: PackageCheck,
  },
  {
    time: '04:00 – 09:00',
    title: 'Hyperlocal Rider Dash',
    desc: 'Our dedicated chai riders wait within 1.5 km of your neighborhood hub for zero-detour straight dispatch.',
    icon: Bike,
  },
  {
    time: 'Under 10:00',
    title: '82°C at Your Doorstep',
    desc: 'Handed to you piping hot with aromatic steam, ready to pour or sip right on your sofa or balcony.',
    icon: Home,
  },
];

export default function TenMinPromise() {
  return (
    <section id="promise" className="border-y border-chai-900/10 bg-cream-100/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-chai-600">
              How 10-Minute Delivery Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-chai-950 sm:text-4xl">
              From brass kettle to your living room in 600 seconds.
            </h2>
          </div>
          <p className="max-w-md text-sm text-chai-700">
            Micro-kitchens stationed inside residential pockets allow us to brew fresh after you
            tap order and still beat the 10-minute clock.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative rounded-2xl border border-chai-900/10 bg-cream-50 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-chai-100 text-chai-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-cream-200/80 px-2.5 py-1 text-[11px] font-bold text-chai-800">
                    {step.time}
                  </span>
                </div>
                <p className="mt-5 text-xs font-semibold text-chai-500">STEP 0{index + 1}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-chai-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-chai-700">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
