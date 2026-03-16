import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [mode, setMode] = useState('login'); // login | register
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [firebaseError, setFirebaseError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, login, register, loginWithGoogle, logout } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (firebaseError) setFirebaseError('');
  };

  const validate = () => {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (mode === 'register' && form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const friendlyError = (code) => {
    const map = {
      'auth/user-not-found': 'No account found with this email',
      'auth/wrong-password': 'Incorrect password',
      'auth/email-already-in-use': 'An account with this email already exists',
      'auth/too-many-requests': 'Too many attempts. Please try again later',
      'auth/invalid-credential': 'Invalid email or password',
      'auth/popup-closed-by-user': 'Google sign-in was cancelled',
    };
    return map[code] || 'Something went wrong. Please try again';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) return setErrors(validationErrors);

    setLoading(true);
    setFirebaseError('');
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.email, form.password, form.name);
      }
      navigate('/');
    } catch (err) {
      setFirebaseError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setFirebaseError('');
    try {
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setFirebaseError(friendlyError(err.code));
      }
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  const inputClass = (field) =>
    `w-full px-4 py-3.5 bg-cream border ${
      errors[field] ? 'border-red-400' : 'border-charcoal/10 focus:border-teal'
    } text-charcoal text-sm outline-none transition-colors duration-300 placeholder:text-charcoal/30 rounded-sm`;

  // If user is logged in, show profile
  if (user) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md text-center"
        >
          <div className="w-20 h-20 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-6">
            {user.photoURL ? (
              <img src={user.photoURL} alt="Avatar" className="w-20 h-20 rounded-full object-cover" />
            ) : (
              <span className="text-teal font-serif text-2xl">{(user.displayName || user.email)[0].toUpperCase()}</span>
            )}
          </div>
          <h1 className="font-serif text-charcoal text-3xl mb-2">Welcome back</h1>
          <p className="text-charcoal-light text-sm font-light mb-1">{user.displayName || 'LUMIÈRE Member'}</p>
          <p className="text-charcoal-light text-xs mb-10">{user.email}</p>

          <div className="space-y-3">
            <Link
              to="/"
              className="clickable block w-full py-3.5 bg-charcoal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal transition-colors duration-500 rounded-sm"
            >
              Continue Shopping
            </Link>
            <button
              onClick={handleLogout}
              className="clickable w-full py-3.5 border border-charcoal/20 text-charcoal text-xs tracking-[0.3em] uppercase hover:border-red-400 hover:text-red-500 transition-colors duration-400 rounded-sm"
            >
              Sign Out
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6 pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <Link to="/" className="clickable block text-center mb-10">
          <span className="font-serif text-charcoal text-3xl tracking-wider">LUMIÈRE</span>
        </Link>

        {/* Tabs */}
        <div className="flex border-b border-charcoal/10 mb-8">
          {['login', 'register'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setMode(tab); setErrors({}); setFirebaseError(''); }}
              className={`clickable flex-1 pb-3 text-xs tracking-[0.3em] uppercase transition-colors duration-300 ${
                mode === tab ? 'text-charcoal border-b-2 border-teal' : 'text-charcoal/40 hover:text-charcoal/60'
              }`}
            >
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        {/* Firebase Error */}
        <AnimatePresence>
          {firebaseError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-sm"
            >
              <p className="text-red-500 text-xs">{firebaseError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key={mode}
            initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {mode === 'register' && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass('name')}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
            )}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className={inputClass('email')}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className={inputClass('password')}
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>
            {mode === 'register' && (
              <div>
                <input
                  type="password"
                  name="confirm"
                  placeholder="Confirm Password"
                  value={form.confirm}
                  onChange={handleChange}
                  className={inputClass('confirm')}
                />
                {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="clickable w-full py-4 bg-charcoal text-cream text-xs tracking-[0.3em] uppercase hover:bg-teal transition-colors duration-500 rounded-sm disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="40 20" /></svg>
                  {mode === 'login' ? 'Signing In…' : 'Creating Account…'}
                </span>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </motion.form>
        </AnimatePresence>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-charcoal/10" />
          <span className="text-charcoal/30 text-xs tracking-wider uppercase">or</span>
          <div className="flex-1 h-px bg-charcoal/10" />
        </div>

        {/* Google */}
        <button
          onClick={handleGoogle}
          className="clickable w-full py-3.5 border border-charcoal/15 text-charcoal text-sm flex items-center justify-center gap-3 hover:border-charcoal/30 transition-colors duration-300 rounded-sm"
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          Continue with Google
        </button>

        {/* Footer link */}
        <p className="text-charcoal-light text-xs text-center mt-8 font-light">
          By continuing, you agree to LUMIÈRE's{' '}
          <span className="underline cursor-pointer">Terms</span> &{' '}
          <span className="underline cursor-pointer">Privacy Policy</span>
        </p>
      </motion.div>
    </div>
  );
}
