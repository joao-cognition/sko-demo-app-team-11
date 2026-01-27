import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { CategoryMenu } from '../components/CategoryMenu';

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [isLoading, setIsLoading] = useState(true);

  const categoryName = decodeURIComponent(categoryId || '');
  const categoryProducts = products.filter((p) => p.category === categoryName);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [categoryId]);

  return (
    <div style={{ backgroundColor: '#fafafa', minHeight: '100vh', padding: '24px' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '250px 1fr',
          gap: '24px',
        }}
      >
        <aside>
          <CategoryMenu activeCategory={categoryName} />
        </aside>
        <main>
          <h1
            style={{
              color: '#2d2d2d',
              borderBottom: '2px solid #007bff',
              paddingBottom: '12px',
              marginBottom: '24px',
            }}
          >
            {categoryName}
          </h1>
          {isLoading ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '24px',
              }}
            >
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#e9ecef',
                    height: '320px',
                    borderRadius: '8px',
                  }}
                />
              ))}
            </div>
          ) : categoryProducts.length === 0 ? (
            <div
              style={{
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                padding: '60px',
                textAlign: 'center',
                borderRadius: '8px',
              }}
            >
              <p style={{ color: '#6c757d', fontSize: '18px' }}>
                No products found in this category
              </p>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                padding: '24px',
                borderRadius: '8px',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '24px',
                }}
              >
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
