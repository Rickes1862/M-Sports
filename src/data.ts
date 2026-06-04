/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trainer, ClassItem, Review, PricingPlan } from './types';

export const TRAINERS: Trainer[] = [
  {
    id: 'marc',
    name: 'Marc van de Vliert',
    role: 'Hoofdtrainer & Oprichtingscoach',
    bio: 'Met meer dan 15 jaar wedstrijd- en coachingervaring begeleidt Marc zowel absolute beginners als wedstrijdvechters naar een hoger niveau. Zijn lessen combineren messcherpe techniek met gedisciplineerde conditie.',
    specialties: ['Techniek & Tactiek', 'Wedstrijdbegeleiding', 'Mentale Weerbaarheid'],
    avatar: 'M'
  },
  {
    id: 'sarah',
    name: 'Sarah El Mensouri',
    role: 'Trainer Recreanten & Dames-Only',
    bio: 'Sarah heeft een passie voor explosieve cardio en zaktrainingen. Zij zorgt ervoor dat iedereen met een glimlach én voldaan gevoel de zaal verlaat. Ze is de drijvende kracht achter de populaire Dames-Only groepen.',
    specialties: ['Zaktraing Conditie', 'Dames-Only Kickboksen', 'Boksfrequentie & Cardio'],
    avatar: 'S'
  },
  {
    id: 'ryan',
    name: 'Ryan van der Graaf',
    role: 'Jeugdcoach & Personal Trainer',
    bio: 'Ryan is gespecialiseerd in het trainen van de jeugd van 8 t/m 14 jaar. Hij focust op discipline, respect, motoriek en vooral speels spelplezier. Daarnaast verzorgt hij intensieve 1-op-1 personal trainingen.',
    specialties: ['Pedagogische Jeugdlessen', 'Agility & Kracht', 'Personal Training'],
    avatar: 'R'
  }
];

