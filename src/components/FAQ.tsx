import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/businessData';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="duk"
      className="bg-[#F2F5F8] text-[#151A20] py-20 lg:py-24 border-t border-[#DCE3EA]"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#546070] mb-3">
            Dažniausiai užduodami klausimai
          </p>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#151A20]"
          >
            Trumpai apie registraciją ir paslaugas
          </h2>
        </div>

        <div className="bg-white border border-[#DCE3EA] rounded-xl divide-y divide-[#DCE3EA]">
          {FAQ_ITEMS.map((item) => {
            const expanded = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : item.id)}
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F2F5F8]/50 transition-colors cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#151A20]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#546070] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-[#F39A28]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 text-sm sm:text-base text-[#546070] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
