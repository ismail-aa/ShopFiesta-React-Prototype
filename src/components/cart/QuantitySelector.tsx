import './QuantitySelector.css';

export default function QuantitySelector({
  value,
  max,
  onChange
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const adjustQuantity = (amount: number) => {
    const newValue = Math.max(1, Math.min(value + amount, max));
    onChange(newValue);
  };

  return (
    <div className="quantity-selector">
      <button 
        onClick={() => adjustQuantity(-1)} 
        disabled={value <= 1}
      >
        −
      </button>
      <span>{value}</span>
      <button 
        onClick={() => adjustQuantity(1)} 
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}