export const CLASSES: ClassItem[] = [
  // Maandag
  {
    id: 'ma-1',
    name: 'Jeugdkickboksen',
    day: 'Maandag',
    dayIndex: 0,
    time: '17:00 - 18:00',
    trainer: 'Ryan van der Graaf',
    level: 'Jeugd (8-14 jaar)',
    type: 'jeugd',
    capacity: 20,
    spotsLeft: 5
  },
  {
    id: 'ma-2',
    name: 'Zaktraining Conditie',
    day: 'Maandag',
    dayIndex: 0,
    time: '18:30 - 19:30',
    trainer: 'Sarah El Mensouri',
    level: 'Alle niveaus (Geen Sparren)',
    type: 'zaktraining',
    capacity: 24,
    spotsLeft: 8
  },
  {
    id: 'ma-3',
    name: 'Kickboksen Recreanten',
    day: 'Maandag',
    dayIndex: 0,
    time: '19:45 - 20:45',
    trainer: 'Marc van de Vliert',
    level: 'Beginners & Wat Ervaring',
    type: 'kickboksen',
    capacity: 22,
    spotsLeft: 4
  },

  // Dinsdag
  {
    id: 'di-1',
    name: 'Dames-Only Kickboksen',
    day: 'Dinsdag',
    dayIndex: 1,
    time: '19:00 - 20:00',
    trainer: 'Sarah El Mensouri',
    level: 'Alleen voor Vrouwen',
    type: 'vrouwen',
    capacity: 18,
    spotsLeft: 3
  },
  {
    id: 'di-2',
    name: 'Sparring & Combinatie',
    day: 'Dinsdag',
    dayIndex: 1,
    time: '20:15 - 21:15',
    trainer: 'Marc van de Vliert',
    level: 'Wat Ervaring / Gevorderd',
    type: 'sparren',
    capacity: 16,
    spotsLeft: 6
  },

  // Woensdag
  {
    id: 'wo-1',
    name: 'Jeugdkickboksen',
    day: 'Woensdag',
    dayIndex: 2,
    time: '16:30 - 17:30',
    trainer: 'Ryan van der Graaf',
    level: 'Jeugd (8-14 jaar)',
    type: 'jeugd',
    capacity: 20,
    spotsLeft: 7
  },
  {
    id: 'wo-2',
    name: 'Zaktraining Conditie',
    day: 'Woensdag',
    dayIndex: 2,
    time: '18:30 - 19:30',
    trainer: 'Sarah El Mensouri',
    level: 'Alle niveaus (Geen Sparren)',
    type: 'zaktraining',
    capacity: 24,
    spotsLeft: 5
  },
  {
    id: 'wo-3',
    name: 'Kickboksen Algemeen',
    day: 'Woensdag',
    dayIndex: 2,
    time: '19:42 - 20:45',
    trainer: 'Marc van de Vliert',
    level: 'Alle niveaus',
    type: 'kickboksen',
    capacity: 22,
    spotsLeft: 2
  },

  // Donderdag
  {
    id: 'do-1',
    name: 'Dames-Only Zaktraining',
    day: 'Donderdag',
    dayIndex: 3,
    time: '19:00 - 20:00',
    trainer: 'Sarah El Mensouri',
    level: 'Alleen voor Vrouwen',
    type: 'vrouwen',
    capacity: 18,
    spotsLeft: 4
  },
  {
    id: 'do-2',
    name: 'Kickboksen Partner Techniek',
    day: 'Donderdag',
    dayIndex: 3,
    time: '20:05 - 21:05',
    trainer: 'Marc van de Vliert',
    level: 'Alle niveaus',
    type: 'kickboksen',
    capacity: 20,
    spotsLeft: 9
  },

  // Vrijdag
  {
    id: 'vr-1',
    name: 'Zaktraining Explosief',
    day: 'Vrijdag',
    dayIndex: 4,
    time: '18:00 - 19:00',
    trainer: 'Sarah El Mensouri',
    level: 'Alle niveaus',
    type: 'zaktraining',
    capacity: 24,
    spotsLeft: 11
  },
  {
    id: 'vr-2',
    name: 'Vrij Sparren & Focus Pads',
    day: 'Vrijdag',
    dayIndex: 4,
    time: '19:15 - 20:30',
    trainer: 'Marc van de Vliert',
    level: 'Gevorderden / Sparringspartners',
    type: 'sparren',
    capacity: 15,
    spotsLeft: 6
  },

  // Zaterdag
  {
    id: 'za-1',
    name: 'Ouder & Kind Kickboksen',
    day: 'Zaterdag',
    dayIndex: 5,
    time: '10:00 - 11:00',
    trainer: 'Ryan van der Graaf',
    level: 'Kind + Ouder speels',
    type: 'jeugd',
    capacity: 16,
    spotsLeft: 3
  },
  {
    id: 'za-2',
    name: 'Personal Training (Op afspraak)',
    day: 'Zaterdag',
    dayIndex: 5,
    time: '11:15 - 12:15',
    trainer: 'Marc van de Vliert',
    level: '1-op-1 Elite Coaching',
    type: 'pt',
    capacity: 2,
    spotsLeft: 1
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Dennis de Graaf',
    rating: 5,
    text: 'Heerlijke plek in Alkmaar om te trainen. Marc legt technieken heel geduldig en professioneel uit. Je merkt dat de nadruk ligt op respect en progressie, niet op elkaar knock-out slaan.',
    date: '3 weken geleden',
    role: 'Lid sinds juni 2024 (Recreant)'
  },
  {
    id: 'rev-2',
    name: 'Anouk van der Meer',
    rating: 5,
    text: 'Dames-only lessen van Sarah zijn fantastisch! Ze stimuleert je om net die extra stap te zetten terwijl de sfeer super gezellig en laagdrempelig blijft. Na elke zaktraining ga ik met hernieuwde energie naar huis.',
    date: '1 maand geleden',
    role: 'Lid sinds januari 2025 (Damesgroep)'
  },
  {
    id: 'rev-3',
    name: 'Jasper Brinkhorst',
    rating: 5,
    text: 'M-Sports is een echte familie-sportschool. Mijn zoon van 9 traint bij Ryan en is zichtbaar zelfverzekerder geworden op school. Er is veel individuele aandacht voor de jeugd.',
    date: '2 maanden geleden',
    role: 'Vader van Noah (Jeugdlid)'
  },
  {
    id: 'rev-4',
    name: 'Sven Oostwoud',
    rating: 5,
    text: 'Super nette gym, uitstekende bokszaken en een topmat. De zaktrainingen op maandagavond zijn loodzwaar maar geweldig voor je conditie. Ik heb hier in 3 maanden meer conditie opgebouwd dan in een jaar gewone fitness.',
    date: 'Vandaag',
    role: 'Lid sinds maart 2025 (Zaktraining)'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-jeugd',
    name: 'M-Sports Jeugd',
    price: 35.00,
    frequency: 'Per Maand',
    lessonsUrl: '1x per week trainen',
    features: [
      'Toegang tot alle Jeugdlessen (8-14 jaar)',
      'Pedagogische begeleiding & discipline',
      'Geert en respect centraal',
      'Gratis leengunsten tijdens proefles',
      'Maandelijks opzegbaar'
    ],
    type: 'jeugd'
  },
  {
    id: 'plan-recreant',
    name: 'Recreant Smart',
    price: 45.00,
    frequency: 'Per Maand',
    lessonsUrl: '2x per week trainen',
    features: [
      'Toegang tot Recreanten & Zaktrainingen',
      'Mix & match dagen en tijden',
      'Professionele trainersbegeleiding',
      'Volg je eigen tempo',
      'Fijne community in Alkmaar'
    ],
    popular: true,
    type: 'recreant'
  },
  {
    id: 'plan-unlimited',
    name: 'M-Sports Unlimited',
    price: 55.00,
    frequency: 'Per Maand',
    lessonsUrl: 'Onbeperkt toegang',
    features: [
      'Onbeperkt kickboksen, zaktraining & sparring',
      'Inclusief deelname aan alle specials',
      'Optie voor individueel techniekoverleg',
      'Korting op workshops & clubkleding',
      'Geen inschrijfkosten!'
    ],
    type: 'onbeperkt'
  },
  {
    id: 'plan-ritten',
    name: 'Flexibele Rittenkaart',
    price: 99.00,
    frequency: '10 Ritten',
    lessonsUrl: '6 maanden geldig',
    features: [
      'Ideaal voor onregelmatige roosters',
      'Geldig voor alle volwassen lessen',
      'Eenvoudig afschrijven per les',
      'Geen abonnementsverplichting',
      'Deelbaar met vriend of partner'
    ],
    type: 'rittenkaart'
  }
];

export const ALKMAAR_SEO_NAP = {
  name: 'M-Sports Kickboxing Alkmaar',
  address: 'Bergerweg 120, 1815 DM Alkmaar',
  parking: 'Gratis na 18:00 & in het weekend rondom de gym',
  phone: '072 - 511 22 34',
  whatsapp: '06 12 34 56 78',
  email: 'info@m-sportskickboxing-alkmaar.nl',
  hours: [
    { days: 'Maandag - Vrijdag', time: '16:30 - 21:30' },
    { days: 'Zaterdag', time: '09:30 - 13:00' },
    { days: 'Zondag', time: 'Gesloten (Personal Training op aanvraag)' }
  ]
};
