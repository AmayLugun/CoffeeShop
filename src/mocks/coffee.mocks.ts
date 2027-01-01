import type { ImageSourcePropType } from 'react-native';
import {
  coffeeAmericano,
  coffeeFlatWhite,
  coffeeLatte,
  coffeeMocha,
} from '../assets/images';

export type CoffeeCategory = 'All Coffee' | 'Machiato' | 'Latte' | 'Americano';

export interface CoffeeItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CoffeeCategory, 'All Coffee'>;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  image: ImageSourcePropType;
}

export const COFFEE_CATEGORIES: CoffeeCategory[] = [
  'All Coffee',
  'Machiato',
  'Latte',
  'Americano',
];

export const MOCK_COFFEES: CoffeeItem[] = [
  {
    id: 'caffe-mocha',
    name: 'Caffe Mocha',
    subtitle: 'Deep Foam',
    category: 'Machiato',
    price: 4.53,
    rating: 4.8,
    reviews: 230,
    description:
      'A rich double espresso balanced with velvety steamed milk, dark cocoa, and silky micro-foam.',
    image: coffeeMocha,
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    subtitle: 'Espresso',
    category: 'Latte',
    price: 3.53,
    rating: 4.8,
    reviews: 194,
    description:
      'Smooth ristretto shots topped with a thin, glossy layer of lightly textured whole milk.',
    image: coffeeFlatWhite,
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    subtitle: 'Velvet Milk',
    category: 'Latte',
    price: 4.25,
    rating: 4.9,
    reviews: 312,
    description:
      'Sweet house-made caramel swirled into single-origin espresso and creamy steamed milk.',
    image: coffeeLatte,
  },
  {
    id: 'americano',
    name: 'Americano',
    subtitle: 'Single Origin',
    category: 'Americano',
    price: 3.2,
    rating: 4.7,
    reviews: 148,
    description:
      'Crisp, aromatic double espresso lengthened with filtered hot water for a clean finish.',
    image: coffeeAmericano,
  },
];
