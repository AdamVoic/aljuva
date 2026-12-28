import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  CONTACTS,
  PROBLEM_OPTIONS,
  SERVICE_FILTERS,
  SERVICES_CATALOG,
  type ServiceCategory,
  type VehicleSystemId,
} from '../data/businessData';
import { ServiceSchematic } from './ServiceSchematic';
import { trackEvent } from '../utils/analytics';

interface ServicesSectionProps {
  onInquireService: (serviceId: string, notePrefix?: string) => void;
  onInspectSystem: (system: VehicleSystemId) => void;
}

export function ServicesSection({
  onInquireService,
  onInspectSystem,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const [selectedProblemId, setSelectedProblemId] = useState<string>(PROBLEM_OPTIONS[0].id);

  const visibleServices = useMemo(() => {
    if (filter === 'all') return SERVICES_CATALOG;
    return SERVICES_CATALOG.filter((s) => s.category === filter);
  }, [filter]);

  const activeProblem = useMemo(
    () => PROBLEM_OPTIONS.find((p) => p.id === selectedProblemId) || PROBLEM_OPTIONS[0],
    [selectedProblemId],
  );

  return (
    <section
      id="autoservisas"
      className="bg-white text-[#151A20] py-20 lg:py-24"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header & interactive filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-3">
              Autoserviso paslaugos
            </p>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#151A20]"
            >
              Techninė priežiūra, diagnostika ir remontas
            </h2>
            <p className="mt-3 text-base text-[#546070] leading-relaxed">
              Darbų apimtis ir kainos tikslinamos apžiūrėjus automobilį servise. Pasirinkite
              reikiamą paslaugą arba pasinaudokite greitu gedimo požymio pasirinkimu žemiau.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F5F8] border border-[#DCE3EA] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filtruoti autoserviso paslaugas"
          >
            {SERVICE_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#151A20] text-white'
                      : 'text-[#546070] hover:text-[#151A20]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-column / 3-column architectural catalog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col bg-white border border-[#DCE3EA] rounded-xl overflow-hidden transition-colors hover:border-[#151A20]/35"
            >
              {service.visualType === 'photo' && service.imageUrl ? (
                <div className="w-full aspect-[16/10] bg-[#151A20] overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.imageAlt || service.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <ServiceSchematic type={service.schematicKey || 'inspection'} />
              )}

              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center gap-2 text-xs text-[#546070] font-mono-tech mb-2">
                  <span>{service.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.categoryLabel}</span>
                </div>

                <h3 className="text-xl font-bold text-[#151A20] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#546070] leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#151A20]/80">
                  {service.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="text-[#F39A28] font-bold leading-none mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-[#DCE3EA] flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#546070]">
                    {service.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('service_select', { service_id: service.id });
                      onInquireService(service.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-md bg-[#151A20] text-white hover:bg-[#F39A28] hover:text-[#151A20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Teirautis</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Optional technical expertise note (disabled until owner confirms) */}
        {COMPANY_INFO.technicalExpertiseNotice.enabled && (
          <p className="mt-6 text-xs text-[#546070]">
            {COMPANY_INFO.technicalExpertiseNotice.text}
          </p>
        )}

        {/* Interactive Problem Selector ("Kokia problema iškilo?") */}
        <div
          id="problema"
          className="mt-20 bg-[#F2F5F8] border border-[#DCE3EA] rounded-xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-2">
                Greitas nukreipimas
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#151A20]">
                Kokia problema iškilo?
              </h3>
              <p className="mt-2.5 text-sm text-[#546070] leading-relaxed">
                Pasirinkite dažniausią požymį — parodysime, kokią patikrą verta aptarti su
                meistru. Tai nėra galutinė diagnozė.
              </p>

              <div
                className="mt-6 flex flex-col gap-2"
                role="radiogroup"
                aria-label="Pasirinkite automobilio problemos požymį"
              >
                {PROBLEM_OPTIONS.map((option) => {
                  const active = option.id === activeProblem.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedProblemId(option.id)}
                      className={`text-left px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#151A20] text-white'
                          : 'bg-white text-[#151A20] border border-[#DCE3EA] hover:border-[#151A20]/40'
                      }`}
                    >
                      <span>{option.title}</span>
                      {active && (
                        <span className="text-[#F39A28] text-xs font-mono-tech shrink-0">
                          Pasirinkta
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#DCE3EA] rounded-xl p-6 sm:p-7">
              <p className="text-xs font-mono-tech text-[#546070] mb-1.5">
                Rekomenduojama aptarti patikrą
              </p>
              <h4 className="text-2xl font-bold text-[#151A20]">
                {activeProblem.title}
              </h4>
              <p className="mt-3 text-sm sm:text-base text-[#546070] leading-relaxed">
                {activeProblem.summary}
              </p>

              <div className="mt-5 pt-5 border-t border-[#DCE3EA]">
                <p className="text-xs font-mono-tech text-[#546070] mb-2.5">
                  Ką verta paminėti registruojantis
                </p>
                <ul className="space-y-2 text-sm text-[#151A20]">
                  {activeProblem.whatToDiscuss.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#F39A28] font-bold leading-none mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProblem.safetyNotice && (
                <div className="mt-5 p-4 rounded-lg bg-[#FEF3F2] border border-[#B42318]/25 flex items-start gap-3">
                  <AlertTriangle
                    className="w-5 h-5 text-[#B42318] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#7A271A] leading-relaxed">
                    <p>{activeProblem.safetyNotice}</p>
                    <a
                      href={CONTACTS.roadside.phones[0].href}
                      onClick={() =>
                        trackEvent('phone_click', { department: 'roadside_symptom' })
                      }
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#B42318] underline underline-offset-4"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pagalba kelyje 24/7: {CONTACTS.roadside.phones[0].label}</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('service_select', { symptom_id: activeProblem.id });
                    onInquireService(
                      activeProblem.serviceId,
                      `Pastebėtas požymis: ${activeProblem.title}. `,
                    );
                  }}
                  className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Perduoti į užklausos formą
                </button>
                {activeProblem.relatedSystem && (
                  <a
                    href="#diagnostika-3d"
                    onClick={() => {
                      if (activeProblem.relatedSystem) {
                        onInspectSystem(activeProblem.relatedSystem);
                      }
                    }}
                    className="px-5 py-2.5 text-sm font-semibold rounded-md border border-[#DCE3EA] text-[#151A20] hover:bg-[#F2F5F8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Rodyti 3D modelyje
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
