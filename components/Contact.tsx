
import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
        <div className="lg:w-1/2 p-12 text-white">
          <h2 className="text-4xl font-extrabold mb-6">¿Hablamos?</h2>
          <p className="text-slate-400 mb-10">Estamos aquí para ayudarte a empezar tu viaje fitness. Escríbenos o ven a visitarnos.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <p className="text-sm">Av. Deportiva 123, 28001 Madrid, España</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <p className="text-sm">+34 912 345 678</p>
            </div>
          </div>
          
          <div className="mt-12 rounded-2xl overflow-hidden h-64 grayscale contrast-125 opacity-70">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.4526978168233!2d-3.693457923429381!3d40.42104527143924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422886f3438843%3A0xe54955a80579e57!2sMadrid!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses" 
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" 
            />
          </div>
        </div>
        
        <div className="lg:w-1/2 bg-white p-12 flex flex-col justify-center">
          {submitted ? (
            <div className="text-center p-8 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">¡Mensaje Enviado!</h3>
              <p className="text-slate-500">Gracias por contactar con Centro Deportivo Álvarez. Te responderemos en menos de 24 horas.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-indigo-600 font-bold hover:underline"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Nombre</label>
                  <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Email</label>
                  <input required type="email" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Asunto</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 focus:outline-none focus:border-indigo-600 transition-all">
                  <option>Información Matrícula</option>
                  <option>Reserva de Pista</option>
                  <option>Problemas técnicos App</option>
                  <option>Otros</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Mensaje</label>
                <textarea required rows={4} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all"></textarea>
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-indigo-700 transition-all active:scale-[0.98]">
                Enviar Mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
