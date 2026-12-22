import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { IS_DEMO_MODE } from '../api/client.js';
import { attachLightDismissFallback } from '../utils/dialogFallback.js';

export default function AdminLoginModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setError('');
      setShowPassword(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const detachFallback = attachLightDismissFallback(dialog);
    const onCloseEvent = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', onCloseEvent);
    return () => {
      detachFallback();
      dialog.removeEventListener('close', onCloseEvent);
    };
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await login(email, password);
      dialogRef.current?.close();
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal modal--narrow"
      closedby="any"
      aria-labelledby="login-modal-title"
    >
      <div className="modal__header">
        <div>
          <h1 id="login-modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={24} color="#b46532" aria-hidden="true" />
            Broker Sign In
          </h1>
          <p>Access Nikhil Estates listings and client leads.</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close sign in dialog"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="modal__body">
        {error && (
          <div role="alert" className="alert alert--error" style={{ marginBlockEnd: '1rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              enterKeyHint="next"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="login-password">Password</label>
            <div className="password-wrap">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                enterKeyHint="done"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn--primary" disabled={submitting} style={{ marginBlockStart: '0.35rem' }}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>

          {IS_DEMO_MODE && (
            <>
              <div className="divider-label">or preview instantly</div>
              <button
                type="button"
                className="btn btn--accent"
                disabled={submitting}
                onClick={async () => {
                  setSubmitting(true);
                  setError('');
                  try {
                    await login('admin@nikhilestates.in', 'Demo@2026');
                    dialogRef.current?.close();
                    navigate('/admin');
                  } catch (err) {
                    setError(err.message);
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                Enter Demo Dashboard
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <p className="field__hint" style={{ textAlign: 'center' }}>
                Interactive demo mode — add listings, update leads, and test edits directly in your browser.
              </p>
            </>
          )}
        </form>
      </div>
    </dialog>
  );
}
