
import { GymClass, PricingPlan, DayOfWeek, Instructor, QuizQuestion } from './types';

export const DAYS: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export const GYM_SQUARE_METERS = 3500;

export const NUTRITION_QUIZ: QuizQuestion[] = [
  {
    id: 'goal',
    question: '¿Cuál es tu objetivo principal?',
    options: ['Perder Grasa', 'Ganar Músculo', 'Rendimiento Deportivo', 'Salud General']
  },
  {
    id: 'activity',
    question: '¿Cuál es tu nivel de actividad diaria?',
    options: ['Sedentario', 'Moderado (3-4 días/semana)', 'Intenso (5+ días/semana)', 'Atleta Pro']
  },
  {
    id: 'habits',
    question: '¿Cómo definirías tu dieta actual?',
    options: ['Desequilibrada', 'Intento comer sano', 'Vegetariana/Vegana', 'Sigo un plan estricto']
  }
];

export const NUTRITION_SERVICES = [
  { 
    id: 'planes',
    title: 'Planes Personalizados', 
    description: 'Dietas adaptadas a tus macros y objetivos específicos.', 
    icon: '🍎',
    options: ['Dieta Equilibrada', 'Plan Keto', 'Plan Vegano/Vegetariano', 'Dieta Paleo', 'Ayuno Intermitente']
  },
  { 
    id: 'antropo',
    title: 'Seguimiento Antropométrico', 
    description: 'Mediciones de pliegues y composición corporal.', 
    icon: '📏',
    options: ['Valoración Presencial', 'Informe Digital Mensual', 'Estudio de Pliegues (ISAK)', 'Bioimpedancia Pro']
  },
  { 
    id: 'suple',
    title: 'Suplementación Deportiva', 
    description: 'Asesoramiento sobre qué suplementos necesitas realmente.', 
    icon: '💊',
    options: ['Pack Masa Muscular', 'Pack Definición', 'Recuperación Avanzada', 'Bienestar y Vitaminas']
  },
  { 
    id: 'clinica',
    title: 'Nutrición Clínica', 
    description: 'Tratamiento de patologías a través de la alimentación.', 
    icon: '🏥',
    options: ['Control de Diabetes', 'Intolerancias Digestivas', 'Nutrición Hormonal', 'Salud Cardiovascular']
  }
];

