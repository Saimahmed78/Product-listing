import { useEffect, useState } from 'react';

const imageFallbackMap = {
  smartphones: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800',
  laptops: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800',
  fragrances: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800',
  skincare: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800',
  groceries: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800',
  'home-decoration': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800',
  default: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800'
};

const s = {
  layout: { display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  headerContainer: {
    background: 'var(--header-bg)',
    boxShadow: 'var(--header-shadow)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
    padding: '1rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'var(--transition)'
  },
  logo: { fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)', textDecoration: 'none' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '1rem' },
  searchBar: {
    padding: '0.6rem 1rem',
    borderRadius: '20px',
    border: '1px solid var(--border-color)',
    background: 'var(--input-bg)',
    color: 'var(--input-text)',
    width: '250px',
    outline: 'none',
    transition: 'var(--transition)'
  },
  themeBtn: {
    background: 'transparent',
    border: 'none',
    fontSize: '1.25rem',
    cursor: 'pointer',
    color: 'var(--text-main)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.5rem',
    borderRadius: '50%',
    transition: 'var(--transition)'
  },
  mainContent: { flex: 1 },
  footerContainer: {
    padding: '2rem',
    textAlign: 'center',
    borderTop: '1px solid var(--border-color)',
    background: 'var(--header-bg)',
    color: 'var(--text-muted)'
  },
  page: { padding: '3rem 2rem', maxWidth: '1400px', margin: '0 auto' },
  header: { marginBottom: '2.5rem', textAlign: 'center' },
  title: { fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' },
  subtitle: { fontSize: '1.1rem', color: 'var(--text-muted)' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
    listStyle: 'none'
  },
  card: {
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition)',
    border: '1px solid var(--border-color)',
    cursor: 'pointer'
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: 'var(--shadow-hover)'
  },
  thumbWrap: { position: 'relative', width: '100%', paddingTop: '75%', overflow: 'hidden', background: 'var(--bg-color)' },
  thumb: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    objectFit: 'cover', transition: 'transform 0.5s ease'
  },
  body: { padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' },
  cardTitle: { fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.3 },
  price: { fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' },
  desc: { fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 },
  meta: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '12px' },
  tag: {
    fontSize: '0.75rem', fontWeight: 500, padding: '4px 10px',
    borderRadius: '20px', background: 'var(--border-color)', color: 'var(--text-main)',
    textTransform: 'capitalize'
  },
  footer: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-color)'
  },
  stock: { fontSize: '0.875rem', color: '#10b981', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' },
  btn: {
    background: 'var(--accent)', color: '#fff', border: 'none',
    padding: '8px 16px', borderRadius: '8px', fontSize: '0.875rem',
    fontWeight: 600, cursor: 'pointer', transition: 'var(--transition)'
  },
  errorBox: {
    textAlign: 'center', padding: '3rem', background: 'var(--card-bg)',
    borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-md)', maxWidth: '400px', margin: '4rem auto'
  },
  errorIcon: { fontSize: '3rem', marginBottom: '1rem' },
  errorText: { fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-main)' },
  errorSub: { color: 'var(--text-muted)', marginBottom: '1.5rem' },
  retryBtn: {
    background: 'var(--text-main)', color: 'var(--card-bg)', border: 'none',
    padding: '10px 20px', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer'
  }
};

const Header = ({ searchQuery, setSearchQuery, theme, toggleTheme }) => (
  <header style={s.headerContainer}>
    <a href="/" style={s.logo}>ShopSpace</a>
    <div style={s.headerRight}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={s.searchBar}
      />
      <button onClick={toggleTheme} style={s.themeBtn} title="Toggle Theme">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </div>
  </header>
);

const Footer = () => (
  <footer style={s.footerContainer}>
    <p>&copy; {new Date().getFullYear()} ShopSpace. All rights reserved.</p>
    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Designed with human principles.</p>
  </footer>
);

