
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Schedule } from './components/Schedule';
import { Pricing } from './components/Pricing';
import { Assistant } from './components/Assistant';
import { OutdoorActivities } from './components/OutdoorActivities';
import { Instructors } from './components/Instructors';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Modal } from './components/Modal';
import { Nutrition } from './components/Nutrition';
import { GymClass } from './types';

const App: React.FC = () => {
  const [reservations, setReservations] = useState<string[]>([]);
  const [showToast, setShowToast] = useState<string | null>(null);
  
  // Modal states
  const [modalContent, setModalContent] = useState<{ type: string; data?: any } | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const openModal = (type: string, data?: any) => {
    setModalContent({ type, data });
  };

  const closeModal = () => {
    setModalContent(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name');
    
    if (modalContent?.type === 'reserve') {
      const cls = modalContent.data as GymClass;
      setReservations(prev => [...prev, cls.id]);
      setShowToast(`¡Reserva confirmada para ${cls.name}, ${name}!`);
    } else if (modalContent?.type === 'pricing') {
      setShowToast(`¡Solicitud recibida! Pronto serás parte del plan ${modalContent.data.name}.`);
    } else if (modalContent?.type === 'login') {
      setShowToast(`Bienvenido de nuevo, ${formData.get('email')}`);
    } else if (modalContent?.type === 'freepass') {
      setShowToast(`¡Pase gratuito enviado a ${formData.get('email')}!`);
    } else if (modalContent?.type === 'nutrition_request') {
      setShowToast(`¡Gracias ${name}! La Dra. Lucía Valero revisará tu perfil de ${modalContent.data.goal}.`);
    }
    
    closeModal();
    setTimeout(() => setShowToast(null), 4000);
  };

  return (
    <div className="min-h-screen pb-20 relative">
      <Header 
        onNavigate={handleNavigate} 
        onLogin={() => openModal('login')} 
      />
      
      <main className="space-y-20">
        <section id="hero">
          <Hero 
            onExplore={() => handleNavigate('schedule')} 
            onFreePass={() => openModal('freepass')} 
          />
        </section>

        <section id="schedule">
          <Schedule 
            onReserve={(cls) => reservations.includes(cls.id) ? setReservations(prev => prev.filter(id => id !== cls.id)) : openModal('reserve', cls)} 
            reservations={reservations} 
          />
        </section>

        <section id="nutrition">
          <Nutrition onPlanRequest={(answers) => openModal('nutrition_request', answers)} />
        </section>

        <section id="instructors">
          <Instructors />
        </section>

        <section id="gallery">
          <Gallery />
        </section>

        <section id="outdoor">
          <OutdoorActivities />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="blog">
          <Blog />
        </section>

        <section id="pricing">
          <Pricing onSubscribe={(plan) => openModal('pricing', plan)} />
        </section>

        <section id="faq">
          <FAQ />
        </section>

        <section id="contact">
          <Contact />
        </section>

        <section id="assistant">
          <Assistant />
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-3xl font-bold mb-6">Centro Deportivo Álvarez</h3>
              <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">Referente en salud y bienestar físico con más de 3.500m² de instalaciones de última generación. Únete a la comunidad más fuerte de la ciudad.</p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'LinkedIn', 'YouTube'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-indigo-400 uppercase text-xs tracking-widest">Atajos</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><button onClick={() => handleNavigate('schedule')} className="hover:text-white transition-colors">Horarios de Clases</button></li>
                <li><button onClick={() => handleNavigate('nutrition')} className="hover:text-white transition-colors">Asesoría Nutricional</button></li>
                <li><button onClick={() => handleNavigate('instructors')} className="hover:text-white transition-colors">Nuestro Equipo</button></li>
                <li><button onClick={() => handleNavigate('pricing')} className="hover:text-white transition-colors">Membresías</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-indigo-400 uppercase text-xs tracking-widest">Newsletter</h4>
              <p className="text-slate-500 text-xs mb-4">Recibe consejos de fitness y ofertas exclusivas.</p>
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setShowToast('¡Te has suscrito a la newsletter!'); }}>
                <input type="email" placeholder="Email" className="bg-slate-800 text-white p-2 rounded-lg text-xs w-full focus:ring-1 focus:ring-indigo-600 focus:outline-none" required />
                <button className="bg-indigo-600 p-2 rounded-lg text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </button>
              </form>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between gap-4">
            <p className="text-slate-500 text-xs">© 2024 Centro Deportivo Álvarez. Pasión por el movimiento.</p>
            <p className="text-slate-500 text-xs flex items-center justify-center gap-1">Diseñado para la excelencia <span className="text-red-500">♥</span></p>
          </div>
        </div>
      </footer>

      {/* Modal Overlay System */}
      <Modal 
        isOpen={modalContent !== null} 
        onClose={closeModal} 
        title={
          modalContent?.type === 'reserve' ? `Reserva: ${modalContent.data.name}` :
          modalContent?.type === 'pricing' ? `Plan ${modalContent.data.name}` :
          modalContent?.type === 'login' ? 'Acceso Socios' :
          modalContent?.type === 'freepass' ? 'Consigue tu Pase VIP' : 
          modalContent?.type === 'nutrition_request' ? 'Finalizar Perfil Nutricional' : ''
        }
      >
        <form onSubmit={handleFormSubmit} className="space-y-5">
          {modalContent?.type === 'login' ? (
            <>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email del Socio</label>
                <input required name="email" type="email" placeholder="socio@ejemplo.com" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contraseña</label>
                <input required name="pass" type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600" />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nombre Completo</label>
                <input required name="name" type="text" placeholder="Juan Pérez" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Teléfono</label>
                  <input required name="tel" type="tel" placeholder="600 000 000" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</label>
                  <input required name="email" type="email" placeholder="email@ejemplo.com" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                </div>
              </div>
              {modalContent?.type === 'nutrition_request' && (
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                   <p className="text-xs text-emerald-700 font-bold uppercase mb-1">Resumen de tu Perfil:</p>
                   <p className="text-[11px] text-emerald-600">
                     Objetivo: {modalContent.data.goal} | Actividad: {modalContent.data.activity} | Dieta: {modalContent.data.habits}
                   </p>
                </div>
              )}
            </>
          )}
          <button type="submit" className={`w-full text-white font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-[0.98] ${modalContent?.type === 'nutrition_request' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
            {modalContent?.type === 'login' ? 'Entrar' : 'Confirmar Solicitud'}
          </button>
        </form>
      </Modal>

      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-8 py-4 rounded-3xl font-bold shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-2 border-slate-800 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            {showToast}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
