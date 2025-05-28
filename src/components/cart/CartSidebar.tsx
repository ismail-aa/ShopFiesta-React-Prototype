import useCart from './UseCart';
import './CartSidebar.css';

export default function CartSidebar() {
  const {
    cart,
    isOpen,
    total,
    toggleCart,
    updateQuantity,
    removeItem,
    checkout
  } = useCart();

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h3>Your Cart ({cart.length})</h3>
        <button onClick={toggleCart} className="close-btn">×</button>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h4>{item.name}</h4>
              <div className="item-controls">
                <input
                  type="number"
                  min="1"
                  max={item.maxQuantity}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, +e.target.value)}
                />
                <span>${item.price * item.quantity}</span>
              </div>
              <button 
                onClick={() => removeItem(item.id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <div className="total">Total: ${total.toFixed(2)}</div>
        <button 
          onClick={checkout} 
          disabled={!cart.length}
          className="checkout-btn"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}