import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import * as api from '../services/api.js';

export default function AuthPage({ isSignup }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const { signIn } = useAuth(), navigate = useNavigate(), { state } = useLocation();
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (isSignup && data.password !== data.confirmPassword) return setError('Passwords do not match');
    setBusy(true); setError('');
    try {
      if (isSignup) { await api.signup(data); navigate('/login', { state: 'Account created. Log in to continue.' }); }
      else signIn((await api.login(data)).token);
    } catch (err) { setError(err.message); setBusy(false); }
  }
  const field = (label, name, type, min) => <label>{label}<input name={name} type={type} minLength={min} required /></label>;
  return (
    <main className="auth">
      <form className="panel" onSubmit={submit}>
        <h1>{isSignup ? 'Create your account' : 'Log in'}</h1>
        {state && <p className="ok">{state}</p>}
        {isSignup && field('Full name', 'name', 'text')}
        {field('Email', 'email', 'email')}
        {field('Password', 'password', 'password', isSignup ? 6 : undefined)}
        {isSignup && field('Confirm password', 'confirmPassword', 'password')}
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}</button>
        <p>{isSignup ? <Link to="/login">I already have an account</Link> : <Link to="/signup">Create an account</Link>}</p>
      </form>
    </main>
  );
}
