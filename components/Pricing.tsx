
import React from 'react';
import { PRICING_PLANS } from '../constants';
import { PricingPlan } from '../types';

interface PricingProps {
  onSubscribe: (plan: PricingPlan) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSubscribe }) => {
  return (
    <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Planes y Membresías</h2>
        <p className="text-slate-500">Sin permanencias ocultas, elige el que mejor se adapte a tu ritmo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PRICING_PLANS.map((plan) => (
          <div 
            key={plan.id}
            className={`relative p-8 rounded-3xl flex flex-col transition-all duration-300 hover:scale-[1.02] ${
              plan.recommended 
                ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10' 
                : 'bg-white border-2 border-slate-100 text-slate-900'
            }`}
          >
            {plan.recommended && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                Más Popular
              </span>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">{plan.price}€</span>
                <span className={`text-sm ${plan.recommended ? 'text-slate-400' : 'text-slate-500'}`}>/{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <svg className={`w-5 h-5 flex-shrink-0 ${plan.recommended ? 'text-indigo-400' : 'text-indigo-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              onClick={() => onSubscribe(plan)}
              className={`w-full py-4 rounded-xl font-bold transition-all active:scale-95 ${
                plan.recommended 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-xl shadow-indigo-900/20' 
                  : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
              }`}
            >
              Suscribirme
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 p-10 bg-indigo-50 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border border-indigo-100">
        <div>
          <h3 className="text-2xl font-bold text-indigo-900 mb-2">¿Buscas algo más personalizado?</h3>
          <p className="text-indigo-700/80">Ofrecemos bonos de entrenamiento personal y clases privadas. Consúltanos sin compromiso.</p>
        </div>
        <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold shadow-md hover:shadow-lg transition-all border border-indigo-100 whitespace-nowrap">
          Contactar con Recepción
        </button>
      </div>
    </section>
  );
};