export const OUTDOOR_ACTIVITIES = [
  { name: 'Pádel Pro', description: '4 pistas panorámicas de última generación.', icon: '🎾' },
  { name: 'Cross-Training Exterior', description: 'Zona de jaulas y neumáticos al aire libre.', icon: '🏋️‍♂️' },
  { name: 'Running Club', description: 'Salidas guiadas por rutas naturales cercanas.', icon: '🏃‍♂️' },
  { name: 'Yoga al Amanecer', description: 'Sesiones en nuestra terraza solárium.', icon: '🧘‍♀️' },
  { name: 'Piscina Olímpica', description: 'Clases de natación y nado libre exterior.', icon: '🏊‍♂️' },
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800', title: 'Sala de Fuerza Elite' },
  { url: 'https://images.unsplash.com/photo-1571902251103-d71b4bd1837b?q=80&w=800', title: 'Zona Cardio Tecnológica' },
  { url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800', title: 'Box de Crossfit Pro' },
  { url: 'https://images.unsplash.com/photo-1574673139739-444697658c69?q=80&w=800', title: 'Piscina Climatizada' },
  { url: 'https://images.unsplash.com/photo-1518611012118-2969c6a2c7a7?q=80&w=800', title: 'Estudio Yoga Zen' },
  { url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=800', title: 'Ring de Boxeo Profesional' },
  { url: 'https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=800', title: 'Zona de Calistenia' },
  { url: 'https://images.unsplash.com/photo-1594737625785-a6bad4b2ee8b?q=80&w=800', title: 'Área de Recuperación' },
  { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800', title: 'Vestuarios Premium' },
  { url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800', title: 'Sala de Spinning Inmersiva' },
  { url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=800', title: 'Zona de Peso Libre' },
  { url: 'https://images.unsplash.com/photo-1517130595327-e7ad9343729e?q=80&w=800', title: 'Sauna y Wellness' },
];

export const TESTIMONIALS = [
  { name: 'Laura G.', role: 'Socia desde 2021', text: 'El ambiente es increíble y las clases de HIIT con Carlos han cambiado mi forma física por completo.', stars: 5 },
  { name: 'Miguel R.', role: 'Atleta Amateur', text: 'Las instalaciones de 3500m2 permiten entrenar cómodo incluso en horas punta. El mejor gym de la ciudad.', stars: 5 },
  { name: 'Sofía L.', role: 'Socia Premium', text: 'Me encanta la zona de outdoor. Hacer yoga al amanecer en la terraza es la mejor forma de empezar el día.', stars: 4 },
];

export const FAQS = [
  { q: '¿Hay permanencia en los contratos?', a: 'No, en Centro Deportivo Álvarez creemos en tu libertad. Puedes darte de baja avisando con 15 días de antelación.' },
  { q: '¿Qué incluye la matrícula?', a: 'La matrícula incluye una valoración física inicial, acceso a la App personalizada y una sesión de bienvenida con un monitor.' },
  { q: '¿Tienen parking para socios?', a: 'Sí, contamos con parking gratuito durante 2 horas para todos nuestros abonados.' },
  { q: '¿A qué edad se puede empezar?', a: 'A partir de los 14 años con autorización materna/paterna y supervisión de nuestros monitores.' },
];

export const BLOG_POSTS = [
  { id: 1, title: '5 Consejos para mejorar tu sentadilla', date: '12 May, 2024', category: 'Entrenamiento', img: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=600' },
  { id: 2, title: 'La importancia de la hidratación', date: '08 May, 2024', category: 'Nutrición', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600' },
  { id: 3, title: 'Nueva zona de Calistenia exterior', date: '01 May, 2024', category: 'Noticias', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600' },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'carlos-a',
    name: 'Carlos Álvarez',
    role: 'Head Coach & Fundador',
    specialties: ['Crossfit', 'HIIT', 'Levantamiento Olímpico'],
    photo: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Más de 15 años de experiencia transformando vidas a través del entrenamiento funcional.'
  },
  {
    id: 'elena-m',
    name: 'Elena Martínez',
    role: 'Instructora de Yoga & Pilates',
    specialties: ['Hatha Yoga', 'Vinyasa', 'Rehabilitación'],
    photo: 'https://images.unsplash.com/photo-1552196564-972b20116d61?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Especialista en equilibrio cuerpo-mente y técnicas de respiración consciente.'
  },
  {
    id: 'david-r',
    name: 'David Ramos',
    role: 'Especialista en Ciclo Indoor',
    specialties: ['Spinning', 'Entrenamiento de Resistencia'],
    photo: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Energía pura en cada pedalada. David te llevará a tu límite cardiovascular.'
  },
  {
    id: 'lucia-v',
    name: 'Dra. Lucía Valero',
    role: 'Nutricionista Deportiva',
    specialties: ['Nutrición Deportiva', 'Nutrición Clínica'],
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Dra. en Nutrición por la UAM. Mi objetivo es que tu dieta sea tu mayor aliado.'
  },
  {
    id: 'marina-g',
    name: 'Marina García',
    role: 'Coordinadora Actividades',
    specialties: ['Zumba', 'Body Pump', 'Baile'],
    photo: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Apasionada del fitness grupal y de hacer que cada clase sea una fiesta.'
  },
  {
    id: 'roberto-v',
    name: 'Roberto Valdés',
    role: 'Instructor de Boxeo',
    specialties: ['Boxeo recreativo', 'Defensa Personal'],
    photo: 'https://images.unsplash.com/photo-1549476464-37392f71752a?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Ex-competidor dedicado a enseñar la técnica y disciplina del noble arte.'
  },
  {
    id: 'sandra-k',
    name: 'Sandra Kovak',
    role: 'Entrenadora Personal',
    specialties: ['Tonificación', 'Glúteo', 'Pérdida de Peso'],
    photo: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Especialista en transformaciones físicas femeninas de alto impacto.'
  },
  {
    id: 'marco-p',
    name: 'Marco Polo',
    role: 'Monitor de Natación',
    specialties: ['Perfeccionamiento', 'Waterpolo'],
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&h=700&auto=format&fit=crop',
    bio: 'Dominio total del medio acuático para todas las edades y niveles.'
  }
];

export const GYM_CLASSES: GymClass[] = [
  { id: '1', name: 'Crossfit', instructor: 'Carlos A.', startTime: '08:00', duration: 60, day: 'Lunes', capacity: 20, enrolled: 15, intensity: 'Alta', color: 'bg-red-500' },
  { id: '2', name: 'Yoga Flow', instructor: 'Elena M.', startTime: '09:00', duration: 45, day: 'Lunes', capacity: 15, enrolled: 8, intensity: 'Baja', color: 'bg-blue-400' },
  { id: '3', name: 'Spinning', instructor: 'David R.', startTime: '18:00', duration: 50, day: 'Lunes', capacity: 25, enrolled: 22, intensity: 'Alta', color: 'bg-yellow-500' },
  { id: '4', name: 'Pilates', instructor: 'Lucía S.', startTime: '10:00', duration: 60, day: 'Martes', capacity: 12, enrolled: 10, intensity: 'Media', color: 'bg-emerald-400' },
  { id: '5', name: 'Body Pump', instructor: 'Jorge P.', startTime: '19:00', duration: 60, day: 'Martes', capacity: 30, enrolled: 28, intensity: 'Alta', color: 'bg-orange-500' },
  { id: '6', name: 'Zumba', instructor: 'Marina G.', startTime: '11:00', duration: 50, day: 'Miércoles', capacity: 25, enrolled: 15, intensity: 'Media', color: 'bg-pink-400' },
  { id: '7', name: 'HIIT', instructor: 'Carlos A.', startTime: '07:30', duration: 45, day: 'Jueves', capacity: 15, enrolled: 12, intensity: 'Alta', color: 'bg-red-600' },
  { id: '8', name: 'Boxeo', instructor: 'Roberto V.', startTime: '20:00', duration: 60, day: 'Viernes', capacity: 12, enrolled: 12, intensity: 'Alta', color: 'bg-slate-700' },
  { id: '9', name: 'Estiramientos', instructor: 'Elena M.', startTime: '10:00', duration: 30, day: 'Sábado', capacity: 20, enrolled: 5, intensity: 'Baja', color: 'bg-teal-300' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Básico',
    price: 29.99,
    period: 'mes',
    features: ['Acceso ilimitado a sala', 'Vestuarios y duchas', 'App de entrenamiento', '1 invitación mensual'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 45.00,
    period: 'mes',
    features: ['Todo el Plan Básico', 'Todas las clases colectivas', 'Actividades al aire libre', 'Acceso a sauna', 'Toalla incluida'],
    recommended: true,
  },
  {
    id: 'yearly',
    name: 'Anual (Ahorro)',
    price: 399.00,
    period: 'año',
    features: ['Todo el Plan Premium', '2 meses gratis', 'Entrenamiento personal mensual', 'Camiseta exclusiva del club'],
  }
];
