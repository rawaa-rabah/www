
import jeansCasual1 from '@/assets/jeans-casual-1.jpg';
import jeansFormal1 from '@/assets/jeans-formal-1.jpg';
import jeansPlus1 from '@/assets/jeans-plus-1.jpg';
import jeansCasual2 from '@/assets/jeans-casual-2.jpg';
import jeansPlus2 from '@/assets/jeans-plus-2.jpg';
import jeansPlus3 from '@/assets/jeans-plus-3.jpg';
import jeansPlus4 from '@/assets/jeans-plus-4.jpg';

import { Product } from '@/types/Product';

export const menProducts: Product[] = [
  {
    id: 'relaxed-fit',
    name: 'Relaxed Fit',
    category: 'Casual',
    tags: 'Casual · High Rise · Blue',
    price: 41.99,
    image: jeansCasual1,
  },
  {
    id: 'dark-straight',
    name: 'Dark Straight',
    category: 'Formal',
    tags: 'Formal · Straight · Black',
    price: 46.00,
    image: jeansFormal1,
  },
  {
    id: 'comfort-stretch',
    name: 'Comfort Stretch',
    category: 'Plus Size',
    tags: 'Plus Size · Stretch · Indigo',
    price: 48.50,
    image: jeansPlus1,
  },
  {
    id: 'wide-leg',
    name: 'Wide Leg',
    category: 'Casual',
    tags: 'Casual · Wide · Light Blue',
    price: 45.25,
    image: jeansCasual2,
  },
];

export const menPlusSizeProducts: Product[] = [
  {
    id: 'plus-comfort-stretch',
    name: 'Comfort Stretch',
    category: 'Plus Size',
    tags: 'Plus Size · Stretch · Indigo',
    price: 48.50,
    image: jeansPlus1,
  },
  {
    id: 'plus-straight-dark',
    name: 'Straight Dark',
    category: 'Plus Size',
    tags: 'Plus Size · Straight · Black',
    price: 52.00,
    image: jeansPlus2,
  },
  {
    id: 'plus-high-rise',
    name: 'High Rise Support',
    category: 'Plus Size',
    tags: 'Plus Size · High Rise · Blue',
    price: 50.25,
    image: jeansPlus3,
  },
  {
    id: 'plus-relaxed-stone',
    name: 'Relaxed Stone',
    category: 'Plus Size',
    tags: 'Plus Size · Relaxed · Stone',
    price: 49.75,
    image: jeansPlus4,
  },
];