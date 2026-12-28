import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Info, Phone, X } from 'lucide-react';
import {
  CONTACTS,
  INQUIRY_TYPES,
  SERVICES_CATALOG,
  type InquiryType,
} from '../data/businessData';
import { trackEvent } from '../utils/analytics';

export interface BookingPrefill {
  type?: InquiryType;
  serviceId?: string;
  vehicle?: string;
  year?: string;
  description?: string;
}

interface BookingModalProps {
  open: boolean;
  prefill: BookingPrefill | null;
  onClose: () => void;
}

const TYPE_ORDER: InquiryType[] = ['remontas', 'autodalys', 'nuoma', 'saugojimas'];

export function BookingModal({ open, prefill, onClose }: BookingModalProps) {
  const [type, setType] = useState<InquiryType>('remontas');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [year, setYear] = useState('');
  const [serviceId, setServiceId] = useState(SERVICES_CATALOG[0].id);
  const [preferredDate, setPreferredDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [composedEmail, setComposedEmail] = useState<{
    to: string;
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Sync prefill when modal opens
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    setType(prefill?.type || 'remontas');
    setServiceId(prefill?.serviceId || SERVICES_CATALOG[0].id);
    setVehicle(prefill?.vehicle || '');
    setYear(prefill?.year || '');
    setDescription(prefill?.description || '');
    setErrors({});
    setComposedEmail(null);
    setCopied(false);

    const t = window.setTimeout(() => firstInputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(t);
    };
  }, [open, prefill]);

  // Restore focus & lock scroll while modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const dept = INQUIRY_TYPES[type];

  const selectedServiceTitle = useMemo(
    () => SERVICES_CATALOG.find((s) => s.id === serviceId)?.title || 'Autoserviso paslauga',
    [serviceId],
  );

  if (!open) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = 'Įrašykite savo vardą.';
    }
    if (!contact.trim()) {
      nextErrors.contact = 'Įrašykite telefono numerį arba el. pašto adresą.';
    }
    if ((type === 'remontas' || type === 'autodalys') && !vehicle.trim()) {
      nextErrors.vehicle = 'Įrašykite automobilio markę ir modelį.';
    }
    if (type === 'autodalys' && !description.trim()) {
      nextErrors.description = 'Aprašykite, kokios detalės ieškote.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines: string[] = [
      `Užklausos tipas: ${dept.label}`,
      `Vardas: ${name.trim()}`,
      `Kontaktas (tel. arba el. paštas): ${contact.trim()}`,
    ];

    if (vehicle.trim()) {
      lines.push(`Automobilis: ${vehicle.trim()}${year.trim() ? ` (${year.trim()} m.)` : ''}`);
    } else if (year.trim()) {
      lines.push(`Pagaminimo metai: ${year.trim()}`);
    }

    if (type === 'remontas') {
      lines.push(`Paslauga: ${selectedServiceTitle}`);
    }

    if (preferredDate) {
      lines.push(
        type === 'nuoma'
          ? `Pageidaujama pradžios diena: ${preferredDate}`
          : `Pageidaujama diena: ${preferredDate}`,
      );
    }

    if (type === 'nuoma' && returnDate) {
      lines.push(`Pageidaujama pabaigos diena: ${returnDate}`);
    }

    if (description.trim()) {
      lines.push('', 'Papildomas aprašymas:', description.trim());
    }

    lines.push(
      '',
      '---',
      'Pastaba: šis laiškas suformuotas demonstracinėje Aljuva svetainėje. Laiką ir sąlygas patvirtina įmonė.',
    );

    const subject = `${dept.submitSubjectPrefix}${vehicle.trim() ? ` – ${vehicle.trim()}` : ''}`;
    const body = lines.join('\n');
    const mailtoHref = `mailto:${encodeURIComponent(dept.recipientEmail)}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setComposedEmail({
      to: dept.recipientEmail,
      subject,
      body,
      mailtoHref,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!composedEmail) return;
    const text = `Gavėjas: ${composedEmail.to}\nTema: ${composedEmail.subject}\n\n${composedEmail.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151A20]/78 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative w-full max-w-2xl bg-white text-[#151A20] rounded-xl border border-[#DCE3EA] shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#151A20] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="booking-modal-title" className="text-xl font-bold">
              Registracija ir užklausa
            </h2>
            <p className="text-xs text-[#DCE3EA]/75 mt-0.5">
              Skyrius: {dept.departmentTitle} · {dept.recipientEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-md border border-white/20 inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Uždaryti formą"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* Roadside emergency reminder */}
          <div className="p-3.5 rounded-lg bg-[#FEF3F2] border border-[#B42318]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7A271A]">
            <span>Reikia skubios techninės pagalbos kelyje? Skambinkite tiesiogiai 24/7:</span>
            <a
              href={CONTACTS.roadside.phones[0].href}
              onClick={() => trackEvent('phone_click', { department: 'roadside_modal' })}
              className="inline-flex items-center gap-1.5 font-bold text-[#B42318] whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CONTACTS.roadside.phones[0].label}</span>
            </a>
          </div>

          {/* Inquiry type selector */}
          <div>
            <p className="text-xs font-mono-tech uppercase tracking-[0.08em] text-[#546070] mb-2">
              Užklausos tipas
            </p>
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#F2F5F8] border border-[#DCE3EA] rounded-lg"
              role="tablist"
              aria-label="Pasirinkite užklausos tipą"
            >
              {TYPE_ORDER.map((t) => {
                const active = type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setType(t);
                      setComposedEmail(null);
                      setErrors({});
                    }}
                    className={`py-2 px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#151A20] text-white'
                        : 'text-[#546070] hover:text-[#151A20]'
                    }`}
                  >
                    {INQUIRY_TYPES[t].label}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium text-[#151A20] mb-1"
                >
                  Vardas <span className="text-[#B42318]">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#151A20] ${
                    errors.name ? 'border-[#B42318]' : 'border-[#DCE3EA]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#B42318]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-contact"
                  className="block text-sm font-medium text-[#151A20] mb-1"
                >
                  Telefono numeris arba el. paštas <span className="text-[#B42318]">*</span>
                </label>
                <input
                  id="booking-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+370 6... arba vardas@pastas.lt"
                  className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#151A20] ${
                    errors.contact ? 'border-[#B42318]' : 'border-[#DCE3EA]'
                  }`}
                />
                {errors.contact && (
                  <p className="mt-1 text-xs text-[#B42318]">{errors.contact}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={type === 'autodalys' ? 'sm:col-span-2' : 'sm:col-span-3'}>
                <label
                  htmlFor="booking-vehicle"
                  className="block text-sm font-medium text-[#151A20] mb-1"
                >
                  Automobilio markė ir modelis{' '}
                  {(type === 'remontas' || type === 'autodalys') && (
                    <span className="text-[#B42318]">*</span>
                  )}
                </label>
                <input
                  id="booking-vehicle"
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder={
                    type === 'nuoma'
                      ? 'Pvz., pageidaujama klasė ar automobilio tipas'
                      : 'Pvz., Toyota Corolla'
                  }
                  className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#151A20] ${
                    errors.vehicle ? 'border-[#B42318]' : 'border-[#DCE3EA]'
                  }`}
                />
                {errors.vehicle && (
                  <p className="mt-1 text-xs text-[#B42318]">{errors.vehicle}</p>
                )}
              </div>

              {type === 'autodalys' && (
                <div>
                  <label
                    htmlFor="booking-year"
                    className="block text-sm font-medium text-[#151A20] mb-1"
                  >
                    Metai
                  </label>
                  <input
                    id="booking-year"
                    type="text"
                    inputMode="numeric"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2018"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] tabular-nums"
                  />
                </div>
              )}
            </div>

            {type === 'remontas' && (
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-medium text-[#151A20] mb-1"
                >
                  Pasirinkta paslauga
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20]"
                >
                  {SERVICES_CATALOG.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className={type === 'nuoma' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-medium text-[#151A20] mb-1"
                >
                  {type === 'nuoma' ? 'Nuomos pradžios data' : 'Pageidaujama diena'}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] tabular-nums"
                />
              </div>

              {type === 'nuoma' && (
                <div>
                  <label
                    htmlFor="booking-return-date"
                    className="block text-sm font-medium text-[#151A20] mb-1"
                  >
                    Nuomos pabaigos data
                  </label>
                  <input
                    id="booking-return-date"
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#151A20] tabular-nums"
                  />
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-desc"
                className="block text-sm font-medium text-[#151A20] mb-1"
              >
                {type === 'autodalys'
                  ? 'Ieškomos dalies pavadinimas arba aprašymas'
                  : 'Aprašymas (neprivaloma)'}{' '}
                {type === 'autodalys' && <span className="text-[#B42318]">*</span>}
              </label>
              <textarea
                id="booking-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  type === 'autodalys'
                    ? 'Nurodykite detalės pavadinimą, pusę ar kitus požymius'
                    : 'Trumpai aprašykite klausimą ar pageidavimą'
                }
                className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#151A20] resize-y ${
                  errors.description ? 'border-[#B42318]' : 'border-[#DCE3EA]'
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-[#B42318]">{errors.description}</p>
              )}
            </div>

            <div className="p-3.5 rounded-lg bg-[#F2F5F8] border border-[#DCE3EA] flex items-start gap-2.5 text-xs text-[#546070] leading-relaxed">
              <Info className="w-4 h-4 text-[#151A20] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Ši svetainė yra statinė ir nenaudoja serverio — paspaudus mygtuką bus suformuotas
                laiškas adresu <strong className="text-[#151A20]">{dept.recipientEmail}</strong>.
                Asmens duomenys naršyklės saugykloje (localStorage) nesaugomi.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={dept.phoneHref}
                onClick={() => trackEvent('phone_click', { department: `modal_${type}` })}
                className="text-sm font-semibold text-[#151A20] inline-flex items-center gap-1.5 hover:text-[#DE8719] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
                <span>Arba skambinti: {dept.phoneLabel}</span>
              </a>

              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors cursor-pointer"
              >
                Paruošti laišką
              </button>
            </div>
          </form>

          {/* Honest composed mailto preview (no fake success message) */}
          {composedEmail && (
            <div className="mt-5 p-5 rounded-xl bg-[#F2F5F8] border border-[#151A20]/25 space-y-3">
              <div>
                <p className="text-sm font-bold text-[#151A20]">
                  Laiškas paruoštas — reikia išsiųsti savo pašto programoje
                </p>
                <p className="mt-1 text-xs text-[#546070] leading-relaxed">
                  Ši demonstracija negali patikrinti automatinio išsiuntimo. Paspauskite „Atidaryti
                  pašto programą“ arba nukopijuokite tekstą ir išsiųskite jį rankiniu būdu. Vizito
                  laiką patvirtina UAB „Aljuva“.
                </p>
              </div>

              <div className="p-3.5 rounded-md bg-white border border-[#DCE3EA] text-xs font-mono-tech text-[#151A20] whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                <div>
                  <strong>Gavėjas:</strong> {composedEmail.to}
                </div>
                <div>
                  <strong>Tema:</strong> {composedEmail.subject}
                </div>
                <div className="mt-2 pt-2 border-t border-[#DCE3EA]">{composedEmail.body}</div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={composedEmail.mailtoHref}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-[#151A20] text-white hover:bg-[#F39A28] hover:text-[#151A20] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Atidaryti pašto programą</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md bg-white border border-[#DCE3EA] text-[#151A20] hover:bg-[#DCE3EA]/40 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#151A20]" aria-hidden="true" />
                      <span>Nukopijuota</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Kopijuoti tekstą</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
