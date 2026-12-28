import { useCallback, useEffect, useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { CONTACTS, type VehicleSystemId } from './data/businessData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { VehicleScene } from './components/VehicleScene';
import { PartsSection } from './components/PartsSection';
import { RentalSection } from './components/RentalSection';
import { AssistanceSection } from './components/AssistanceSection';
import { AboutGallerySection } from './components/AboutGallerySection';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal, type BookingPrefill } from './components/BookingModal';
import { initAnalyticsIfAllowed, trackEvent } from './utils/analytics';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [selectedSystem, setSelectedSystem] = useState<VehicleSystemId | null>(null);

  useEffect(() => {
    initAnalyticsIfAllowed();
  }, []);

  const openModal = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill || { type: 'remontas' });
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#151A20]">
      <a
        href="#pagrindinis-turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#F39A28] focus:text-[#151A20] focus:font-semibold focus:rounded-md"
      >
        Pereiti prie pagrindinio turinio
      </a>

      <Header onOpenBooking={() => openModal({ type: 'remontas' })} />

      <main id="pagrindinis-turinys" className="flex-1">
        <Hero onOpenBooking={() => openModal({ type: 'remontas' })} />

        <ServicesSection
          onInquireService={(serviceId, notePrefix) =>
            openModal({
              type: 'remontas',
              serviceId,
              description: notePrefix || '',
            })
          }
          onInspectSystem={(system) => setSelectedSystem(system)}
        />

        <VehicleScene
          selectedSystem={selectedSystem}
          onSelectSystem={setSelectedSystem}
          onOpenInquiry={(serviceId) =>
            openModal({
              type: 'remontas',
              serviceId,
            })
          }
        />

        <PartsSection
          onOpenPartsInquiry={({ makeModel, year, part }) =>
            openModal({
              type: 'autodalys',
              vehicle: makeModel,
              year,
              description: part,
            })
          }
        />

        <RentalSection
          onOpenRentalInquiry={() => openModal({ type: 'nuoma' })}
          onOpenStorageInquiry={() => openModal({ type: 'saugojimas' })}
        />

        <AssistanceSection />

        <AboutGallerySection />

        <FAQ />

        <ContactSection />
      </main>

      <Footer />

      {/* Mobile sticky bottom action bar (<= 15% viewport height) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#151A20] border-t border-[#2C3540] px-3 py-2.5 grid grid-cols-2 gap-2.5"
        role="region"
        aria-label="Greitieji veiksmai"
      >
        <a
          href={CONTACTS.service.phones[0].href}
          onClick={() => trackEvent('phone_click', { department: 'sticky_mobile_bar' })}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold rounded-md bg-[#1E252E] border border-[#2C3540] text-white"
        >
          <Phone className="w-4 h-4 text-[#F39A28]" aria-hidden="true" />
          <span>Skambinti</span>
        </a>
        <button
          type="button"
          onClick={() => {
            trackEvent('booking_open', { source: 'sticky_mobile_bar' });
            openModal({ type: 'remontas' });
          }}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] cursor-pointer"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Registruotis</span>
        </button>
      </div>

      <BookingModal
        open={modalOpen}
        prefill={bookingPrefill}
        onClose={closeModal}
      />
    </div>
  );
}
