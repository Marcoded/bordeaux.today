import { 
  addDays, 
  subDays, 
  startOfWeek, 
  endOfWeek, 
  addWeeks,
  startOfMonth,
  endOfMonth
} from 'date-fns';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  tags: string[];
  image?: string;
  price?: number;
  isFree: boolean;
}

const eventTags = [
  'Music', 'Food', 'Art', 'Sport', 'Tech', 'Culture', 
  'Workshop', 'Festival', 'Market', 'Theater', 'Dance', 'Comedy'
];

const locations = [
  'Place de la Bourse',
  'Grand Théâtre de Bordeaux',
  'Musée d\'Art Contemporain',
  'Quais de Bordeaux',
  'Parc Bordelais',
  'Opéra National',
  'Hangar 14',
  'Darwin Ecosystem',
  'Château du Hâ',
  'Place Gambetta'
];

const today = new Date();

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Jazz sous les étoiles',
    description: 'Une soirée jazz exceptionnelle avec des musiciens locaux et internationaux.',
    date: today,
    time: '20:00',
    location: 'Quais de Bordeaux',
    tags: ['Music', 'Culture'],
    isFree: false,
    price: 25
  },
  {
    id: '2',
    title: 'Marché des Capucins',
    description: 'Le plus grand marché de Bordeaux avec des produits frais et locaux.',
    date: subDays(today, 1),
    time: '08:00',
    location: 'Marché des Capucins',
    tags: ['Food', 'Market'],
    isFree: true
  },
  {
    id: '3',
    title: 'Exposition Art Moderne',
    description: 'Découvrez les œuvres d\'artistes contemporains bordelais.',
    date: addDays(today, 1),
    time: '14:00',
    location: 'Musée d\'Art Contemporain',
    tags: ['Art', 'Culture'],
    isFree: false,
    price: 12
  },
  {
    id: '4',
    title: 'Course du Médoc',
    description: 'Marathon mythique à travers les vignobles du Médoc.',
    date: addDays(today, 2),
    time: '09:00',
    location: 'Pauillac',
    tags: ['Sport'],
    isFree: false,
    price: 80
  },
  {
    id: '5',
    title: 'Festival de Danse',
    description: 'Spectacles de danse contemporaine et classique.',
    date: addDays(today, 3),
    time: '19:30',
    location: 'Grand Théâtre de Bordeaux',
    tags: ['Dance', 'Festival'],
    isFree: false,
    price: 35
  },
  {
    id: '6',
    title: 'Tech Meetup Bordeaux',
    description: 'Rencontre mensuelle des développeurs et entrepreneurs tech.',
    date: addDays(today, 5),
    time: '18:30',
    location: 'Darwin Ecosystem',
    tags: ['Tech', 'Workshop'],
    isFree: true
  },
  {
    id: '7',
    title: 'Spectacle de Comédie',
    description: 'Soirée humour avec les meilleurs comédiens de la région.',
    date: addDays(today, 7),
    time: '21:00',
    location: 'Hangar 14',
    tags: ['Comedy'],
    isFree: false,
    price: 18
  },
  {
    id: '8',
    title: 'Atelier Cuisine',
    description: 'Apprenez à cuisiner les spécialités bordelaises.',
    date: addDays(today, 10),
    time: '16:00',
    location: 'École de Cuisine',
    tags: ['Food', 'Workshop'],
    isFree: false,
    price: 45
  },
  {
    id: '9',
    title: 'Concert Classique',
    description: 'Orchestre National Bordeaux Aquitaine présente Beethoven.',
    date: addWeeks(today, 2),
    time: '20:30',
    location: 'Opéra National',
    tags: ['Music', 'Culture'],
    isFree: false,
    price: 50
  },
  {
    id: '10',
    title: 'Fête de la Musique',
    description: 'Concerts gratuits dans toute la ville de Bordeaux.',
    date: addWeeks(today, 3),
    time: '15:00',
    location: 'Centre-ville',
    tags: ['Music', 'Festival'],
    isFree: true
  }
];

export const getEventsByTimeRange = (range: 'today' | 'yesterday' | 'thisWeek' | 'nextWeek' | 'thisMonth' | 'all') => {
  switch (range) {
    case 'today':
      return mockEvents.filter(event => 
        event.date.toDateString() === today.toDateString()
      );
    case 'yesterday':
      return mockEvents.filter(event => 
        event.date.toDateString() === subDays(today, 1).toDateString()
      );
    case 'thisWeek':
      const startWeek = startOfWeek(today, { weekStartsOn: 1 });
      const endWeek = endOfWeek(today, { weekStartsOn: 1 });
      return mockEvents.filter(event => 
        event.date >= startWeek && event.date <= endWeek
      );
    case 'nextWeek':
      const nextWeekStart = startOfWeek(addWeeks(today, 1), { weekStartsOn: 1 });
      const nextWeekEnd = endOfWeek(addWeeks(today, 1), { weekStartsOn: 1 });
      return mockEvents.filter(event => 
        event.date >= nextWeekStart && event.date <= nextWeekEnd
      );
    case 'thisMonth':
      const startMonth = startOfMonth(today);
      const endMonth = endOfMonth(today);
      return mockEvents.filter(event => 
        event.date >= startMonth && event.date <= endMonth
      );
    default:
      return mockEvents;
  }
};