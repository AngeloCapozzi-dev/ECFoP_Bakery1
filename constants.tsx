
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pane di Velasca',
    description: 'Il nostro pane iconico a lievitazione naturale (24h), croccante fuori e soffice dentro.',
    price: '€4.50/kg',
    category: 'pane',
    image: 'https://picsum.photos/seed/bread1/800/600'
  },
  {
    id: '2',
    name: 'Focaccia Barese',
    description: 'Preparata dai nostri studenti con pomodorini freschi, olive e olio EVO della zona.',
    price: '€3.50/pezzo',
    category: 'rosticceria',
    image: 'https://picsum.photos/seed/focaccia/800/600'
  },
  {
    id: '3',
    name: 'Croissant al Burro',
    description: 'Sfoglia francese autentica, lavorata a mano con burro di altissima qualità.',
    price: '€1.50',
    category: 'pasticceria',
    image: 'https://picsum.photos/seed/croissant/800/600'
  },
  {
    id: '4',
    name: 'Torta di Mele "ECFoP"',
    description: 'Ricetta classica rivisitata con mele di stagione e cannella.',
    price: '€18.00',
    category: 'pasticceria',
    image: 'https://picsum.photos/seed/cake/800/600'
  },
  {
    id: '5',
    name: 'Pane ai Multicereali',
    description: 'Mix di semi tostati e farine integrali per un sapore deciso e rustico.',
    price: '€5.20/kg',
    category: 'pane',
    image: 'https://picsum.photos/seed/bread2/800/600'
  },
  {
    id: '6',
    name: 'Pizzette al Taglio',
    description: 'Impasto leggero con passata di pomodoro San Marzano e mozzarella filante.',
    price: '€2.50',
    category: 'rosticceria',
    image: 'https://picsum.photos/seed/pizza/800/600'
  }
];
