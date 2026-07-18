import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Mail, Lock, User as UserIcon, Phone } from 'lucide-react';

const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, authMode, setAuthMode, login, register, authError } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '+91 98765 43210' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (authMode === 'login') await login(formData.email, formData.password);
    else await register(formData.name, formData.email, formData.password, formData.phone);
    setIsSubmitting(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(40, 44, 63, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div className="swiggy-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '32px', position: 'relative', background: '#ffffff', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}>
        <button onClick={closeAuthModal} style={{ position: 'absolute', top: '20px', right: '20px', background: '#f1f5f9', color: 'var(--text-primary)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>

        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>{authMode === 'login' ? 'Login' : 'Sign up'}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span>or</span>
            <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} style={{ background: 'transparent', color: 'var(--swiggy-orange)', fontWeight: 700 }}>
              {authMode === 'login' ? 'create an account' : 'login to your account'}
            </button>
          </div>
          <div style={{ width: '32px', height: '2px', background: 'var(--text-primary)', marginTop: '12px' }} />
        </div>

        {authError && <div style={{ background: '#fef2f2', border: '1px solid #f87171', color: '#b91c1c', padding: '10px 14px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '16px' }}>⚠️ {authError}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {authMode === 'register' && (
            <>
              <div style={{ position: 'relative' }}>
                <UserIcon size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="text" name="name" placeholder="Name" required value={formData.name} onChange={handleChange} className="input-field" style={{ paddingLeft: '42px' }} />
              </div>
              <div style={{ position: 'relative' }}>
                <Phone size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="input-field" style={{ paddingLeft: '42px' }} />
              </div>
            </>
          )}

          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="email" name="email" placeholder="Email address" required value={formData.email} onChange={handleChange} className="input-field" style={{ paddingLeft: '42px' }} />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="password" name="password" placeholder="Password" required value={formData.password} onChange={handleChange} className="input-field" style={{ paddingLeft: '42px' }} />
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-swiggy" style={{ width: '100%', padding: '14px', marginTop: '6px', fontSize: '0.95rem', borderRadius: '4px' }}>
            {isSubmitting ? 'PLEASE WAIT...' : authMode === 'login' ? 'LOGIN' : 'CONTINUE'}
          </button>
        </form>

        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '20px', lineHeight: 1.4 }}>By clicking on Login, I accept the Terms & Conditions & Privacy Policy.</div>
      </div>
    </div>
  );
};

export default AuthModal;
