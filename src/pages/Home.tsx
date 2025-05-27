import { useState } from 'react';
import { products } from '../data/Products';
import ProductFilter from '../components/filter/ProductFilter';
import './Home.css';
import { Link } from 'react-router-dom';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>('All Products');

  const filteredProducts = activeCategory === 'All Products' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <main className="home-container">
      <ProductFilter 
        products={products}
        activeCategory={activeCategory}
        onFilterChange={setActiveCategory} 
      />
      <br/><br/><br/>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.name} className="product-card">
            <div className="image-container">
              <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <h2>{product.name}</h2>
            <p>Price : ${product.price.toFixed(2)}</p>
            <p>Category : {product.category} </p>
            <Link to={`/product/${product.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="details-link">View Details Before Purchase</Link>
          </div>
        ))}
      </div>
    </main>
  );
}