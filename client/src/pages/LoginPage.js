import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthProviders from '../components/AuthProviders';
import LogoMark from '../components/LogoMark';
import PasswordRequirements from '../components/PasswordRequirements';
import { isValidEmail, isValidPassword } from '../authValidation';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!isValidEmail(form.email)) return setError('Enter a valid email address.');
    if (!form.password) return setError('Password is required.');
    if (!isValidPassword(form.password)) return setError('Password must be at least 8 characters and include a number and a symbol.');
    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleProviderClick = (provider) => {
    setError(`${provider} sign-in is not connected yet. Use email and password for now.`);
  };

  return (
    <div className="auth-page"><form className="auth-card" onSubmit={submit}>
      <LogoMark className="auth-logo" /><span className="eyebrow">Welcome back</span><h1>Welcome back</h1><p>Log in to continue building with your team.</p>
      <label htmlFor="login-email">Email</label><input id="login-email" type="email" value={form.email} onChange={(event) => { setForm({ ...form, email: event.target.value }); setError(''); }} autoComplete="email" aria-invalid={Boolean(form.email && !isValidEmail(form.email))} />
      {form.email && !isValidEmail(form.email) && <div className="form-error" role="status">Enter a valid email address.</div>}
      <label htmlFor="login-password">Password</label><div className="password-field"><input id="login-password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => { setForm({ ...form, password: event.target.value }); setError(''); }} autoComplete="current-password" aria-invalid={Boolean(form.password && !isValidPassword(form.password))} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button></div>
      <PasswordRequirements password={form.password} />
      {error && <div className="form-error" role="alert" aria-live="polite">{error}</div>}
      <button className="button button-primary auth-submit" disabled={submitting} type="submit">{submitting ? 'Logging in…' : 'Log in'}</button>
      <AuthProviders onProviderClick={handleProviderClick} />
      <span className="auth-switch">New to CodeSync? <Link to="/signup">Create an account</Link></span>
    </form></div>
  );
}

export default LoginPage;
