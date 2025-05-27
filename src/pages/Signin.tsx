import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from '../data/User';
import './Signin.css';

export default function Signin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = Users.find(u => 
      u.username === username && u.password === password
    );

    if (user) {
      const loginDate = new Date();
      const formattedDate = loginDate.toLocaleString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      
      const userData = { username, loginTime: formattedDate };
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Dispatch storage event to trigger navbar update
      window.dispatchEvent(new Event('storage'));
      
      navigate('/');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <main className="signin-container">
      <h1>Sign in Form</h1>
      <form onSubmit={handleSubmit} className="signin-form">
        <div className="form-group">
          <label htmlFor="username">Username : </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password : </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <button type="submit" className="signin-button">
          Sign In
        </button>
      </form>
    </main>
  );
}