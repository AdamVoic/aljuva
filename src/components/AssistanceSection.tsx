import { Phone, ShieldAlert } from 'lucide-react';
import { CONTACTS, GENERATED_IMAGES } from '../data/businessData';
import { trackEvent } from '../utils/analytics';

const CALL_CHECKLIST = [
  'Nurodykite tikslią vietą: kelio numerį, artimiausią gyvenvietę, kilometrą arba aiškų orientyrą.',
  'Trumpai apibūdinkite problemą: ar automobilis neužsiveda, pradurta padanga, ar įvyko eismo įvykis.',
  'Pasakykite automobilio markę, modelį ir ar jis gali riedėti / ar užblokuoti ratai.',
  'Jei stovite važiuojamojoje dalyje, užsidėkite šviesą atspindinčią liemenę ir pastatykite avarinį ženklą.',
];

export function AssistanceSection() {
  return (
    <section
      id="pagalba-kelyje"
      className="bg-[#151A20] text-white py-20 lg:py-24"
      aria-labelledby="roadside-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#F39A28] mb-3">
                Tik techninei pagalbai kelyje · 24/7
              </p>
              <h2
                id="roadside-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Techninė pagalba kelyje visą parą
              </h2>
              <p className="mt-4 text-base text-[#DCE3EA]/85 leading-relaxed">
                Sugedo automobilis kelyje ar neįmanoma tęsti kelionės? Skambinkite tiesiogiai į
                pagalbos kelyje liniją — svetainė nesiunčia jūsų buvimo vietos duomenų
                automatiškai, todėl vietą aptarsime telefonu.
              </p>

              <div className="mt-7 p-5 rounded-xl bg-[#1E252E] border border-[#2C3540]">
                <div className="flex items-center gap-2 text-sm font-semibold text-white mb-3">
                  <ShieldAlert className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
                  <span>Kokią informaciją pravartu pasiruošti prieš skambinant</span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#DCE3EA]/85">
                  {CALL_CHECKLIST.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="text-[#F39A28] font-bold leading-none mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={CONTACTS.roadside.phones[0].href}
                onClick={() => trackEvent('phone_click', { department: 'roadside_section' })}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base font-bold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>Skambinti: {CONTACTS.roadside.phones[0].label}</span>
              </a>
              <span className="text-xs text-[#DCE3EA]/65 leading-snug">
                Šis numeris skirtas tik pagalbai kelyje.
                <br />
                Bendriems klausimams:{' '}
                <a
                  href={CONTACTS.administration.phones[0].href}
                  className="text-[#DCE3EA] underline underline-offset-4 tabular-nums"
                >
                  {CONTACTS.administration.phones[0].label}
                </a>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#2C3540] bg-[#1E252E]">
            <img
              src={GENERATED_IMAGES.roadsideAssistance}
              alt="Demonstracinė techninės pagalbos kelyje automobilio iliustracija"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[280px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
