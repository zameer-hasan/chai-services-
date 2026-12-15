import React from 'react';
import { Flame, Clock, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-chai-900/10 bg-chai-950 text-cream-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-cream-50">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-chai-800 text-saffron-400">
                <Flame className="h-4 w-4" />
              </div>
              <span className="font-display text-xl font-bold">Zameer Chai Services</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-cream-200/75">
              Freshly simmered kulhad chai, Kashmiri kahwa, and warm Irani bun maska delivered to
              your home in 10 minutes flat.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-bold uppercase tracking-wider text-saffron-400">Express Hubs</p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-chai-400" />
              Indiranagar · Koramangala · Bandra West · Jubilee Hills
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-chai-400" />
              Brewing Daily: 6:00 AM – 11:30 PM
            </p>
          </div>

          <div className="space-y-2 text-xs md:text-right">
            <p className="font-bold uppercase tracking-wider text-saffron-400">Kettle Support</p>
            <p>hello@zameerchai.in</p>
            <p>+91 80 4123 9900</p>
            <p className="pt-2 text-cream-200/50">
              © {new Date().getFullYear()} Zameer Chai Services. Brewed fresh every 10 minutes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
