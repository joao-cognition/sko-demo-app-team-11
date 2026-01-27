import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CartItem } from '../components/CartItem';

export function CartPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const tax = totalPrice * 0.08;
  const total = totalPrice + tax;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/signin?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (items.length === 0) {
    return (
      <div style={{ backgroundColor: 'rgb(255, 255, 255)', minHeight: '100vh', padding: '24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ color: 'rgb(0, 0, 0)', marginBottom: '24px' }}>Shopping Cart</h1>
          <div style={{ textAlign: 'center', padding: '60px', color: '#6c757d' }}>
            <p style={{ fontSize: '18px', marginBottom: '24px' }}>Your cart is empty</p>
            <Link
              to="/"
              style={{
                color: '#007bff',
                fontSize: '16px',
              }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'rgb(255, 255, 255)', minHeight: '100vh', padding: '24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ color: 'rgb(0, 0, 0)' }}>Shopping Cart</h1>
          <button
            onClick={clearCart}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #dc3545',
              color: '#dc3545',
              padding: '8px 16px',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          >
            Clear Cart
          </button>
        </div>
        <div style={{ marginBottom: '24px' }}>
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>
        <div style={{ backgroundColor: '#f0f0f0', padding: '20px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#333' }}>Subtotal</span>
            <span style={{ color: '#333' }}>${totalPrice.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#333' }}>Tax (8%)</span>
            <span style={{ color: '#333' }}>${tax.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ccc', paddingTop: '12px', marginTop: '12px' }}>
            <span style={{ color: '#333', fontWeight: 'bold', fontSize: '18px' }}>Total</span>
            <span style={{ color: 'green', fontWeight: 'bold', fontSize: '18px' }}>${total.toFixed(2)}</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
          <Link
            to="/"
            style={{
              color: '#007bff',
              padding: '12px 24px',
            }}
          >
            Continue Shopping
          </Link>
          <button
            onClick={handleCheckout}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              padding: '12px 32px',
              borderRadius: '4px',
              fontSize: '16px',
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
