import React, { useState } from 'react';
import { Mail, Lock, User, X, Landmark } from 'lucide-react';
import { firebaseAuthService } from '../services/firebaseService';

const Auth = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim() || (!isLogin && !name.trim())) {
      setError("Please complete all inputs.");
      return;
    }

    if (!email.includes('@')) {
      setError("Invalid email format.");
      return;
    }

    if (password.length < 5) {
      setError("Password should be at least 5 characters.");
      return;
    }

    setLoading(true);

    try {
      let userObj;
      if (isLogin) {
        userObj = await firebaseAuthService.login(email.trim(), password);
      } else {
        userObj = await firebaseAuthService.signup(name.trim(), email.trim(), password);
      }
      
      onLoginSuccess(userObj);
      onClose();

      // Reset fields
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message || "Authentication failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      const userObj = await firebaseAuthService.loginWithGoogle();
      onLoginSuccess(userObj);
      onClose();
    } catch (err) {
      setError(err.message || "Google Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const isCloud = firebaseAuthService.isCloudActive();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(44, 34, 20, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }} onClick={onClose}>
      
      {/* Auth Panel */}
      <div 
        style={{
          width: '420px',
          background: 'var(--glass-bg)',
          border: '2px solid var(--gold-primary)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-glass)',
          padding: '30px',
          color: 'var(--glass-text)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: 'var(--bg-parchment)',
            fontSize: '1.2rem',
            cursor: 'pointer'
          }}
          aria-label="Close credentials popup"
        >
          <X size={20} />
        </button>

        {/* Brand header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <Landmark size={32} style={{ color: 'var(--gold-light)' }} />
          <h3 style={{ fontFamily: 'var(--font-header)', fontSize: '1.5rem', color: 'var(--gold-light)', marginTop: '8px' }}>
            {isLogin ? "Sign In to Voyager" : "Create Voyager Account"}
          </h3>
          <p style={{ fontSize: '0.8rem', opacity: 0.8, marginTop: '4px' }}>
            Save custom trip matrices and map itineraries.
          </p>
          {isCloud ? (
            <span style={{ fontSize: '0.65rem', color: 'var(--accent-green)', fontWeight: 'bold' }}>☁️ Cloud Sync Active</span>
          ) : (
            <span style={{ fontSize: '0.65rem', color: 'var(--gold-light)', opacity: 0.8 }}>💾 Local Secure Auth Sandbox</span>
          )}
        </div>

        {error && (
          <div style={{
            backgroundColor: 'rgba(139, 38, 38, 0.2)',
            border: '1px solid var(--accent-red)',
            borderRadius: '4px',
            color: '#ffc1c1',
            padding: '10px',
            fontSize: '0.8rem',
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {/* Form elements */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {!isLogin && (
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--gold-light)' }}>
                <User size={13} /> Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Marco Polo"
                className="vintage-select"
                style={{ width: '100%', marginTop: '4px' }}
                disabled={loading}
              />
            </div>
          )}

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--gold-light)' }}>
              <Mail size={13} /> Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="explorer@chronos.com"
              className="vintage-select"
              style={{ width: '100%', marginTop: '4px' }}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--gold-light)' }}>
              <Lock size={13} /> Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="vintage-select"
              style={{ width: '100%', marginTop: '4px' }}
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-vintage"
            disabled={loading}
            style={{
              marginTop: '5px',
              backgroundColor: 'var(--gold-primary)',
              color: '#fff',
              borderColor: 'var(--gold-primary)',
              padding: '12px',
              fontSize: '0.95rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {loading ? "Authorizing explorer..." : isLogin ? "Unlock Voyager" : "Register Credentials"}
          </button>
        </form>

        {/* Divider and Google Login */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0', gap: '10px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
          <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn-vintage"
          disabled={loading}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.05)',
            borderColor: 'var(--glass-border)',
            color: 'var(--glass-text)',
            cursor: 'pointer',
            padding: '10px',
            fontSize: '0.85rem'
          }}
        >
          {/* SVG Google icon */}
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div style={{
          textAlign: 'center',
          fontSize: '0.8rem',
          marginTop: '15px',
          opacity: 0.8
        }}>
          {isLogin ? "New explorer?" : "Already registered?"}
          <button
            onClick={() => { setIsLogin(!isLogin); setError(null); }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--gold-light)',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginLeft: '5px'
            }}
            disabled={loading}
          >
            {isLogin ? "Sign Up Here" : "Login Here"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
