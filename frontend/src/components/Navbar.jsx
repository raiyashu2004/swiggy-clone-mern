import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, Search, LogOut, Clock } from 'lucide-react';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const { user, openAuthModal, logout } = useAuth() || {};
  const { totalQuantity, openCart } = useCart() || {};

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: '#ffffff',
      boxShadow: '0 15px 40px -20px rgba(40, 44, 63, 0.15)',
      borderBottom: '1px solid var(--border-light)',
      height: '80px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '24px' }}>
        
        {/* Brand Logo & Location Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              background: 'var(--swiggy-orange)',
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '1.5rem'
            }}>
              S
            </div>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
              Swiggy
            </span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', borderBottom: '2px solid var(--text-primary)', paddingBottom: '1px' }}>
              Koramangala
            </span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              4th Block, Bengaluru, Karnataka
            </span>
          </div>
        </div>

        {/* Search Bar */}
        {setSearchTerm && (
          <div style={{ flex: 1, maxWidth: '380px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Search for restaurants and food"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '44px', background: '#f1f5f9', border: 'none', borderRadius: '12px' }}
            />
          </div>
        )}

        {/* Navigation Action Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          <Link to="/orders" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={19} />
            <span>Orders</span>
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={19} />
              <span>{user.name.split(' ')[0]}</span>
              <button onClick={logout} title="Logout" style={{ background: 'transparent', color: 'var(--text-secondary)', display: 'flex' }}>
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <button onClick={() => openAuthModal('login')} style={{ background: 'transparent', color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={19} />
              <span>Sign In</span>
            </button>
          )}

          <button onClick={openCart} style={{ background: 'transparent', color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <ShoppingBag size={22} color={totalQuantity > 0 ? 'var(--star-green)' : 'var(--text-primary)'} />
              {totalQuantity > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-8px',
                  background: 'var(--star-green)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '1px 5px',
                  borderRadius: '10px'
                }}>
                  {totalQuantity}
                </span>
              )}
            </div>
            <span>Cart</span>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
