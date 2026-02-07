
export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';

export interface GymClass {
  id: string;
  name: string;
  instructor: string;
  startTime: string;
  duration: number; // in minutes
  day: DayOfWeek;
  capacity: number;
  enrolled: number;
  intensity: 'Baja' | 'Media' | 'Alta';
  color: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  recommended?: boolean;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  photo: string;
  bio: string;
}

export interface Reservation {
  id: string;
  classId: string;
  timestamp: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}
