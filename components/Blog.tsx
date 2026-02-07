
import React from 'react';
import { BLOG_POSTS } from '../constants';

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Blog y Novedades</h2>
          <p className="text-slate-500">Aprende sobre fitness, nutrición y entérate de todo lo que pasa en el club.</p>
        </div>
        <button className="hidden sm:block text-indigo-600 font-bold hover:underline">Ver todas las entradas →</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {BLOG_POSTS.map(post => (
          <article key={post.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all">
            <div className="relative aspect-video overflow-hidden">
              <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-600 shadow-sm">{post.category}</span>
            </div>
            <div className="p-6">
              <p className="text-slate-400 text-xs font-medium mb-2">{post.date}</p>
              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
              <button className="text-sm font-bold text-indigo-600">Leer más</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
