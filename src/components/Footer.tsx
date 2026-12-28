import { useState } from 'react';
import { COMPANY_INFO, CONTACTS } from '../data/businessData';
import { AljuvaLogo } from './AljuvaLogo';
import {
  getAnalyticsConsent,
  hasAnalyticsConfigured,
  setAnalyticsConsent,
  type AnalyticsConsent,
} from '../utils/analytics';

export function Footer() {
  const analyticsConfigured = hasAnalyticsConfigured();
  const [consent, setConsent] = useState<AnalyticsConsent>(() => getAnalyticsConsent());
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);

  const handleConsentChange = (value: 'granted' | 'denied') => {
    setAnalyticsConsent(value);
    setConsent(value);
  };

  return (
    <footer className="bg-[#151A20] text-[#DCE3EA] border-t border-[#2C3540] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Rekvizitai */}
          <div className="space-y-4">
            <AljuvaLogo variant="light" />
            <p className="text-sm text-[#DCE3EA]/75 leading-relaxed">
              Automobilių remontas, techninė priežiūra, autodalys, nuoma ir techninė pagalba
              kelyje Ukmergėje.
            </p>
            <div className="text-xs text-[#DCE3EA]/65 space-y-1 tabular-nums">
              <p className="font-medium text-white">{COMPANY_INFO.legalName}</p>
              <p>{COMPANY_INFO.address}</p>
              <p>Įmonės kodas: {COMPANY_INFO.companyCode}</p>
              <p>PVM kodas: {COMPANY_INFO.vatCode}</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigacija</h3>
            <ul className="space-y-2.5 text-sm text-[#DCE3EA]/75">
              <li>
                <a href="#pradzia" className="hover:text-white transition-colors">
                  Pradžia
                </a>
              </li>
              <li>
                <a href="#autoservisas" className="hover:text-white transition-colors">
                  Autoservisas
                </a>
              </li>
              <li>
                <a href="#diagnostika-3d" className="hover:text-white transition-colors">
                  3D automobilio mazgai
                </a>
              </li>
              <li>
                <a href="#kitos-paslaugos" className="hover:text-white transition-colors">
                  Autodalys
                </a>
              </li>
              <li>
                <a href="#nuoma" className="hover:text-white transition-colors">
                  Nuoma ir saugojimas
                </a>
              </li>
              <li>
                <a href="#apie-mus" className="hover:text-white transition-colors">
                  Apie mus
                </a>
              </li>
              <li>
                <a href="#duk" className="hover:text-white transition-colors">
                  DUK
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Skyrių kontaktai</h3>
            <ul className="space-y-2.5 text-sm text-[#DCE3EA]/75 tabular-nums">
              <li>
                <span className="block text-xs text-[#DCE3EA]/55">Autoservisas</span>
                <a href={CONTACTS.service.phones[0].href} className="hover:text-[#F39A28]">
                  {CONTACTS.service.phones[0].label}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#DCE3EA]/55">Autodalių parduotuvė</span>
                <a href={CONTACTS.parts.phones[0].href} className="hover:text-[#F39A28]">
                  {CONTACTS.parts.phones[0].label}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#DCE3EA]/55">Automobilių nuoma</span>
                <a href={CONTACTS.rental.phones[0].href} className="hover:text-[#F39A28]">
                  {CONTACTS.rental.phones[0].label}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#F39A28]">Pagalba kelyje 24/7</span>
                <a
                  href={CONTACTS.roadside.phones[0].href}
                  className="font-semibold text-white hover:text-[#F39A28]"
                >
                  {CONTACTS.roadside.phones[0].label}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Privacy */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Darbo laikas</h3>
              <p className="text-sm text-[#DCE3EA]/75 tabular-nums">
                I–V: 8.00–18.00
                <br />
                VI: 8.00–14.00
                <br />
                VII: nedirbame
              </p>
              <p className="mt-2 text-xs text-[#DCE3EA]/55">
                24/7 taikoma tik pagalbai kelyje.
              </p>
            </div>

            <div className="pt-3 border-t border-[#2C3540]">
              <button
                type="button"
                onClick={() => setShowPrivacyNote((v) => !v)}
                className="text-xs font-medium text-[#DCE3EA] underline underline-offset-4 hover:text-[#F39A28] cursor-pointer"
                aria-expanded={showPrivacyNote}
              >
                Privatumo ir analitikos informacija
              </button>
              {showPrivacyNote && (
                <div className="mt-2.5 text-xs text-[#DCE3EA]/70 leading-relaxed space-y-2">
                  <p>
                    Užklausos formos duomenys nėra siunčiami į jokį serverį ir nesaugomi
                    naršyklėje — formuojamas tik el. laiško juodraštis jūsų pašto programai.
                    Svetainė nerenka jūsų buvimo vietos automatiškai.
                  </p>
                  {analyticsConfigured ? (
                    <div className="space-y-1.5">
                      <p>
                        Analitikos sutikimas:{' '}
                        <strong className="text-white">
                          {consent === 'granted'
                            ? 'leista'
                            : consent === 'denied'
                              ? 'atsisakyta'
                              : 'nepasirinkta'}
                        </strong>
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleConsentChange('granted')}
                          className="px-2.5 py-1 rounded border border-[#2C3540] text-white hover:border-[#F39A28] cursor-pointer"
                        >
                          Leisti GA4
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConsentChange('denied')}
                          className="px-2.5 py-1 rounded border border-[#2C3540] text-[#DCE3EA] hover:border-[#DCE3EA] cursor-pointer"
                        >
                          Atsisakyti
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p>
                      Google Analytics 4 šioje demonstracijoje nėra aktyvuotas (nenurodytas matavimo
                      ID).
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#2C3540] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#DCE3EA]/55">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. Demonstracinė svetainės versija.</p>
          <p>
            Prieš viešinimą patvirtinti kontaktus, paslaugas, darbo laiką, logotipą ir nuotraukas.
          </p>
        </div>
      </div>
    </footer>
  );
}
