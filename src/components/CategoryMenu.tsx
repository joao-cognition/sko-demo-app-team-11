import { Link } from 'react-router-dom';
import { categories } from '../data/products';

interface CategoryMenuProps {
  activeCategory?: string;
}

export function CategoryMenu({ activeCategory }: CategoryMenuProps) {
  return (
    <nav
      style={{
        backgroundColor: 'whitesmoke',
        padding: '16px',
        borderRadius: '8px',
      }}
    >
      <h3 style={{ color: '#333333', marginBottom: '12px', fontSize: '16px' }}>Categories</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {categories.map((category) => (
          <li key={category} style={{ marginBottom: '8px' }}>
            <Link
              to={`/category/${encodeURIComponent(category)}`}
              style={{
                color: activeCategory === category ? '#0d6efd' : 'dimgray',
                fontWeight: activeCategory === category ? 'bold' : 'normal',
                display: 'block',
                padding: '8px 12px',
                borderRadius: '4px',
                backgroundColor: activeCategory === category ? '#e7f1ff' : 'transparent',
              }}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
