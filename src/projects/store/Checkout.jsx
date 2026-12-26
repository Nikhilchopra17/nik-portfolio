import { useState } from 'react';
import { rupees } from './products';

// Only these fake values are accepted. No real payment ever happens.
const TEST_CARDS = ['4111111111111111', '5555555555554444'];
const TEST_UPI = ['success@demo', 'nik@demo'];

export default function Checkout({ total, onPaid, onBack }) {
  const [method, setMethod] = useState('card');
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  const pay = (e) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    setError('');

    if (method === 'card') {
      if (!TEST_CARDS.includes(form.card.replace(/\s/g, ''))) return setError('Card declined. Use a test card shown above.');
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry) || !/^\d{3}$/.test(form.cvv)) return setError('Use expiry MM/YY and a 3 digit CVV.');
    }
    if (method === 'upi' && !TEST_UPI.includes(form.upi.trim())) return setError('UPI failed. Try success@demo.');

    setPaying(true);
    setTimeout(() => onPaid({ method, name: form.name, city: form.city }), 2500);
  };

  return (
    <form className="box checkout" onSubmit={pay}>
      <button type="button" className="link" onClick={onBack} disabled={paying}>← Back to cart</button>
      <h2>Delivery address</h2>
      <input name="name" placeholder="Full name" required />
      <input name="phone" placeholder="10 digit phone" pattern="\d{10}" required />
      <input name="address" placeholder="House, street, area" required />
      <input name="city" placeholder="City" required />
      <input name="pin" placeholder="PIN code" pattern="\d{6}" required />

      <h2>Payment (demo only)</h2>
      <div className="row">
        {['card', 'upi', 'cod'].map((m) => (
          <button type="button" key={m} className={method === m ? 'chip on' : 'chip'} onClick={() => { setMethod(m); setError(''); }}>
            {{ card: 'Card', upi: 'UPI', cod: 'Cash on delivery' }[m]}
          </button>
        ))}
      </div>

      {method === 'card' && (
        <>
          <p className="hint">Test card: 4111 1111 1111 1111, any MM/YY and CVV. Do not enter a real card.</p>
          <input name="card" placeholder="Card number" required />
          <div className="row">
            <input name="expiry" placeholder="MM/YY" required />
            <input name="cvv" type="password" placeholder="CVV" required />
          </div>
        </>
      )}
      {method === 'upi' && (
        <>
          <p className="hint">Use success@demo to pay, or fail@demo to see a failure.</p>
          <input name="upi" placeholder="UPI ID" required />
        </>
      )}

      {error && <p className="error">{error}</p>}
      <button className="buy" disabled={paying}>{method === 'cod' ? 'Place order' : `Pay ${rupees(total)}`}</button>
      {paying && <div className="overlay"><div className="spinner" /><p>Processing payment...</p></div>}
    </form>
  );
}
