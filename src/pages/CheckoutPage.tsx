import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const tax = totalPrice * 0.08;
  const total = totalPrice + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  const handleConfirmationClose = () => {
    clearCart();
    navigate('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (items.length === 0 && !showConfirmation) {
    navigate('/cart');
    return null;
  }

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh', padding: '24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'black', marginBottom: '32px' }}>Checkout</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ border: '1px solid #ccc', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
              <h2 style={{ color: '#333', marginBottom: '20px', fontSize: '20px' }}>Shipping Information</h2>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                  />
                </div>
              </div>
            </div>
            <div style={{ border: '1px solid #ccc', padding: '24px', borderRadius: '8px', marginBottom: '24px' }}>
              <h2 style={{ color: '#333', marginBottom: '20px', fontSize: '20px' }}>Payment Information</h2>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    placeholder="MM/YY"
                    required
                    style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#495057', marginBottom: '4px' }}>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    required
                    style={{ width: '100%', padding: '10px', border: '1px solid #ced4da', borderRadius: '4px', backgroundColor: 'white', color: '#495057' }}
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              style={{
                backgroundColor: '#198754',
                color: 'white',
                border: 'none',
                padding: '16px 32px',
                borderRadius: '4px',
                fontSize: '18px',
                width: '100%',
              }}
            >
              Place Order
            </button>
          </form>
          <div style={{ border: '1px solid #ccc', padding: '24px', borderRadius: '8px', height: 'fit-content' }}>
            <h2 style={{ color: '#333', marginBottom: '20px', fontSize: '20px' }}>Order Summary</h2>
            {items.map((item) => (
              <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: '#495057' }}>
                <span>{item.product.name} × {item.quantity}</span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #ccc', marginTop: '16px', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#495057' }}>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#495057' }}>
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', color: '#333' }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showConfirmation && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              color: '#212529',
              border: '1px solid #dee2e6',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              padding: '40px',
              borderRadius: '8px',
              textAlign: 'center',
              maxWidth: '400px',
            }}
          >
            <h2 style={{ color: '#198754', marginBottom: '16px' }}>Order Confirmed!</h2>
            <p style={{ color: '#495057', marginBottom: '24px' }}>
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            <button
              onClick={handleConfirmationClose}
              style={{
                backgroundColor: '#0d6efd',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '4px',
                fontSize: '16px',
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
