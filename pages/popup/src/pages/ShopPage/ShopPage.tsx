import { useUserData } from '@src/hooks/useUserData';
import axios, { isAxiosError } from 'axios';
import images from './imageImports';
import './ShopPage.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  type: 'meat' | 'vegetable' | 'toy';
}

const products: Product[] = [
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

const ShopPage: React.FC = () => {
  // Fetches cached data from main page
  const { user, isLoading, isError, mutate } = useUserData(`${import.meta.env.VITE_API_BASE_URL}/api/user-pet-data`);
  // Handles cases where page is loading or error occurs when fetching data
  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading user data</div>;

  const username = user!.user_info.username;
  const balance = user!.user_info.balance;

  const handleBuy = async (product: Product) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/buy`, {
        username: username,
        itemName: product.name,
        itemType: product.type,
        price: product.price,
      });
      const newBalance = response.data.balance;
      // Update the cached user data with the new balance and rerenders page
      mutate(
        {
          ...user!,
          user_info: {
            ...user!.user_info,
            balance: newBalance,
          },
        },
        false,
      );

      toast.success(response.data.message);
    } catch (error) {
      console.error('Error:', error);
      if (isAxiosError(error) && error.response) {
        toast.error(error.response.data.error || error.response.data.message);
      } else {
        toast.error('An unexpected error occurred');
      }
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
              <p className="product-price">${product.price}</p>
              <button onClick={() => handleBuy(product)} className="buy-button">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
};

export default ShopPage;
