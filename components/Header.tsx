
import React from 'react';

interface HeaderProps {
  onNavigate: (section: string) => void;
  onLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onLogin }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass shadow-sm px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('hero')}>
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
        <h1 className="font-extrabold text-xl tracking-tight hidden md:block">Centro Deportivo <span className="text-indigo-600">Álvarez</span></h1>
      </div>
      
      <nav className="flex items-center gap-3 md:gap-6">
        <button onClick={() => onNavigate('schedule')} className="text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Horarios</button>
        <button onClick={() => onNavigate('nutrition')} className="text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Nutrición</button>
        <button onClick={() => onNavigate('instructors')} className="text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Monitores</button>
        <button onClick={() => onNavigate('gallery')} className="hidden sm:block text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Club</button>
        <button onClick={() => onNavigate('pricing')} className="text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Precios</button>
        <button onClick={() => onNavigate('contact')} className="hidden sm:block text-xs md:text-sm font-semibold hover:text-indigo-600 transition-colors">Contacto</button>
        <button 
          onClick={onLogin}
          className="bg-indigo-600 text-white px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
        >
          Login
        </button>
      </nav>
    </header>
  );
};
