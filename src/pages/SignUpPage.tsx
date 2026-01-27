import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const success = signUp(email, password, name);
    if (success) {
      navigate('/');
    } else {
      setError('An account with this email already exists');
    }
  };

  return (
    <div style={{ backgroundColor: 'rgb(248, 249, 250)', minHeight: '100vh', padding: '60px 24px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'rgb(255, 255, 255)',
          border: '1px solid rgb(206, 212, 218)',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          padding: '40px',
          borderRadius: '8px',
          maxWidth: '400px',
          margin: '0 auto',
        }}
      >
        <h1 style={{ color: 'rgb(52, 58, 64)', marginBottom: '32px', textAlign: 'center' }}>Create Account</h1>
        {error && (
          <div
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '12px',
              borderRadius: '4px',
              marginBottom: '20px',
              border: '1px solid #f5c6cb',
            }}
          >
            {error}
          </div>
        )}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'rgb(73, 80, 87)', marginBottom: '8px' }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ced4da',
              borderRadius: '4px',
              color: 'rgb(73, 80, 87)',
              backgroundColor: 'white',
            }}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'rgb(73, 80, 87)', marginBottom: '8px' }}>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{
              width: '100%',
              padding: '12px',
              borderColor: '#ced4da',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderRadius: '4px',
              color: 'rgb(73, 80, 87)',
              backgroundColor: 'white',
            }}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'rgb(73, 80, 87)', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ced4da',
              borderRadius: '4px',
              color: 'rgb(73, 80, 87)',
              backgroundColor: 'white',
            }}
          />
        </div>
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', color: 'rgb(73, 80, 87)', marginBottom: '8px' }}>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ced4da',
              borderRadius: '4px',
              color: 'rgb(73, 80, 87)',
              backgroundColor: 'white',
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            backgroundColor: 'rgb(13, 110, 253)',
            color: 'rgb(255, 255, 255)',
            border: 'none',
            padding: '14px',
            borderRadius: '4px',
            fontSize: '16px',
            width: '100%',
            marginBottom: '20px',
          }}
        >
          Sign Up
        </button>
        <p style={{ textAlign: 'center', color: '#6c757d' }}>
          Already have an account?{' '}
          <Link to="/signin" style={{ color: '#0d6efd' }}>
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
