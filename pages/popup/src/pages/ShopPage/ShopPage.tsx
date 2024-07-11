import { useState, useEffect } from 'react';
import axios from 'axios';
import images from './imageImports';
import './ShopPage.css';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  { id: 1, name: 'Beef', price: '$5', image: images['a'] },
  { id: 2, name: 'Chicken', price: '$5', image: images['b'] },
  { id: 3, name: 'Meat On Bone', price: '$5', image: images['c'] },
  { id: 4, name: 'Lamb', price: '$5', image: images['d'] },
  { id: 5, name: 'Fish', price: '$5', image: images['e'] },
  { id: 6, name: 'Cabbage', price: '$5', image: images['f'] },
  { id: 7, name: 'Carrot', price: '$5', image: images['g'] },
  { id: 8, name: 'Chinese Cabbage', price: '$5', image: images['h'] },
  { id: 9, name: 'Tomato', price: '$5', image: images['i'] },
  { id: 10, name: 'Eggplant', price: '$5', image: images['j'] },
  { id: 11, name: 'Bear', price: '$10', image: images['k'] },
  { id: 12, name: 'Truck', price: '$15', image: images['l'] },
  { id: 13, name: 'Car', price: '$20', image: images['m'] },
  { id: 14, name: 'Plane', price: '$5', image: images['n'] },
  { id: 15, name: 'Train', price: '$5', image: images['o'] },
];

const ShopPage: React.FC = () => {
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    chrome.storage.local.get(['username'], function (result) {
      if (result.username) {
        setUsername(result.username);
      }
    });
  }, []);

  const balance = 100;

  const handleBuy = async () => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/buy-meat`, {
        username: username, // Replace 'testuser' with actual username when implemented
      });
      alert(response.data.message); // Success message
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while processing your request');
    }
  };

  return (
    <div className="shop-container">
      <h1>Shop</h1>
      <div className="balance-display">Balance: ${balance}</div>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <button onClick={() => handleBuy()} className="buy-button">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
