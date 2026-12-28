import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { CONTACTS, GENERATED_IMAGES } from '../data/businessData';
import { trackEvent } from '../utils/analytics';

interface PartsSectionProps {
  onOpenPartsInquiry: (prefill: { makeModel?: string; year?: string; part?: string }) => void;
}

export function PartsSection({ onOpenPartsInquiry }: PartsSectionProps) {
  const [makeModel, setMakeModel] = useState('');
  const [year, setYear] = useState('');
  const [part, setPart] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackEvent('booking_open', { source: 'parts_inline_form' });
    onOpenPartsInquiry({
      makeModel: makeModel.trim(),
      year: year.trim(),
      part: part.trim(),
    });
  };

  return (
    <section
      id="kitos-paslaugos"
      className="bg-[#F2F5F8] text-[#151A20] py-20 lg:py-24 border-t border-[#DCE3EA]"
      aria-labelledby="parts-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-3">
            Kitos paslaugos
          </p>
          <h2
            id="parts-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#151A20]"
          >
            Autodalių parduotuvė
          </h2>
          <p className="mt-3 text-base text-[#546070] leading-relaxed">
            Padedame parinkti dalis pagal jūsų automobilio markę, modelį ir pagaminimo metus.
            Likučius ir kainas patiksliname gavę užklausą — fiktyvių kainų ar sandėlio likučių
            neskelbiame.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#DCE3EA] bg-[#151A20]">
            <img
              src={GENERATED_IMAGES.partsWarehouse}
              alt="Demonstracinė autodalių parduotuvės lentynų ir detalių iliustracija"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[280px] object-cover"
            />
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DCE3EA] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-[#151A20]">
                Užklausa dėl reikiamos dalies
              </h3>
              <p className="mt-2 text-sm text-[#546070]">
                Įveskite automobilio duomenis ir paspauskite „Tęsti užklausą“ — atsidarys forma su
                paruoštu laišku parduotuvei{' '}
                <span className="font-medium text-[#151A20]">{CONTACTS.parts.email}</span>.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="parts-make-model"
                      className="block text-sm font-medium text-[#151A20] mb-1.5"
                    >
                      Markė ir modelis
                    </label>
                    <input
                      id="parts-make-model"
                      type="text"
                      value={makeModel}
                      onChange={(e) => setMakeModel(e.target.value)}
                      placeholder="Pvz., VW Passat"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] placeholder:text-[#546070]/60 focus:border-[#151A20]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="parts-year"
                      className="block text-sm font-medium text-[#151A20] mb-1.5"
                    >
                      Metai
                    </label>
                    <input
                      id="parts-year"
                      type="text"
                      inputMode="numeric"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="Pvz., 2016"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] placeholder:text-[#546070]/60 focus:border-[#151A20] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="parts-name"
                    className="block text-sm font-medium text-[#151A20] mb-1.5"
                  >
                    Ieškoma detalė
                  </label>
                  <input
                    id="parts-name"
                    type="text"
                    value={part}
                    onChange={(e) => setPart(e.target.value)}
                    placeholder="Pvz., priekiniai stabdžių diskai ir trinkelės"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] placeholder:text-[#546070]/60 focus:border-[#151A20]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors cursor-pointer"
                >
                  <span>Tęsti užklausą</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="mt-8 pt-5 border-t border-[#DCE3EA] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={CONTACTS.parts.phones[0].href}
                onClick={() => trackEvent('phone_click', { department: 'parts' })}
                className="inline-flex items-center gap-2 font-semibold text-[#151A20] hover:text-[#DE8719] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
                <span>{CONTACTS.parts.phones[0].label}</span>
              </a>
              <a
                href={`mailto:${CONTACTS.parts.email}`}
                className="inline-flex items-center gap-2 text-[#546070] hover:text-[#151A20] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#546070]" aria-hidden="true" />
                <span>{CONTACTS.parts.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
