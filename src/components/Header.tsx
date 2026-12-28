import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACTS } from '../data/businessData';
import { AljuvaLogo } from './AljuvaLogo';
import { trackEvent } from '../utils/analytics';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#pradzia', label: 'Pradžia' },
  { href: '#autoservisas', label: 'Autoservisas' },
  { href: '#kitos-paslaugos', label: 'Kitos paslaugos' },
  { href: '#nuoma', label: 'Nuoma' },
  { href: '#apie-mus', label: 'Apie mus' },
  { href: '#kontaktai', label: 'Kontaktai' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#151A20]/96 backdrop-blur-sm border-b border-[#2C3540]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#pradzia"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md"
          aria-label="Aljuva – pradžia"
        >
          <AljuvaLogo variant="light" />
        </a>

        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Pagrindinė navigacija"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#DCE3EA] hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#F39A28] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              trackEvent('booking_open', { source: 'header' });
              onOpenBooking();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Registruotis remontui
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#2C3540] text-white hover:bg-[#1E252E] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobilioji navigacija"
          className="lg:hidden bg-[#151A20] border-t border-[#2C3540] px-4 pt-3 pb-5"
        >
          <div className="flex flex-col divide-y divide-[#2C3540]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#DCE3EA] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('booking_open', { source: 'mobile_menu' });
                onOpenBooking();
              }}
              className="w-full py-3 px-4 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors cursor-pointer"
            >
              Registruotis remontui
            </button>
            <a
              href={CONTACTS.roadside.phones[0].href}
              onClick={() => {
                setMobileOpen(false);
                trackEvent('phone_click', { department: 'roadside_mobile_menu' });
              }}
              className="w-full py-3 px-4 text-sm font-semibold rounded-md border border-[#F39A28]/60 text-white hover:bg-[#1E252E] transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
              <span>Pagalba kelyje 24/7: {CONTACTS.roadside.phones[0].label}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
