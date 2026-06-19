import   { useState } from 'react';
import { useAuth } from '../context/AuthContext.js'; // Changed from .tsx to .js
import { Link } from 'react-router-dom';

export default function LoginPage() {

  // useAuth gives us the login function from AuthContext
  const { login } = useAuth();

  // useState stores what the user types in the form
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');

  // Called when user clicks the Login button
  const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stops page from refreshing
    try {
      await login(username, password); // calls Spring Boot
    } catch (err) {
      setError('Wrong username or password. Please try again.');
    }
  };

  return (
    <div style={{
      maxWidth: 400,
      margin: '80px auto',
      padding: 24,
      border: '1px solid #ddd',
      borderRadius: 8,
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ marginBottom: 20 }}>Login</h2>

      {/* Show error message if login failed */}
      {error && (
        <p style={{ color: 'red', marginBottom: 12 }}>{error}</p>
      )}

      <form onSubmit={handleSubmit}>

        {/* Username field */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>
            Username
          </label>
          <input
  type="text"
  value={username}
  onChange={e => {
    const value = e.target.value;
    if (/^[a-zA-Z]*$/.test(value)) {
      setUsername(value);
    }
  }}
  placeholder="Enter your username"
  required
  style={{
    width: '100%',
    padding: '8px 10px',
    border: '1px solid #ccc',
    borderRadius: 4,
    fontSize: 14
  }}
/>
        </div>

        {/* Password field */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', marginBottom: 4 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={{
              width: '100%',
              padding: '8px 10px',
              border: '1px solid #ccc',
              borderRadius: 4,
              fontSize: 14
            }}
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            background: '#1E4D8C',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            fontSize: 16,
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </form>

      {/* Link to register page */}
      <p style={{ marginTop: 16, textAlign: 'center' }}>
        No account?{' '}
        <Link to="/register" style={{ color: '#1E4D8C' }}>
          Register here
        </Link>
      </p>
    </div>
  );
}
