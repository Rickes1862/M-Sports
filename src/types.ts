/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ClassItem {
  id: string;
  name: string;
  day: string; // 'Maandag' | 'Dinsdag' | etc.
  dayIndex: number; // 0 for Maandag, 6 for Zondag
  time: string; // '18:30 - 19:30'
  trainer: string;
  level: string; // 'Alle niveaus' | 'Beginners' | 'Gevorderden' | 'Jeugd (8-14)' | 'Dames'
  type: 'zaktraining' | 'kickboksen' | 'jeugd' | 'vrouwen' | 'sparren' | 'pt';
  capacity: number;
  spotsLeft: number;
}

export interface Booking {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: string;
  experience: 'Geen ervaring' | 'Wat ervaring' | 'Gevorderd';
  classItem: ClassItem | null;
  preferredDay: string;
  notes?: string;
  bookingDate: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number; // usually 5
  text: string;
  date: string;
  role: string; // e.g. "Lid sinds 1 jaar"
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  frequency: string; // 'Per Maand' | 'Per Kwartaal' | etc.
  lessonsUrl: string;
  features: string[];
  popular?: boolean;
  type: 'jeugd' | 'recreant' | 'onbeperkt' | 'rittenkaart';
}
