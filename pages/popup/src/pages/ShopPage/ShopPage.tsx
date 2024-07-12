import { useUserData } from '@src/hooks/useUserData';
import axios, { isAxiosError } from 'axios';
import './ShopPage.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { User } from '@src/types/user';
import { Products, Product } from '../../data/productData';

const ShopPage: React.FC = () => {
  // Fetches cached data from main page
  const {
    data: user,
    isLoading,
    isError,
    mutate,
  } = useUserData<User>(`${import.meta.env.VITE_API_BASE_URL}/api/user-pet-data`);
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
        {Products.map(product => (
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
