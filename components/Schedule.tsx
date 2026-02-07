
import React, { useState } from 'react';
import { DAYS, GYM_CLASSES } from '../constants';
import { DayOfWeek, GymClass } from '../types';

interface ScheduleProps {
  onReserve: (gymClass: GymClass) => void;
  reservations: string[];
}

export const Schedule: React.FC<ScheduleProps> = ({ onReserve, reservations }) => {
  const [activeDay, setActiveDay] = useState<DayOfWeek>('Lunes');

  const filteredClasses = GYM_CLASSES.filter(c => c.day === activeDay);

  return (
    <section id="schedule" className="py-20 px-6 max-w-7xl mx-auto bg-white rounded-[3rem] shadow-xl border border-slate-100 mb-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Horario de Actividades</h2>
        <p className="text-slate-500">Haz clic en una clase para reservar tu plaza instantáneamente.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              activeDay === day 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClasses.length > 0 ? (
          filteredClasses.map(cls => {
            const isBooked = reservations.includes(cls.id);
            const isFull = cls.enrolled >= cls.capacity;

            return (
              <div 
                key={cls.id}
                className={`group relative overflow-hidden rounded-2xl border-2 transition-all p-5 hover:shadow-xl ${
                  isBooked 
                    ? 'border-indigo-600 bg-indigo-50/50' 
                    : 'border-slate-100 bg-slate-50 hover:border-indigo-200'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded text-white ${cls.color}`}>
                    {cls.intensity}
                  </span>
                  <span className="text-sm font-bold text-slate-400">{cls.startTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-1">{cls.name}</h3>
                <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  {cls.instructor}
                </p>

                <div className="flex items-center justify-between mt-6">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-tighter">Plazas</span>
                    <span className="text-sm font-bold text-slate-700">{isBooked ? cls.enrolled + 1 : cls.enrolled}/{cls.capacity}</span>
                  </div>
                  
                  <button 
                    disabled={isFull && !isBooked}
                    onClick={() => onReserve(cls)}
                    className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                      isBooked 
                        ? 'bg-indigo-100 text-indigo-700' 
                        : isFull 
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-white text-slate-900 border-2 border-slate-200 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 active:scale-95'
                    }`}
                  >
                    {isBooked ? 'Reservado' : isFull ? 'Completo' : 'Reservar'}
                  </button>
                </div>

                {isBooked && (
                  <div className="absolute top-2 right-2 text-indigo-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-20 text-center">
            <p className="text-slate-400 italic font-medium">No hay clases programadas para este día.</p>
          </div>
        )}
      </div>
    </section>
  );
};
