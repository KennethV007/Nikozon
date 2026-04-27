import { useState, useEffect } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: '$49.99',
    rating: '★★★★☆',
    reviews: 2341,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'USB-C Hub',
    price: '$29.99',
    rating: '★★★★★',
    reviews: 876,
    img: 'https://images.unsplash.com/photo-1548890754-ee2091232b6d?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: '$89.99',
    rating: '★★★★☆',
    reviews: 1504,
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: '$39.99',
    rating: '★★★★☆',
    reviews: 3102,
    img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: '$129.99',
    rating: '★★★★★',
    reviews: 5890,
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
  },
];

function HomePage({ onCheckout }) {
  return (
    <div>
      <header className="navbar">
        <div className="logo">amazon</div>
        <div className="nav-links">
          <span>Today's Deals</span>
          <span>Customer Service</span>
          <span>Registry</span>
        </div>
      </header>
      <div className="banner">
        <div className="banner-text">
          <h1>Big Spring Deals</h1>
          <p>Save on top electronics, accessories & more</p>
          <button className="btn banner-btn">Shop Now</button>
        </div>
      </div>
      <main className="product-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="card">
              <img src={p.img} alt={p.name} className="card-img" />
              <div className="card-body">
                <h3>{p.name}</h3>
                <div className="rating">{p.rating} <span className="reviews">({p.reviews.toLocaleString()})</span></div>
                <p className="price">{p.price}</p>
                <p className="prime">✓ FREE delivery</p>
                <button className="btn" onClick={onCheckout}>Checkout</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function CheckoutPage({ onBuy }) {
  return (
    <div className="page">
      <h2>Checkout</h2>
      <section className="info-block">
        <h3>Shipping Address</h3>
        <p>John Doe</p>
        <p>123 Main Street</p>
        <p>Springfield, IL 62701</p>
      </section>
      <section className="info-block">
        <h3>Payment</h3>
        <p>Visa ending in 1234</p>
        <p>Exp: 12/27</p>
      </section>
      <button className="btn buy-btn" onClick={onBuy}>Buy</button>
    </div>
  );
}

function SuccessPage({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="page success">
      <h2>Order placed successfully!</h2>
      <p>Redirecting you home...</p>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home');

  if (page === 'checkout') return <CheckoutPage onBuy={() => setPage('success')} />;
  if (page === 'success') return <SuccessPage onDone={() => setPage('home')} />;
  return <HomePage onCheckout={() => setPage('checkout')} />;
}

export default App;
