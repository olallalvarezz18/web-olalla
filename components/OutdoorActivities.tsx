
import React from 'react';
import { OUTDOOR_ACTIVITIES } from '../constants';

export const OutdoorActivities: React.FC = () => {
  return (
    <section id="outdoor" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">Naturaleza y Deporte</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-2 mb-4">Entrena bajo el cielo</h2>
          <p className="text-slate-500 text-lg">Aprovecha nuestras zonas exteriores únicas para romper con la rutina del gimnasio tradicional.</p>
        </div>
        <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg">
          Zonas al Aire Libre: 1.200m²
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {OUTDOOR_ACTIVITIES.map((activity, index) => (
          <div key={index} className="group bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300">
            <div className="text-4xl mb-6 bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-indigo-50 transition-all">
              {activity.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{activity.name}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{activity.description}</p>
          </div>
        ))}
        
        <div className="lg:col-span-1 bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-[2rem] text-white flex flex-col justify-center overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10 scale-150 rotate-12">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" /></svg>
          </div>
          <h3 className="text-2xl font-bold mb-3 relative z-10">Próximamente...</h3>
          <p className="text-indigo-100 text-sm relative z-10">Estamos preparando una zona de Calistenia y un Rocódromo exterior para finales de año.</p>
        </div>
      </div>
    </section>
  );
};
