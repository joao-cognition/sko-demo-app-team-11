import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === productId);

  useEffect(() => {
    setIsLoading(true);
    setQuantity(1);
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [productId]);

  if (isLoading) {
    return (
      <div style={{ backgroundColor: 'white', minHeight: '100vh', padding: '24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
            <div style={{ backgroundColor: '#e9ecef', height: '400px', borderRadius: '8px' }} />
            <div>
              <div style={{ backgroundColor: '#e9ecef', height: '40px', borderRadius: '4px', marginBottom: '16px', width: '70%' }} />
              <div style={{ backgroundColor: '#e9ecef', height: '24px', borderRadius: '4px', marginBottom: '24px', width: '30%' }} />
              <div style={{ backgroundColor: '#e9ecef', height: '100px', borderRadius: '4px', marginBottom: '24px' }} />
              <div style={{ backgroundColor: '#e9ecef', height: '48px', borderRadius: '4px', width: '50%' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ backgroundColor: 'white', minHeight: '100vh', padding: '24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', paddingTop: '100px' }}>
          <h1 style={{ color: '#333333', marginBottom: '16px' }}>Product Not Found</h1>
          <p style={{ color: '#6c757d', marginBottom: '24px' }}>
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            style={{
              backgroundColor: '#0d6efd',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '4px',
              display: 'inline-block',
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh', padding: '24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          style={{ color: '#007bff', marginBottom: '24px', display: 'inline-block' }}
        >
          ← Back to {product.category}
        </Link>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginTop: '24px' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '8px',
            }}
          />
          <div>
            <h1 style={{ color: '#111111', marginBottom: '16px' }}>{product.name}</h1>
            <span style={{ color: '#28a745', fontSize: '24px', fontWeight: 'bold', display: 'block', marginBottom: '24px' }}>
              ${product.price.toFixed(2)}
            </span>
            <p style={{ color: '#666666', lineHeight: '1.8', marginBottom: '32px' }}>
              {product.description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <label style={{ color: '#333333' }}>Quantity:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    width: '36px',
                    height: '36px',
                    borderRadius: '4px',
                    fontSize: '18px',
                  }}
                >
                  -
                </button>
                <span style={{ color: '#333333', minWidth: '40px', textAlign: 'center' }}>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  style={{
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    width: '36px',
                    height: '36px',
                    borderRadius: '4px',
                    fontSize: '18px',
                  }}
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                padding: '16px 32px',
                borderRadius: '4px',
                fontSize: '18px',
                width: '100%',
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
