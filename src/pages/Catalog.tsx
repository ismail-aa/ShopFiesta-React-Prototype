import { Link } from 'react-router-dom';
import { products } from '../data/Products';
import './Catalog.css';

export default function Catalog() {
  return (
    <main className="catalog-container">
      <br/><br/><br/>
      <h1 className="catalog-title">Products Catalog</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.name} className="product-card">
            <div className="image-container">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image" 
              />
            </div>
            <h2>{product.name}</h2>
            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Category: {product.category}</p>
            <p>Stock: {product.quantity}</p>
            <p>Added: {new Date(product.date).toLocaleDateString()}</p>
            <Link to={`/product/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="details-link">View Details Before Purchase</Link>
          </div>
        ))}
      </div>
    </main>
  );
}