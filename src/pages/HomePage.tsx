import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <main style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <section
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '80px 24px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Welcome to SKO Shop</h1>
        <p style={{ fontSize: '20px', marginBottom: '32px', opacity: 0.9 }}>
          Discover amazing products at unbeatable prices
        </p>
        <Link
          to="/category/Electronics"
          style={{
            backgroundColor: 'white',
            color: '#667eea',
            padding: '16px 32px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '18px',
            display: 'inline-block',
          }}
        >
          Shop Now
        </Link>
      </section>

      <section
        style={{
          backgroundColor: 'white',
          padding: '60px 24px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <h2 style={{ color: '#1a1a1a', fontSize: '32px', marginBottom: '32px', textAlign: 'center' }}>
          Featured Products
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section
        style={{
          backgroundColor: '#f5f5f5',
          padding: '60px 24px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <h2 style={{ color: '#1a1a1a', fontSize: '32px', marginBottom: '32px', textAlign: 'center' }}>
          Shop by Category
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${encodeURIComponent(category)}`}
              style={{
                backgroundColor: 'white',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '40px 24px',
                textAlign: 'center',
                color: '#333333',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
              }}
            >
              <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>{category}</h3>
              <p style={{ color: '#6c757d' }}>
                {products.filter((p) => p.category === category).length} products
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
