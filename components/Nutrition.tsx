
import React, { useState } from 'react';
import { NUTRITION_SERVICES, NUTRITION_QUIZ, INSTRUCTORS } from '../constants';

interface NutritionProps {
  onPlanRequest: (answers: Record<string, string>) => void;
}

export const Nutrition: React.FC<NutritionProps> = ({ onPlanRequest }) => {
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const nutritionist = INSTRUCTORS.find(i => i.id === 'lucia-v');

  const handleOptionSelect = (qId: string, option: string) => {
    setQuizAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleServiceDetailSelect = (serviceId: string, option: string) => {
    setQuizAnswers(prev => ({ ...prev, [`service_${serviceId}`]: option }));
  };

  const isQuizComplete = NUTRITION_QUIZ.every(q => quizAnswers[q.id]);
  
  const currentServiceData = NUTRITION_SERVICES.find(s => s.id === selectedService);

  // Helper to get specific icons for sub-options based on the category
  const getSubOptionIcon = (serviceId: string) => {
    switch(serviceId) {
      case 'planes': return '🥗';
      case 'antropo': return '📊';
      case 'suple': return '⚡';
      case 'clinica': return '🩺';
      default: return '✨';
    }
  };

  return (
    <section id="nutrition" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left: Info & Interactive Services */}
        <div className="flex-1 space-y-12">
          <div>
            <span className="text-emerald-600 font-black text-xs uppercase tracking-[0.3em] mb-3 block">Alimenta tu Rendimiento</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Mucho más que <br />
              <span className="text-emerald-500 underline decoration-emerald-100 decoration-8 underline-offset-4">comida sana.</span>
            </h2>
            <p className="text-slate-500 mt-6 text-lg font-medium">
              Explora nuestras especialidades. Haz clic en una categoría para <span className="text-slate-900 font-bold">entrar</span> y ver los servicios detallados.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {NUTRITION_SERVICES.map((s) => (
              <button 
                key={s.id} 
                onClick={() => setSelectedService(selectedService === s.id ? null : s.id)}
                className={`p-8 text-left bg-white rounded-[2.5rem] border transition-all relative overflow-hidden group ${
                  selectedService === s.id 
                    ? 'border-emerald-500 ring-4 ring-emerald-500/10 shadow-2xl translate-y-[-4px]' 
                    : 'border-slate-100 shadow-sm hover:border-emerald-200 hover:shadow-xl'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl transition-transform group-hover:scale-125 duration-500">{s.icon}</div>
                  {selectedService === s.id && (
                    <div className="bg-emerald-500 text-white p-1 rounded-full animate-bounce">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="4" /></svg>
                    </div>
                  )}
                </div>
                <h4 className="font-black text-slate-900 text-xl mb-2">{s.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{s.description}</p>
                <div className="flex items-center text-[10px] font-black text-emerald-600 uppercase tracking-widest gap-2 bg-emerald-50 px-3 py-1.5 rounded-full w-fit">
                  {selectedService === s.id ? 'Ocultar detalles' : 'Ver especialidades'}
                </div>
              </button>
            ))}
          </div>

          {/* Immersive Detailed View for the selected service */}
          {selectedService && currentServiceData && (
            <div className="bg-slate-50 p-10 rounded-[3.5rem] border-2 border-emerald-500/20 shadow-inner animate-in slide-in-from-bottom-6 fade-in duration-500 relative">
              <div className="absolute top-6 right-10 text-6xl opacity-10 pointer-events-none select-none font-black text-emerald-900">
                {getSubOptionIcon(currentServiceData.id)}
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-3xl">
                  {currentServiceData.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Personaliza tu {currentServiceData.title}</h3>
                  <p className="text-slate-500 text-sm mt-1">Selecciona la modalidad específica que mejor encaja con lo que buscas:</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentServiceData.options.map((opt) => {
                  const isSelected = quizAnswers[`service_${currentServiceData.id}`] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleServiceDetailSelect(currentServiceData.id, opt)}
                      className={`group flex items-center gap-4 p-5 rounded-3xl font-bold text-sm transition-all border text-left ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-xl scale-[1.02]'
                          : 'bg-white border-slate-100 text-slate-600 hover:bg-emerald-50 hover:border-emerald-200'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isSelected ? 'bg-white/20' : 'bg-slate-50 group-hover:bg-emerald-100 text-emerald-600'}`}>
                        {getSubOptionIcon(currentServiceData.id)}
                      </div>
                      <div className="flex-grow">
                        <span className="block">{opt}</span>
                        <span className={`text-[10px] font-medium opacity-70 block ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                          Haga clic para seleccionar este enfoque
                        </span>
                      </div>
                      {isSelected && (
                        <div className="text-white">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/50 flex items-center gap-3 text-xs text-slate-400 italic font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Una vez seleccionada, esta opción se enviará automáticamente con tu perfil de atleta.
              </div>
            </div>
          )}

          {/* Nutritionist Bio Card */}
          {nutritionist && (
            <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 flex flex-col sm:flex-row items-center gap-8 shadow-sm">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500 rounded-full blur-2xl opacity-20"></div>
                <img src={nutritionist.photo} alt={nutritionist.name} className="relative z-10 w-32 h-32 rounded-[2.5rem] object-cover border-4 border-white shadow-xl" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2 flex items-center justify-center sm:justify-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  Tu Nutricionista Colegiada
                </p>
                <h4 className="font-black text-slate-900 text-2xl">{nutritionist.name}</h4>
                <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-md">"{nutritionist.bio}"</p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
                  {nutritionist.specialties.map(spec => (
                    <span key={spec} className="px-3 py-1 bg-slate-50 text-[10px] font-bold text-slate-400 rounded-lg uppercase tracking-wider">{spec}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Needs Assessment Quiz Card */}
        <div className="flex-1 w-full max-w-lg lg:sticky lg:top-32">
          <div className="bg-slate-900 p-12 rounded-[4.5rem] text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group">
             {/* Background Effects */}
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-emerald-500/20 rounded-full blur-3xl transition-transform group-hover:scale-125 duration-700"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
            
            <div className="flex items-center justify-between mb-10 relative z-10">
              <h3 className="text-2xl font-black flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-emerald-500/20">?</span>
                Perfil Atleta
              </h3>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Paso 1 de 2</div>
            </div>
            
            <div className="space-y-10 relative z-10">
              {NUTRITION_QUIZ.map((q) => (
                <div key={q.id} className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] pl-1">{q.question}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleOptionSelect(q.id, opt)}
                        className={`text-[11px] font-black py-4 px-4 rounded-3xl transition-all border-2 uppercase tracking-widest text-center ${
                          quizAnswers[q.id] === opt 
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-2xl shadow-emerald-500/40 scale-95' 
                            : 'bg-slate-800/50 border-slate-700/50 text-slate-500 hover:border-emerald-500/40 hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button 
              disabled={!isQuizComplete}
              onClick={() => onPlanRequest(quizAnswers)}
              className={`w-full mt-12 py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.25em] transition-all relative overflow-hidden group ${
                isQuizComplete 
                  ? 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-[0_25px_50px_rgba(16,185,129,0.3)] hover:-translate-y-1' 
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
              }`}
            >
              <span className="relative z-10 flex items-center justify-center gap-4">
                SOLICITAR PLAN
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeWidth="3"/></svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <div className="mt-8 flex items-start gap-3 bg-slate-800/30 p-4 rounded-2xl border border-white/5">
              <span className="text-emerald-500 text-lg">💡</span>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
                Tus respuestas nos permiten filtrar las recomendaciones del Dr. y agilizar tu primera consulta gratuita.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
