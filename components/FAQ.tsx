
import React, { useState } from 'react';
import { FAQS } from '../constants';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-6 max-w-3xl mx-auto">
      <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-12">Preguntas Frecuentes</h2>
      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="font-bold text-slate-800">{faq.q}</span>
              <svg className={`w-5 h-5 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
