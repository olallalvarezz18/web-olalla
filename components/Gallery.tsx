
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-600 font-black text-xs uppercase tracking-[0.3em] mb-3 block">Experiencia Álvarez</span>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">El Club por Dentro</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Explora cada rincón de nuestros 3.500m² diseñados para tu máximo rendimiento y comodidad absoluta.</p>
      </div>
      
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 break-inside-avoid">
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
              <span className="text-white font-black text-xl tracking-tight leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {img.title}
              </span>
              <div className="w-12 h-1 bg-indigo-500 mt-2 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 bg-slate-900 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
        <h3 className="text-3xl font-black mb-4 relative z-10">¿Quieres verlo en persona?</h3>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto relative z-10">Ven a conocernos hoy mismo y te haremos un tour guiado por todas nuestras salas y áreas exteriores.</p>
        <button className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all shadow-xl">
          Solicitar Visita Guiada
        </button>
      </div>
    </section>
  );
};
