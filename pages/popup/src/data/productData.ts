import images from './imageImports';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  type: 'meat' | 'vegetable' | 'toy';
}

export const Products: Product[] = [
  { id: 1, name: 'Beef', price: 5, image: images['a'], type: 'meat' },
  { id: 2, name: 'Chicken', price: 5, image: images['b'], type: 'meat' },
  { id: 3, name: 'Meat On Bone', price: 5, image: images['c'], type: 'meat' },
  { id: 4, name: 'Lamb', price: 5, image: images['d'], type: 'meat' },
  { id: 5, name: 'Fish', price: 5, image: images['e'], type: 'meat' },
  { id: 6, name: 'Cabbage', price: 5, image: images['f'], type: 'vegetable' },
  { id: 7, name: 'Carrot', price: 5, image: images['g'], type: 'vegetable' },
  { id: 8, name: 'Chinese Cabbage', price: 5, image: images['h'], type: 'vegetable' },
  { id: 9, name: 'Tomato', price: 5, image: images['i'], type: 'vegetable' },
  { id: 10, name: 'Eggplant', price: 5, image: images['j'], type: 'vegetable' },
  { id: 11, name: 'Bear', price: 10, image: images['k'], type: 'toy' },
  { id: 12, name: 'Truck', price: 15, image: images['l'], type: 'toy' },
  { id: 13, name: 'Car', price: 20, image: images['m'], type: 'toy' },
  { id: 14, name: 'Plane', price: 5, image: images['n'], type: 'toy' },
  { id: 15, name: 'Train', price: 5, image: images['o'], type: 'toy' },
];

export const itemImageMap = Object.fromEntries(
  Products.map(product => [product.name, product.image])
);
