import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/Products';
import { useCart } from '../components/cart';
import QuantitySelector from '../components/cart/QuantitySelector';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const { addToCart, checkout } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => 
    p.name.toLowerCase().replace(/\s+/g, '-') === id
  );

  if (!product) {
    return <div className="product-not-found">Product not found</div>;
  }

  const isOutOfStock = product.quantity <= 0;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity);
      checkout();
      // In a real app, you would update the product stock here
      // For now, we'll just log it
      console.log(`Purchased ${quantity} of ${product.name}`);
    }
  };

  return (
    <main className="product-details-container">
      <div className="product-image-section">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-main-image"
        />
      </div>
      
      <div className="product-info-section">
        <h1>{product.name}</h1>
        
        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-category">{product.category}</span>
          <span className={`product-stock ${isOutOfStock ? 'out-of-stock' : ''}`}>
            {isOutOfStock ? 'Out of Stock' : 'In Stock'}
          </span>
        </div>
        
        <div className="product-actions">
          {!isOutOfStock && (
            <QuantitySelector 
              value={quantity}
              max={product.quantity}
              onChange={setQuantity}
            />
          )}
          
          <button 
            className={`add-to-cart ${isOutOfStock ? 'disabled' : ''}`}
            disabled={isOutOfStock}
            onClick={handleAddToCart}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </button>
          
          <button 
            className={`buy-now ${isOutOfStock ? 'disabled' : ''}`}
            disabled={isOutOfStock}
            onClick={handleBuyNow}
          >
            {isOutOfStock ? 'Unavailable' : 'Buy Now'}
          </button>
        </div>
        
        <div className="product-details">
          <h3>Product Details</h3>
          <ul>
            <li><strong>Added:</strong> {new Date(product.date).toLocaleDateString()}</li>
            <li><strong>SKU:</strong> {product.name.slice(0, 3).toUpperCase()}-{Math.floor(Math.random() * 1000)}</li>
            <li><strong>Stock Availability:</strong> {product.quantity} items</li>
          </ul>
        </div>
      </div>
    </main>
  );
}