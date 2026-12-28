import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, CONTACTS } from '../data/businessData';
import { trackEvent } from '../utils/analytics';

const DEPARTMENT_LIST = [
  CONTACTS.service,
  CONTACTS.parts,
  CONTACTS.rental,
  CONTACTS.roadside,
  CONTACTS.administration,
];

export function ContactSection() {
  return (
    <section
      id="kontaktai"
      className="bg-white text-[#151A20] py-20 lg:py-24 border-t border-[#DCE3EA]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left column: Address, Hours, Maps route */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-3">
                Kontaktai
              </p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#151A20]"
              >
                Kur mus rasti Ukmergėje
              </h2>
            </div>

            <div className="p-6 rounded-xl bg-[#F2F5F8] border border-[#DCE3EA] space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F39A28] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono-tech text-[#546070] uppercase tracking-[0.08em]">
                    Adresas
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#151A20]">
                    {COMPANY_INFO.address}
                  </p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#151A20] underline underline-offset-4 hover:text-[#DE8719]"
                  >
                    <span>Atidaryti maršrutą Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE3EA] flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F39A28] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <p className="text-xs font-mono-tech text-[#546070] uppercase tracking-[0.08em] mb-2">
                    Darbo laikas
                  </p>
                  <dl className="space-y-1.5 text-sm">
                    {COMPANY_INFO.workingHours.map((row) => (
                      <div key={row.days} className="flex items-center justify-between gap-4">
                        <dt className="text-[#546070]">{row.days}</dt>
                        <dd className="font-semibold text-[#151A20] tabular-nums">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-xs text-[#546070]">
                    {COMPANY_INFO.roadsideHoursNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE3EA] text-xs text-[#546070] space-y-1">
                <p>
                  <strong className="text-[#151A20]">{COMPANY_INFO.legalName}</strong>
                </p>
                <p className="tabular-nums">Įmonės kodas: {COMPANY_INFO.companyCode}</p>
                <p className="tabular-nums">PVM mokėtojo kodas: {COMPANY_INFO.vatCode}</p>
              </div>
            </div>
          </div>

          {/* Right column: Department contacts */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DCE3EA] border border-[#DCE3EA] rounded-xl overflow-hidden">
              {DEPARTMENT_LIST.map((dept) => {
                const isRoadside = dept.id === 'roadside';
                return (
                  <div
                    key={dept.id}
                    className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isRoadside ? 'bg-[#151A20] text-white' : 'bg-white text-[#151A20]'
                    }`}
                  >
                    <div>
                      <h3
                        className={`text-lg font-bold ${
                          isRoadside ? 'text-white' : 'text-[#151A20]'
                        }`}
                      >
                        {dept.title}
                      </h3>
                      {dept.note && (
                        <p className="mt-0.5 text-xs text-[#F39A28] font-medium">
                          {dept.note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-sm">
                      <div className="flex flex-wrap sm:justify-end gap-x-4 gap-y-1">
                        {dept.phones.map((ph) => (
                          <a
                            key={ph.href}
                            href={ph.href}
                            onClick={() =>
                              trackEvent('phone_click', { department: dept.id })
                            }
                            className={`inline-flex items-center gap-1.5 font-semibold tabular-nums whitespace-nowrap ${
                              isRoadside
                                ? 'text-[#F39A28] hover:text-white'
                                : 'text-[#151A20] hover:text-[#DE8719]'
                            }`}
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{ph.label}</span>
                          </a>
                        ))}
                      </div>
                      <a
                        href={`mailto:${dept.email}`}
                        className={`inline-flex items-center gap-1.5 text-xs ${
                          isRoadside
                            ? 'text-[#DCE3EA]/80 hover:text-white'
                            : 'text-[#546070] hover:text-[#151A20]'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{dept.email}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