const LoadingAnimation = () => (
  <div className="loading-container">
    <div className="warehouse-svg">
      <svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M 50 150 L 50 280 L 180 280 L 180 150 Z" fill="#cbd5e1" />
        <path d="M 30 150 L 115 80 L 200 150 Z" fill="#94a3b8" />
        <rect x="80" y="200" width="70" height="80" fill="#475569" />
        <rect x="150" y="240" width="60" height="10" fill="#64748b" />

        <g className="box1">
          <rect x="160" y="210" width="20" height="20" fill="#d97706" rx="2" />
          <line x1="160" y1="220" x2="180" y2="220" stroke="#b45309" strokeWidth="2" />
        </g>
        <g className="box2">
          <rect x="160" y="210" width="20" height="20" fill="#d97706" rx="2" />
          <line x1="160" y1="220" x2="180" y2="220" stroke="#b45309" strokeWidth="2" />
        </g>
        <g className="box3">
          <rect x="160" y="210" width="20" height="20" fill="#d97706" rx="2" />
          <line x1="160" y1="220" x2="180" y2="220" stroke="#b45309" strokeWidth="2" />
        </g>

        <g className="truck">
          <rect x="210" y="180" width="100" height="80" fill="#3b82f6" rx="4" />
          <rect x="315" y="210" width="40" height="50" fill="#e2e8f0" rx="4" />
          <rect x="325" y="215" width="20" height="20" fill="#94a3b8" rx="2" />
          <circle cx="240" cy="260" r="15" fill="#1e293b" />
          <circle cx="280" cy="260" r="15" fill="#1e293b" />
          <circle cx="340" cy="260" r="15" fill="#1e293b" />
          <circle cx="240" cy="260" r="5" fill="#cbd5e1" />
          <circle cx="280" cy="260" r="5" fill="#cbd5e1" />
          <circle cx="340" cy="260" r="5" fill="#cbd5e1" />
        </g>
      </svg>
    </div>
    <div className="loading-text">Loading fresh inventory...</div>
  </div>
);

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  const mainKeyword = encodeURIComponent(product.title.split(' ')[0].toLowerCase());
  const imageUrl = `https://loremflickr.com/400/400/${mainKeyword},${encodeURIComponent(product.category)}?lock=${product.id}`;

  return (
    <li
      style={{ ...s.card, ...(isHovered ? s.cardHover : {}) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={s.thumbWrap}>
        <img
          src={imageUrl}
          alt={product.title}
          style={{ ...s.thumb, transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
      </div>
      <div style={s.body}>
        <div style={s.headerRow}>
          <h2 style={s.cardTitle} className="line-clamp-2" title={product.title}>
            {product.title}
          </h2>
          <span style={s.price}>${product.price?.toFixed(2) || '0.00'}</span>
        </div>

        <p style={s.desc} className="line-clamp-2">
          {product.description}
        </p>

        <div style={s.meta}>
          {product.category && <span style={s.tag}>{product.category}</span>}
          {product.brand && <span style={s.tag}>{product.brand}</span>}
        </div>

        <div style={s.footer}>
          <div style={s.stock}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            In Stock ({product.stock || 0})
          </div>
          <button
            style={{ ...s.btn, background: isHovered ? 'var(--accent-hover)' : 'var(--accent)' }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </li>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts', { signal: controller.signal });
        const data = await response.json();
        if (data.data && data.data.data) {
          setProducts(data.data.data);
        } else {
          setProducts([]);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProducts, 1500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div style={s.layout}>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} theme={theme} toggleTheme={toggleTheme} />

      <main style={s.mainContent}>
        {loading ? (
          <LoadingAnimation />
        ) : error ? (
          <div style={s.page}>
            <div style={s.errorBox}>
              <p style={s.errorIcon}>📦❌</p>
              <p style={s.errorText}>Failed to load products</p>
              <p style={s.errorSub}>{error}</p>
              <button style={s.retryBtn} onClick={() => window.location.reload()}>
                Try again
              </button>
            </div>
          </div>
        ) : (
          <div style={s.page}>
            <header style={s.header}>
              <h1 style={s.title}>New Arrivals</h1>
              <p style={s.subtitle}>Discover our latest collection of premium items</p>
            </header>

            {filteredProducts.length > 0 ? (
              <ul style={s.grid}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            ) : (
              <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '1.25rem' }}>No products match your search.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;