import { useState, useEffect } from 'react';
import { products, rupees } from './products';
import Art from './Art';
import Checkout from './Checkout';
import './store.css';

// useState that is also saved in the browser
function useSaved(key, start) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? start);
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}

const addDays = (from, days) => {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
};

export default function StoreApp() {
  const [view, setView] = useState('shop'); // shop, cart, checkout, success, orders
  const [cart, setCart] = useSaved('store_cart', {}); // { productId: quantity }
  const [wishlist, setWishlist] = useSaved('store_wishlist', []);
  const [orders, setOrders] = useSaved('store_orders', []);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState('popular');
  const [selected, setSelected] = useState(null);
  const [coupon, setCoupon] = useState('');

  const types = ['All', 'Wishlist', ...new Set(products.map((p) => p.type))];
  const shown = products
    .filter((p) => type === 'All' || (type === 'Wishlist' ? wishlist.includes(p.id) : p.type === type))
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.rating - a.rating));

  const items = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const count = items.reduce((n, p) => n + p.qty, 0);
  const subtotal = items.reduce((n, p) => n + p.price * p.qty, 0);
  const discount = coupon.toUpperCase() === 'NIK10' ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal > 5000 ? 0 : 99;
  const total = subtotal - discount + delivery;

  const setQty = (id, qty) => setCart((c) => {
    const next = { ...c, [id]: Math.min(qty, 5) };
    if (qty < 1) delete next[id];
    return next;
  });
  const toggleWish = (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const placeOrder = (details) => {
    const order = { ...details, id: 'ORD' + Date.now().toString().slice(-8), date: new Date().toISOString(), items, total };
    setOrders((o) => [order, ...o]);
    setCart({});
    setCoupon('');
    setView('success');
  };

  return (
    <div className="store-app">
      <header className="top">
        <button className="link brand" onClick={() => setView('shop')}>CoreParts</button>
        <div className="row">
          <button className="chip" onClick={() => setView('orders')}>My orders</button>
          <button className="chip" onClick={() => setView('cart')}>Cart ({count})</button>
        </div>
      </header>

      {view === 'shop' && (
        <>
          <div className="row">
            <input placeholder="Search parts..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Top rated</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
          <div className="row">
            {types.map((t) => <button key={t} className={type === t ? 'chip on' : 'chip'} onClick={() => setType(t)}>{t}</button>)}
          </div>
          {shown.length === 0 && <p>Nothing here yet.</p>}
          <div className="products">
            {shown.map((p) => (
              <article key={p.id} className="box card">
                <button className="heart" aria-label="Wishlist" onClick={() => toggleWish(p.id)}>{wishlist.includes(p.id) ? '♥' : '♡'}</button>
                <button className="link" onClick={() => setSelected(p)}><Art product={p} /><h3>{p.name}</h3></button>
                <p className="hint">★ {p.rating} · {p.type}</p>
                <strong>{rupees(p.price)}</strong>
                <button className="buy" onClick={() => setQty(p.id, (cart[p.id] || 0) + 1)}>
                  {cart[p.id] ? `Add more (${cart[p.id]})` : 'Add to cart'}
                </button>
              </article>
            ))}
          </div>
        </>
      )}

      {view === 'cart' && (
        <div className="box">
          <h2>Your cart</h2>
          {items.length === 0 && <p>Your cart is empty.</p>}
          {items.map((p) => (
            <div key={p.id} className="line">
              <span>{p.name}</span>
              <div className="row">
                <button className="chip" onClick={() => setQty(p.id, p.qty - 1)}>−</button>
                {p.qty}
                <button className="chip" onClick={() => setQty(p.id, p.qty + 1)}>+</button>
                <strong>{rupees(p.price * p.qty)}</strong>
                <button className="link" onClick={() => setQty(p.id, 0)}>Remove</button>
              </div>
            </div>
          ))}
          {items.length > 0 && (
            <>
              <input placeholder="Coupon (try NIK10)" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
              <p className="line"><span>Subtotal</span>{rupees(subtotal)}</p>
              <p className="line"><span>Discount</span>−{rupees(discount)}</p>
              <p className="line"><span>Delivery (free above ₹5,000)</span>{rupees(delivery)}</p>
              <p className="line"><strong>Total</strong><strong>{rupees(total)}</strong></p>
              <button className="buy" onClick={() => setView('checkout')}>Checkout</button>
            </>
          )}
        </div>
      )}

      {view === 'checkout' && items.length > 0 && <Checkout total={total} onPaid={placeOrder} onBack={() => setView('cart')} />}

      {view === 'success' && orders[0] && (
        <div className="box center">
          <div className="tick">✓</div>
          <h2>Order placed!</h2>
          <p>Thanks {orders[0].name}. Order {orders[0].id}</p>
          <p>Arriving in {orders[0].city} by <strong>{addDays(orders[0].date, 4)}</strong></p>
          <button className="buy" onClick={() => setView('orders')}>Track order</button>
        </div>
      )}

      {view === 'orders' && (
        <>
          <h2>My orders</h2>
          {orders.length === 0 && <p>No orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} className="box">
              <p className="line"><strong>{o.id}</strong><strong>{rupees(o.total)}</strong></p>
              <p className="hint">{o.items.map((p) => `${p.name} × ${p.qty}`).join(', ')}</p>
              <ol className="track">
                <li className="done">Ordered<br />{addDays(o.date, 0)}</li>
                <li>Shipped<br />{addDays(o.date, 1)}</li>
                <li>Out for delivery<br />{addDays(o.date, 4)}</li>
              </ol>
            </div>
          ))}
        </>
      )}

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="box modal" onClick={(e) => e.stopPropagation()}>
            <Art product={selected} />
            <h2>{selected.name}</h2>
            <p>{selected.about}</p>
            <strong>{rupees(selected.price)}</strong>
            <button className="buy" onClick={() => { setQty(selected.id, (cart[selected.id] || 0) + 1); setSelected(null); }}>Add to cart</button>
            <button className="link" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
