import { useEffect, useState } from 'react';
import './App.css';
import AuthPage from "./AuthPage";


const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 49.99,
    rating: 4,
    reviews: 2341,
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'USB-C Hub',
    price: 29.99,
    rating: 5,
    reviews: 876,
    img: 'https://images.unsplash.com/photo-1548890754-ee2091232b6d?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 89.99,
    rating: 4,
    reviews: 1504,
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: 39.99,
    rating: 4,
    reviews: 3102,
    img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: 129.99,
    rating: 5,
    reviews: 5890,
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
  },
];

const cartIcon = '\u{1F6D2}';
const API_BASE = 'http://localhost:5000/api/auth';
const ORDERS_API_BASE = 'http://localhost:5000/api/orders';

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

function StarRating({ value }) {
  const fullStar = '\u2605';
  const emptyStar = '\u2606';
  const stars = fullStar.repeat(value) + emptyStar.repeat(5 - value);

  return <span aria-label={`${value} out of 5 stars`}>{stars}</span>;
}

function CartItemRow({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} className="cart-item-img" />
      <div className="cart-item-body">
        <div className="cart-item-top">
          <h4>{item.name}</h4>
          <button type="button" className="text-button" onClick={() => onRemove(item.id)}>
            Remove
          </button>
        </div>
        <p className="cart-item-price">{formatMoney(item.price)}</p>
        <div className="cart-item-controls">
          <button type="button" className="qty-button" onClick={() => onDecrease(item.id)}>
            -
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button type="button" className="qty-button" onClick={() => onIncrease(item.id)}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({
  open,
  items,
  totalItems,
  totalPrice,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  return (
    <>
      <div
        className={`cart-backdrop ${open ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <div>
            <h3>Your Cart</h3>
            <p>{totalItems} item{totalItems === 1 ? '' : 's'}</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close cart">
            {'\u00D7'}
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <p className="empty-state">Your cart is empty. Add something to get started.</p>
          ) : (
            <div className="cart-list">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onIncrease={onIncrease}
                  onDecrease={onDecrease}
                  onRemove={onRemove}
                />
              ))}
            </div>
          )}
        </div>

        <div className="cart-drawer-footer">
          <div className="total-row">
            <span>Subtotal</span>
            <strong>{formatMoney(totalPrice)}</strong>
          </div>
          <button
            type="button"
            className="btn checkout-btn"
            onClick={onCheckout}
            disabled={items.length === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </>
  );
}

function HomePage({
  currentUser,
  cartItems,
  cartCount,
  cartOpen,
  onToggleCart,
  onCloseCart,
  onAddToCart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onLogout,
  cartTotal,
}) {
  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-left">
          <div className="logo">amazon</div>
          <div className="nav-links">
            <span>Today's Deals</span>
            <span>Customer Service</span>
            <span>Registry</span>
          </div>
        </div>
        <button type="button" className="cart-button" onClick={onToggleCart}>
          <span className="cart-button-icon" aria-hidden="true">
            {cartIcon}
          </span>
          <span className="cart-button-label">Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        {currentUser && (
          <button type="button" className="text-button auth-status" onClick={onLogout}>
            {currentUser.name} - Logout
          </button>
        )}
      </header>

      <div className="banner">
        <div className="banner-text">
          <h1>Big Spring Deals</h1>
          <p>Save on top electronics, accessories & more</p>
          <button className="btn banner-btn" type="button">
            Shop Now
          </button>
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
                <div className="rating">
                  <StarRating value={p.rating} />{' '}
                  <span className="reviews">({p.reviews.toLocaleString()})</span>
                </div>
                <p className="price">{formatMoney(p.price)}</p>
                <p className="prime">FREE delivery</p>
                <button className="btn" type="button" onClick={() => onAddToCart(p)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        totalItems={cartCount}
        totalPrice={cartTotal}
        onClose={onCloseCart}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
        onCheckout={onCheckout}
      />
    </div>
  );
}

function CheckoutPage({
  currentUser,
  cartItems,
  cartTotal,
  checkoutError,
  onBuy,
  onIncrease,
  onDecrease,
  onRemove,
  onBackToShop,
}) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="page checkout-page">
      <div className="checkout-topbar">
        <div>
          <h2>Checkout</h2>
          <p className="checkout-subtitle">{cartCount} item{cartCount === 1 ? '' : 's'} in your order</p>
        </div>
        <button type="button" className="text-button back-button" onClick={onBackToShop}>
          Back to shop
        </button>
      </div>

      <div className="checkout-layout">
        <div className="checkout-main">
          <section className="info-block">
            <h3>Shipping Address</h3>
            <p>{currentUser?.name || 'John Doe'}</p>
            <p>123 Main Street</p>
            <p>Springfield, IL 62701</p>
          </section>

          <section className="info-block">
            <h3>Payment</h3>
            <p>Visa ending in 1234</p>
            <p>Exp: 12/27</p>
          </section>

          <div className="checkout-choices">
            <ShippingChoice />
            <Extras />
            <PaymentChoice />
          </div>
        </div>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          {cartItems.length === 0 ? (
            <p className="empty-state">Your cart is empty, so there is nothing to checkout yet.</p>
          ) : (
            <div className="checkout-summary-list">
              {cartItems.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onIncrease={onIncrease}
                  onDecrease={onDecrease}
                  onRemove={onRemove}
                />
              ))}
            </div>
          )}
          <div className="total-row total-row-checkout">
            <span>Total</span>
            <strong>{formatMoney(cartTotal)}</strong>
          </div>
        </aside>
      </div>

      {checkoutError && <p className="auth-error checkout-error">{checkoutError}</p>}

      <button className="btn buy-btn" type="button" onClick={onBuy} disabled={cartItems.length === 0}>
        Place Order
      </button>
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

function ShippingChoice() {
  const [value, setValue] = useState('standard');

  return (
    <section className="survey-block">
      <h3>Shipping speed</h3>
      <p className="survey-help">Pick the delivery speed that fits your order.</p>
      <div className="choice-grid">
        <button
          type="button"
          className={`choice-card ${value === 'standard' ? 'active' : ''}`}
          onClick={() => setValue('standard')}
        >
          <span className="choice-name">Standard</span>
          <span className="choice-detail">3 to 5 business days</span>
        </button>
        <button
          type="button"
          className={`choice-card ${value === 'express' ? 'active' : ''}`}
          onClick={() => setValue('express')}
        >
          <span className="choice-name">Express</span>
          <span className="choice-detail">1 to 2 business days</span>
        </button>
      </div>
      <p className="selection-note">Selected: {value}</p>
    </section>
  );
}

function Extras() {
  const [giftWrap, setGiftWrap] = useState(false);

  return (
    <section className="survey-block">
      <h3>Extras</h3>
      <p className="survey-help">Add optional touches to the order.</p>
      <label className="toggle-row">
        <input
          type="checkbox"
          checked={giftWrap}
          onChange={(e) => setGiftWrap(e.target.checked)}
        />
        <span>
          <strong>Gift wrap this order</strong>
          <small>Great for presents and special deliveries.</small>
        </span>
      </label>
      <p className="selection-note">Gift wrap: {giftWrap ? 'Yes' : 'No'}</p>
    </section>
  );
}

function PaymentChoice() {
  const [method, setMethod] = useState('card');

  return (
    <section className="survey-block">
      <h3>Payment method</h3>
      <p className="survey-help">Choose how you want to pay.</p>
      <div className="choice-grid">
        <button
          type="button"
          className={`choice-card ${method === 'card' ? 'active' : ''}`}
          onClick={() => setMethod('card')}
        >
          <span className="choice-name">Card</span>
          <span className="choice-detail">Visa, Mastercard, Amex</span>
        </button>
        <button
          type="button"
          className={`choice-card ${method === 'paypal' ? 'active' : ''}`}
          onClick={() => setMethod('paypal')}
        >
          <span className="choice-name">PayPal</span>
          <span className="choice-detail">Fast checkout with your account</span>
        </button>
        <button
          type="button"
          className={`choice-card ${method === 'applepay' ? 'active' : ''}`}
          onClick={() => setMethod('applepay')}
        >
          <span className="choice-name">Apple Pay</span>
          <span className="choice-detail">Quick pay on supported devices</span>
        </button>
      </div>
      <p className="selection-note">Selected: {method}</p>
    </section>
  );
}

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [page, setPage] = useState('auth');
  const [authMode, setAuthMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  async function handleAuthSubmit(e) {
    e.preventDefault();

    setAuthError('');

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const endpoint = authMode === 'register' ? '/register' : '/login';
    const payload =
      authMode === 'register'
        ? { name: name.trim(), email: normalizedEmail, password: normalizedPassword }
        : { email: normalizedEmail, password: normalizedPassword };

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setAuthError(data.message || 'Something went wrong.');
        return;
      }

      setCurrentUser(data.user);
      setPage('home');
    } catch (error) {
      setAuthError('Could not reach the server. Is the backend running?');
      return;
    }
  }

  function addToCart(product) {
    setCartItems((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function increaseQuantity(id) {
    setCartItems((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(id) {
    setCartItems((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(id) {
    setCartItems((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function openCheckout() {
    if (cartItems.length === 0) {
      return;
    }

    setCartOpen(false);
    setPage('checkout');
  }

  function closeCart() {
    setCartOpen(false);
  }

  function returnToShop() {
    setPage('home');
    setCartOpen(false);
  }

  async function handlePlaceOrder() {
    if (!currentUser || cartItems.length === 0) {
      setCheckoutError('Please log in and make sure your cart has items.');
      return;
    }

    setCheckoutError('');

    try {
      const response = await fetch(ORDERS_API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: currentUser,
          items: cartItems,
          total: cartTotal,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setCheckoutError(data.message || 'Could not save the order.');
        return;
      }

      setCartItems([]);
      setPage('success');
    } catch (error) {
      setCheckoutError('Could not reach the order server. Is the backend running?');
    }
  }

  function handleLogout() {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setPage('auth');
    setName('');
    setEmail('');
    setPassword('');
    setAuthMode('login');
    setCartItems([]);
    setCartOpen(false);
  }

  if (page === 'auth') {
    return (
        <AuthPage
            mode={authMode}
            email={email}
            password={password}
            name={name}
            error={authError}
            onModeChange={setAuthMode}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onNameChange={setName}
            onSubmit={handleAuthSubmit}
        />
    );
  }

  if (page === 'checkout') {
    return (
        <CheckoutPage
            currentUser={currentUser}
            cartItems={cartItems}
            cartTotal={cartTotal}
            checkoutError={checkoutError}
            onBuy={handlePlaceOrder}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}
            onBackToShop={returnToShop}
        />
    );
  }

  if (page === 'success') {
    return <SuccessPage onDone={returnToShop} />;
  }

  return (
      <HomePage
      currentUser={currentUser}
      cartItems={cartItems}
      cartCount={cartCount}
      cartOpen={cartOpen}
      onToggleCart={() => setCartOpen((currentOpen) => !currentOpen)}
      onCloseCart={closeCart}
      onAddToCart={addToCart}
      onIncrease={increaseQuantity}
      onDecrease={decreaseQuantity}
      onRemove={removeFromCart}
      onCheckout={openCheckout}
      onLogout={handleLogout}
      cartTotal={cartTotal}
    />
  );
}

export default App;
