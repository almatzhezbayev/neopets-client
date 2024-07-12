import { useUserData } from '@src/hooks/useUserData';
import { Inventory } from '@src/types/inventory';
import { itemImageMap } from '../../data/productData';
import './InventoryPage.css';

interface InventoryItemProps {
  name: string;
  quantity: number;
  image: string;
}

const InventoryItem = ({ name, quantity, image }: InventoryItemProps) => (
  <div className="inv-item">
    <img src={image} alt={name} className="inv-item-image" />
    <div className="inv-item-info">
      <h3 className="inv-item-name">{name}</h3>
      <p className="inv-item-quantity">Quantity: {quantity}</p>
    </div>
  </div>
);

const InventoryPage = () => {
  const {
    data: inventory,
    isLoading,
    isError,
  } = useUserData<Inventory>(`${import.meta.env.VITE_API_BASE_URL}/api/user-inventory`);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading inventory data</div>;

  return (
    <div className="inv-container">
      <h1 className="inv-title">Inventory</h1>
      <h2 className="inv-section-title">Food</h2>
      <div className="inv-grid">
        {inventory!.food.meat.map(item => (
          <InventoryItem key={item.name} name={item.name} quantity={item.quantity} image={itemImageMap[item.name]} />
        ))}
        {inventory!.food.veggies.map(item => (
          <InventoryItem key={item.name} name={item.name} quantity={item.quantity} image={itemImageMap[item.name]} />
        ))}
      </div>
      <h2 className="inv-section-title">Toys</h2>
      <div className="inv-grid">
        {inventory!.toys.map(item => (
          <InventoryItem key={item.name} name={item.name} quantity={item.quantity} image={itemImageMap[item.name]} />
        ))}
      </div>
    </div>
  );
};

export default InventoryPage;
