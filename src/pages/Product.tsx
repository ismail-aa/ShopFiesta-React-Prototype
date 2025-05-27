import { useParams } from 'react-router-dom';
import { products } from '../data/Products';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  
  const product = products.find(p => 
    p.name.toLowerCase().replace(/\s+/g, '-') === id
  );

  if (!product) {
    return <div className="product-not-found">Product not found</div>;
  }

  const isOutOfStock = product.quantity <= 0;

  return (
    <main className="product-details-container">
      <div className="product-image-section">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-main-image"
        />
      </div>
      
      <br/><br/>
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
          <button 
            className={`add-to-cart ${isOutOfStock ? 'disabled' : ''}`}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </button>
          <button 
            className={`buy-now ${isOutOfStock ? 'disabled' : ''}`}
            disabled={isOutOfStock}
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