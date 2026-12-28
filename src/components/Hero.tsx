import { ArrowRight, MapPin, Phone, Star, Truck } from 'lucide-react';
import { COMPANY_INFO, CONTACTS, GENERATED_IMAGES } from '../data/businessData';
import { trackEvent } from '../utils/analytics';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="relative bg-[#151A20] text-white overflow-hidden"
    >
      {/* Background photograph with measured dark contrast scrim */}
      <div className="absolute inset-0">
        <img
          src={GENERATED_IMAGES.heroWorkshop}
          alt="Šiuolaikinio automobilių aptarnavimo centro demonstracinė erdvė"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#151A20] via-[#151A20]/82 to-[#151A20]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#151A20] via-transparent to-[#151A20]/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-28 lg:pb-20">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#DCE3EA]/90 mb-5">
            <span className="font-medium text-white">{COMPANY_INFO.legalName}</span>
            <span aria-hidden="true" className="text-[#F39A28]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F39A28]" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </span>
          </div>

          <h1
            className="font-bold tracking-tight text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.75rem)' }}
          >
            Automobilių aptarnavimo centras Ukmergėje
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-[#DCE3EA]/90 leading-relaxed max-w-2xl">
            Automobilių remontas, priežiūra, dalys ir techninė pagalba kelyje
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                trackEvent('booking_open', { source: 'hero' });
                onOpenBooking();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Registruotis remontui</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={CONTACTS.service.phones[0].href}
              onClick={() => trackEvent('phone_click', { department: 'service_hero' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-md bg-white/10 border border-[#DCE3EA]/30 text-white hover:bg-white/16 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
              <span>Skambinti autoservisui</span>
            </a>
          </div>

          {/* Clearly separated 24/7 Roadside Assistance strip */}
          <div className="mt-6 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-[#1E252E] border border-[#F39A28]/45 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 text-[#F39A28]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono-tech uppercase tracking-[0.1em] text-[#F39A28]">
                  Atskirta skubios pagalbos linija
                </p>
                <p className="text-sm text-[#DCE3EA]/85">
                  Skirta tik techninei pagalbai kelyje visą parą (24/7)
                </p>
              </div>
            </div>

            <a
              href={CONTACTS.roadside.phones[0].href}
              onClick={() => trackEvent('phone_click', { department: 'roadside_hero' })}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold rounded-md border border-[#F39A28] text-white bg-[#151A20]/90 hover:bg-[#F39A28] hover:text-[#151A20] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Pagalba kelyje 24/7 · {CONTACTS.roadside.phones[0].label}</span>
            </a>
          </div>
        </div>

        {/* Bottom quiet summary bar: working hours + owner-provided demo rating */}
        <div className="mt-12 pt-6 border-t border-white/12 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="text-xs font-mono-tech uppercase tracking-[0.1em] text-[#DCE3EA]/65 mb-1">
              Autoserviso ir parduotuvės darbo laikas
            </p>
            <p className="text-white tabular-nums">
              I–V 8.00–18.00 &nbsp;·&nbsp; VI 8.00–14.00 &nbsp;·&nbsp; VII nedirbame
            </p>
          </div>
          <div>
            <p className="text-xs font-mono-tech uppercase tracking-[0.1em] text-[#DCE3EA]/65 mb-1">
              Autoserviso telefonai
            </p>
            <p className="text-white tabular-nums">
              <a
                href={CONTACTS.service.phones[0].href}
                onClick={() => trackEvent('phone_click', { department: 'service_strip_1' })}
                className="hover:text-[#F39A28] transition-colors"
              >
                {CONTACTS.service.phones[0].label}
              </a>
              <span className="mx-2 text-[#DCE3EA]/40">/</span>
              <a
                href={CONTACTS.service.phones[1].href}
                onClick={() => trackEvent('phone_click', { department: 'service_strip_2' })}
                className="hover:text-[#F39A28] transition-colors"
              >
                {CONTACTS.service.phones[1].label}
              </a>
            </p>
          </div>
          {COMPANY_INFO.demoRating.enabled && (
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.1em] text-[#DCE3EA]/65 mb-1">
                Užsakovo pateiktas įvertinimas (demo)
              </p>
              <div className="flex flex-wrap items-center gap-2 text-white">
                <Star className="w-4 h-4 text-[#F39A28] fill-[#F39A28]" aria-hidden="true" />
                <span className="font-semibold tabular-nums">
                  {COMPANY_INFO.demoRating.score} / {COMPANY_INFO.demoRating.maxScore}
                </span>
                <span className="text-[#DCE3EA]/75 tabular-nums">
                  · {COMPANY_INFO.demoRating.reviewCount} atsiliepimai
                </span>
                {COMPANY_INFO.demoRating.googleProfileUrl && (
                  <a
                    href={COMPANY_INFO.demoRating.googleProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F39A28] underline underline-offset-4 text-xs"
                  >
                    Peržiūrėti
                  </a>
                )}
              </div>
              <p className="mt-0.5 text-[11px] text-[#DCE3EA]/55">
                Prieš viešinimą patvirtinti šaltinį ir aktualumą.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
