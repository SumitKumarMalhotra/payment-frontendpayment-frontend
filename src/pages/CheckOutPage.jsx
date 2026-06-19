import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CheckoutPage() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const total = location.state?.total;
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (total == null) {
      navigate('/cart', { replace: true });
    }
  }, [navigate, total]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!cardName.trim() || !cardNumber.trim() || !expiry.trim() || !cvc.trim()) {
      setError('Please complete all payment fields.');
      return;
    }

    if (cardNumber.replace(/\s+/g, '').length < 12) {
      setError('Please enter a valid card number.');
      return;
    }

    if (cvc.length < 3 || cvc.length > 4) {
      setError('Please enter a valid CVC.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess('Payment completed successfully! Redirecting to cart...');
      setTimeout(() => navigate('/cart'), 1500);
    }, 1000);
  };

  return (
    <div style={{
      maxWidth: 520,
      margin: '56px auto',
      padding: 24,
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24
      }}>
        <div>
          <h2 style={{ margin: 0 }}>Checkout</h2>
          <p style={{ margin: '6px 0 0', color: '#555' }}>
            Complete your payment for the current cart.
          </p>
        </div>
        <button
          onClick={logout}
          style={{
            padding: '8px 16px',
            background: '#eee',
            border: '1px solid #ccc',
            borderRadius: 4,
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      <div style={{
        border: '1px solid #ddd',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        background: '#fafafa'
      }}>
        <p style={{ margin: '0 0 10px', color: '#777' }}>
          Paying as <strong>{user}</strong>
        </p>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 'bold' }}>
          Total amount: ${total?.toFixed(2) ?? '0.00'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
            Cardholder name
          </label>
          <input
            value={cardName}
            onChange={(event) => setCardName(event.target.value)}
            placeholder="John Doe"
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #ccc',
              borderRadius: 6,
              fontSize: 14
            }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
            Card number
          </label>
          <input
            value={cardNumber}
            onChange={(event) => setCardNumber(event.target.value)}
            placeholder="1234 5678 9012 3456"
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #ccc',
              borderRadius: 6,
              fontSize: 14
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
              Expiry date
            </label>
            <input
              value={expiry}
              onChange={(event) => setExpiry(event.target.value)}
              placeholder="MM/YY"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ccc',
                borderRadius: 6,
                fontSize: 14
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
              CVC
            </label>
            <input
              value={cvc}
              onChange={(event) => setCvc(event.target.value)}
              placeholder="123"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ccc',
                borderRadius: 6,
                fontSize: 14
              }}
            />
          </div>
        </div>

        {error && (
          <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>
        )}

        {success && (
          <p style={{ color: 'green', marginBottom: 16 }}>{success}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: '#1E4D8C',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 16,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Processing payment…' : 'Pay now'}
        </button>
      </form>

      <p style={{ marginTop: 18, textAlign: 'center', color: '#555' }}>
        Want to change your cart?{' '}
        <Link to="/cart" style={{ color: '#1E4D8C' }}>
          Back to Cart
        </Link>
      </p>
    </div>
  );
}
