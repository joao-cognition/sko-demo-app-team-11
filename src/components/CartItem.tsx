import { CartItem as CartItemType } from '../types';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div
      style={{
        backgroundColor: 'rgb(248, 249, 250)',
        borderBottom: '1px solid rgb(222, 226, 230)',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <img
        src={item.product.image}
        alt={item.product.name}
        style={{
          width: '80px',
          height: '80px',
          objectFit: 'cover',
          borderRadius: '4px',
        }}
      />
      <div style={{ flex: 1 }}>
        <span style={{ color: 'rgb(33, 37, 41)', fontWeight: 'bold', display: 'block' }}>
          {item.product.name}
        </span>
        <span style={{ color: 'rgb(25, 135, 84)', display: 'block', marginTop: '4px' }}>
          ${item.product.price.toFixed(2)} each
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          style={{
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            width: '32px',
            height: '32px',
            borderRadius: '4px',
            fontSize: '18px',
          }}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span style={{ color: 'rgb(33, 37, 41)', minWidth: '40px', textAlign: 'center' }}>
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          style={{
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            width: '32px',
            height: '32px',
            borderRadius: '4px',
            fontSize: '18px',
          }}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <div style={{ minWidth: '100px', textAlign: 'right' }}>
        <span style={{ color: 'rgb(33, 37, 41)', fontWeight: 'bold' }}>
          ${(item.product.price * item.quantity).toFixed(2)}
        </span>
      </div>
      <button
        onClick={() => removeFromCart(item.product.id)}
        style={{
          backgroundColor: 'rgb(220, 53, 69)',
          color: 'rgb(255,255,255)',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          fontSize: '14px',
        }}
      >
        Remove
      </button>
    </div>
  );
}
