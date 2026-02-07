
import React from 'react';
import { GYM_SQUARE_METERS } from '../constants';

interface HeroProps {
  onExplore: () => void;
  onFreePass: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onFreePass }) => {
  return (
    <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-indigo-200/40 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-100/40 rounded-full blur-[100px] -z-10"></div>

      <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <span className="bg-slate-900 text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
              Est. 2008
            </span>
            <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 border border-indigo-100">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              {GYM_SQUARE_METERS}m² Premium
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-slate-900">
              CENTRO <br />
              <span className="text-gradient">DEPORTIVO</span> <br />
              ÁLVAREZ
            </h1>
          </div>

          <p className="text-xl text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            No somos solo un gimnasio. Somos el epicentro del rendimiento en Madrid. Tecnología, comunidad y resultados reales.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-4 justify-center lg:justify-start">
            <button 
              onClick={onExplore} 
              className="group relative bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-[0_20px_40px_rgba(79,70,229,0.3)] hover:shadow-[0_25px_50px_rgba(79,70,229,0.4)] transition-all hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                RESERVAR CLASE
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-indigo-700 transition-transform translate-y-full group-hover:translate-y-0 duration-300"></div>
            </button>
            
            <button 
              onClick={onFreePass}
              className="bg-white border-2 border-slate-200 text-slate-900 px-10 py-5 rounded-2xl font-black text-lg hover:border-slate-900 transition-all active:scale-95"
            >
              Pruébalo Gratis
            </button>
          </div>

          <div className="flex items-center gap-6 pt-8 justify-center lg:justify-start border-t border-slate-100">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map(n => (
                <img key={n} className="w-12 h-12 rounded-2xl border-4 border-white shadow-sm object-cover" src={`https://i.pravatar.cc/150?u=${n+20}`} alt="Socio" />
              ))}
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 border-4 border-white flex items-center justify-center text-indigo-600 text-xs font-bold">
                +2k
              </div>
            </div>
            <div className="text-left">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Comunidad VIP</p>
              <p className="text-sm font-bold text-slate-900">Miembros satisfechos</p>
            </div>
          </div>
        </div>

        <div className="flex-1 relative lg:h-[700px] flex items-center justify-center">
          {/* Central Image with Floating Effect */}
          <div className="relative z-10 w-full max-w-[500px] animate-float">
            <div className="absolute -inset-4 bg-indigo-600/10 rounded-[3rem] blur-2xl -z-10 rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop" 
              alt="Atleta Centro Álvarez" 
              className="rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] object-cover w-full h-[600px] border-8 border-white"
            />
            
            {/* Floating Info Cards */}
            <div className="absolute top-10 -right-10 bg-white/90 backdrop-blur p-4 rounded-3xl shadow-2xl border border-white/50 max-w-[180px] hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/></svg>
                </div>
                <span className="text-xs font-black text-slate-900">HEALTH HUB</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">Bio-feedback en tiempo real en todas nuestras máquinas.</p>
            </div>

            <div className="absolute bottom-20 -left-12 bg-slate-900 p-5 rounded-3xl shadow-2xl max-w-[200px] hidden sm:block">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-2xl font-black text-white">4.9</span>
                <span className="text-indigo-400 text-xs font-bold">/5</span>
              </div>
              <div className="flex gap-0.5 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Reseñas Google</p>
            </div>
          </div>
          
          {/* Background Text Accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-slate-100 -z-20 pointer-events-none select-none opacity-50">
            GYM
          </div>
        </div>
      </div>
    </section>
  );
};
