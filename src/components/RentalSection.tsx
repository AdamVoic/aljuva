import { ArrowUpRight, Calendar, ExternalLink, Mail, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, CONTACTS, RENTAL_OFFERS } from '../data/businessData';
import { trackEvent } from '../utils/analytics';

interface RentalSectionProps {
  onOpenRentalInquiry: () => void;
  onOpenStorageInquiry: () => void;
}

export function RentalSection({
  onOpenRentalInquiry,
  onOpenStorageInquiry,
}: RentalSectionProps) {
  return (
    <section
      id="nuoma"
      className="bg-white text-[#151A20] py-20 lg:py-24 border-t border-[#DCE3EA]"
      aria-labelledby="rental-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Automobilių nuoma */}
          <div className="lg:col-span-7 bg-[#F2F5F8] border border-[#DCE3EA] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-2">
                Automobilių nuoma
              </p>
              <h2
                id="rental-heading"
                className="text-3xl font-bold tracking-tight text-[#151A20]"
              >
                Nuomos užklausa pagal jūsų datas
              </h2>
              <p className="mt-3 text-base text-[#546070] leading-relaxed">
                Laisvus automobilius, nuomos sąlygas ir kainas patvirtina įmonė pagal jūsų
                pageidaujamą laikotarpį.
              </p>

              {RENTAL_OFFERS.length > 0 ? (
                <div className="mt-6 divide-y divide-[#DCE3EA] bg-white border border-[#DCE3EA] rounded-lg">
                  {RENTAL_OFFERS.map((offer) => (
                    <div
                      key={offer.id}
                      className="p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-[#151A20]">{offer.title}</p>
                        <p className="text-xs text-[#546070]">
                          {offer.transmission} · {offer.fuel}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#151A20] tabular-nums">
                        {offer.pricePerDay}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 p-5 bg-white border border-[#DCE3EA] rounded-lg">
                  <p className="text-sm text-[#151A20] font-medium">
                    Konkrečius automobilius ir kainas šiame demonstraciniame puslapyje parodysime
                    tik savininkui patvirtinus aktualų sąrašą.
                  </p>
                  <p className="mt-2 text-sm text-[#546070]">
                    Kol kas galite pateikti užklausą su pageidaujamomis datomis arba peržiūrėti
                    esamą nuomos puslapį.
                  </p>
                  <a
                    href={COMPANY_INFO.existingRentalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#151A20] underline underline-offset-4 hover:text-[#DE8719]"
                  >
                    <span>Esamas nuomos puslapis (aljuva.lt)</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#DCE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={CONTACTS.rental.phones[0].href}
                  onClick={() => trackEvent('phone_click', { department: 'rental' })}
                  className="inline-flex items-center gap-2 font-semibold text-[#151A20] hover:text-[#DE8719] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
                  <span>{CONTACTS.rental.phones[0].label}</span>
                </a>
                <a
                  href={`mailto:${CONTACTS.rental.email}`}
                  className="inline-flex items-center gap-2 text-[#546070] hover:text-[#151A20]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACTS.rental.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackEvent('booking_open', { source: 'rental_section' });
                  onOpenRentalInquiry();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#151A20] text-white hover:bg-[#F39A28] hover:text-[#151A20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Teirautis dėl nuomos</span>
              </button>
            </div>
          </div>

          {/* Automobilių saugojimas */}
          <div className="lg:col-span-5 bg-white border border-[#DCE3EA] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#F2F5F8] border border-[#DCE3EA] flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5 text-[#151A20]" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-2">
                Atskira paslauga
              </p>
              <h3 className="text-2xl font-bold text-[#151A20]">
                Automobilių saugojimas
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#546070] leading-relaxed">
                Jei domina trumpalaikis ar ilgalaikis transporto priemonės saugojimas, pateikite
                užklausą. Vietų prieinamumą, terminus ir sąlygas deriname tiesiogiai su įmonės
                administracija.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#DCE3EA] space-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={CONTACTS.administration.phones[0].href}
                  onClick={() => trackEvent('phone_click', { department: 'storage_admin' })}
                  className="inline-flex items-center gap-2 font-semibold text-[#151A20] hover:text-[#DE8719] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
                  <span>{CONTACTS.administration.phones[0].label}</span>
                </a>
                <a
                  href={`mailto:${CONTACTS.administration.email}`}
                  className="inline-flex items-center gap-2 text-[#546070] hover:text-[#151A20]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACTS.administration.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackEvent('booking_open', { source: 'storage_section' });
                  onOpenStorageInquiry();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md border border-[#151A20] text-[#151A20] hover:bg-[#151A20] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Teirautis dėl saugojimo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
