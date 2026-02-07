
import React from 'react';
import { INSTRUCTORS } from '../constants';

export const Instructors: React.FC = () => {
  return (
    <section id="instructors" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl text-center md:text-left">
          <span className="text-indigo-600 font-black text-xs uppercase tracking-[0.3em] mb-3 block">Staff Elite</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Nuestros Expertos</h2>
          <p className="text-slate-500 text-lg font-medium">Contamos con los mejores profesionales certificados de la capital para guiarte en cada paso de tu transformación.</p>
        </div>
        <div className="hidden lg:flex items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-100">
          <div className="flex -space-x-3">
             {INSTRUCTORS.slice(0, 4).map(i => (
               <img key={i.id} src={i.photo} className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" alt="Small Staff" />
             ))}
          </div>
          <p className="text-xs font-bold text-slate-500 tracking-tight">Expertos en más de 20 disciplinas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {INSTRUCTORS.map((instructor) => (
          <div key={instructor.id} className="group relative bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img 
                src={instructor.photo} 
                alt={instructor.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Especialista</p>
                  <div className="flex flex-wrap gap-2">
                    {instructor.specialties.map((spec, idx) => (
                      <span key={idx} className="bg-white/10 backdrop-blur-md text-white text-[9px] font-bold px-2 py-1 rounded-lg border border-white/10">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 flex-grow flex flex-col relative z-10 bg-white">
              <div className="mb-4">
                <h3 className="text-slate-900 font-black text-xl leading-tight mb-1">{instructor.name}</h3>
                <p className="text-indigo-600 text-[10px] font-black uppercase tracking-widest">{instructor.role}</p>
              </div>
              
              <p className="text-slate-500 text-xs leading-relaxed italic mb-6">"{instructor.bio}"</p>
              
              <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">Ver Perfil Completo</button>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 bg-indigo-600 rounded-[3rem] text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <h3 className="text-3xl font-black mb-6 relative z-10">¿Buscas Entrenamiento Personalizado?</h3>
        <p className="text-indigo-100 mb-10 max-w-2xl mx-auto text-lg relative z-10 font-medium">Nuestros monitores también ofrecen sesiones 1 a 1 para maximizar tu progreso con una planificación adaptada exclusivamente a ti.</p>
        <button className="bg-white text-indigo-600 px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all shadow-2xl shadow-indigo-900/50">
          Reservar Sesión Personal
        </button>
      </div>
    </section>
  );
};
