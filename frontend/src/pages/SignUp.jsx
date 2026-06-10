import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Zatrzymuje przeładowanie strony
    setError('');
    setSuccess('');

    // --- Walidacja po stronie klienta (Wymóg 5) ---
    if (!email.includes('@')) {
      return setError('Podaj poprawny adres email.');
    }
    if (password.length < 6) {
      return setError('Hasło musi mieć co najmniej 6 znaków.');
    }

    // --- Wysłanie danych na Backend ---
    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Coś poszło nie tak');
      }

      setSuccess('Konto utworzone! Możesz się teraz zalogować.');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h1>The Fridge</h1>
      <p>Food manager for your household</p>
      
      <h2>Sign up</h2>

      {/* Wyświetlanie błędów lub sukcesu */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>{success}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label>Email *</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div>
          <label>Password *</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
          <small>Password must be at least 6 characters</small>
        </div>

        <div>
          <label>
            <input type="checkbox" required /> Accept Terms of Service *
          </label>
        </div>
        <div>
          <label>
            <input type="checkbox" /> Receive email notifications
          </label>
        </div>

        <button 
          type="submit" 
          style={{ padding: '10px', backgroundColor: 'black', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' }}
        >
          Sign up
        </button>
      </form>

      <p style={{ marginTop: '20px' }}>
        Masz już konto? <Link to="/login">Zaloguj się</Link>
      </p>
    </div>
  );
}