import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COMPANY_INFO, GALLERY_ITEMS, VISIT_STEPS } from '../data/businessData';

export function AboutGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="apie-mus"
      className="bg-white text-[#151A20] py-20 lg:py-24"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro + Visit process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-3">
              Apie įmonę
            </p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#151A20]"
            >
              Automobilių aptarnavimas ir susijusios paslaugos vienoje vietoje
            </h2>
            <p className="mt-4 text-base text-[#546070] leading-relaxed">
              {COMPANY_INFO.legalName} Ukmergėje teikia autoserviso, autodalių prekybos,
              automobilių nuomos ir techninės pagalbos kelyje paslaugas. Kiekvienam klientui
              svarbiausia — aiškiai aptarta darbų apimtis ir skaidri komunikacija prieš pradedant
              remontą.
            </p>
            {COMPANY_INFO.foundingYearNote.showInDemo && (
              <p className="mt-4 text-sm text-[#546070] p-4 rounded-lg bg-[#F2F5F8] border border-[#DCE3EA]">
                Esamoje svetainėje minima veiklos pradžia —{' '}
                <strong className="text-[#151A20] tabular-nums">
                  {COMPANY_INFO.foundingYearNote.year} m.
                </strong>{' '}
                Prieš viešą publikavimą šį faktą rekomenduojama patvirtinti su savininku.
              </p>
            )}
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-4">
              Kaip vyksta vizitas
            </p>
            <div className="divide-y divide-[#DCE3EA] border-y border-[#DCE3EA]">
              {VISIT_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono-tech text-sm font-medium text-[#F39A28]">
                    {step.number}
                  </span>
                  <h3 className="sm:col-span-4 text-xl font-bold text-[#151A20]">
                    {step.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-[#546070] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Illustrative Gallery with Keyboard Lightbox */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-2">
                Galerija
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#151A20]">
                Demonstraciniai vaizdai ir vieta tikroms nuotraukoms
              </h3>
            </div>
            <p className="text-xs text-[#546070] max-w-sm sm:text-right">
              Šios iliustracijos naudojamos tik demonstracijai ir neatspindi tikrų UAB „Aljuva“
              patalpų. Prieš viešinimą pakeiskite savininko nuotraukomis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group text-left rounded-xl overflow-hidden border border-[#DCE3EA] bg-[#F2F5F8] hover:border-[#151A20]/45 transition-colors cursor-pointer"
                aria-label={`Padidinti vaizdą: ${item.title}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#151A20]">
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 bg-white">
                  <p className="text-sm font-bold text-[#151A20]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#546070]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#151A20]/94 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3 text-white">
              <div>
                <p className="text-base font-bold">{activePhoto.title}</p>
                <p className="text-xs text-[#DCE3EA]/75">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-md border border-[#DCE3EA]/30 inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Uždaryti nuotraukų peržiūrą"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-black border border-white/15">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#151A20]/85 border border-white/25 text-white inline-flex items-center justify-center hover:bg-[#F39A28] hover:text-[#151A20] transition-colors cursor-pointer"
                aria-label="Ankstesnė nuotrauka"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#151A20]/85 border border-white/25 text-white inline-flex items-center justify-center hover:bg-[#F39A28] hover:text-[#151A20] transition-colors cursor-pointer"
                aria-label="Kita nuotrauka"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-[#DCE3EA]/70 tabular-nums">
              {lightboxIndex + 1} / {GALLERY_ITEMS.length} · Rodyklės: keisti · Escape: uždaryti
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
