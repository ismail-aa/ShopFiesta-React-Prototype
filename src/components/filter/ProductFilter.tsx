import type { Product } from '../../types/Products';
import './ProductFilter.css';

type ProductFiltersProps = {
  products: Product[];
  activeCategory: string;
  onFilterChange: (category: string) => void;
};

export default function ProductFilter({ 
  products, 
  activeCategory, 
  onFilterChange 
}: ProductFiltersProps) {
  // Get unique categories dynamically
  const categories = ['All Products', ...new Set(products.map(p => p.category))];

  return (
    <div className="filters-container">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-button ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onFilterChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}