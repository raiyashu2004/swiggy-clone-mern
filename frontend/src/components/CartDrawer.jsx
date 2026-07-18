import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { X, ShoppingBag, Plus, Minus, Tag, ArrowRight, AlertTriangle } from 'lucide-react';

const CartDrawer = () => {
  const {
    items,
    restaurant,
    updateQuantity,
    itemTotal,
    deliveryFee,
    taxes,
    discountAmount,
    totalAmount,
    isCartOpen,
    closeCart,
    conflictModal,
    confirmReplaceCart,
    cancelReplaceCart,
    appliedCoupon,
    applyPromoCode
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);
  const navigate = useNavigate();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMessage(res);
  };

  const handleProceed = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      {/* Conflict Modal when switching restaurants */}
      {conflictModal.open && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div className="swiggy-panel animate-fade-in" style={{
            width: '100%',
            maxWidth: '420px',
            padding: '28px',
            textAlign: 'center',
            background: '#ffffff',
            borderRadius: '20px'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#fff7ed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
              color: 'var(--swiggy-orange)'
            }}>
              <AlertTriangle size={28} />
            </div>

            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Replace cart items?
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '24px' }}>
              Your cart has items from <strong>{restaurant?.name}</strong>. Do you want to discard them and add items from <strong>{conflictModal.pendingRestaurant?.name}</strong>?
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={cancelReplaceCart}
                style={{ flex: 1, padding: '12px', borderRadius: '10px', background: '#f1f5f9', color: 'var(--text-primary)', fontWeight: 700 }}
              >
                No, Keep
              </button>
              <button
                onClick={confirmReplaceCart}
                className="btn-swiggy"
                style={{ flex: 1, padding: '12px', justifyContent: 'center' }}
              >
                Yes, Replace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Slide-over */}
      {isCartOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(40, 44, 63, 0.6)',
          display: 'flex',
          justifyContent: 'flex-end',
          zIndex: 1500
        }}>
          <div style={{
            width: '100%',
            maxWidth: '430px',
            height: '100vh',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '-10px 0 30px rgba(0,0,0,0.15)'
          }}>
            {/* Header */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#f8f9fb'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShoppingBag size={22} color="var(--swiggy-orange)" />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>Your Cart</h3>
                  {restaurant && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      From: {restaurant.name}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={closeCart}
                style={{ background: '#f1f5f9', color: 'var(--text-primary)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <ShoppingBag size={64} style={{ opacity: 0.2, color: 'var(--text-secondary)', margin: '0 auto 16px auto' }} />
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                    Your cart is empty
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                    Add delicious gourmet dishes from your favorite restaurants.
                  </p>
                  <button onClick={closeCart} className="btn-swiggy">
                    Browse Restaurants
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                    {items.map((item) => (
                      <div key={item.menuItemId} style={{
                        padding: '12px 0',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
                          <span className={item.isVeg ? 'veg-badge' : 'nonveg-badge'} style={{ marginTop: '3px' }} />
                          <div>
                            <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.name}</h5>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>₹{item.price}</p>
                          </div>
                        </div>

                        <div className="swiggy-qty-btn" style={{ padding: '4px 10px', gap: '10px' }}>
                          <button onClick={() => updateQuantity(item.menuItemId, -1)} style={{ background: 'transparent', color: 'var(--star-green)', display: 'flex' }}>
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.menuItemId, 1)} style={{ background: 'transparent', color: 'var(--star-green)', display: 'flex' }}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Box */}
                  <div style={{ background: '#f8f9fb', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--swiggy-orange)' }}>
                      <Tag size={16} />
                      <span>Apply Swiggy Coupon</span>
                    </div>

                    <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="text"
                        placeholder="Try 'SWIGGYIT' or 'WELCOME50'"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="input-field"
                        style={{ padding: '8px 12px', fontSize: '0.85rem', textTransform: 'uppercase' }}
                      />
                      <button type="submit" className="btn-swiggy" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                        APPLY
                      </button>
                    </form>

                    {promoMessage && (
                      <p style={{ fontSize: '0.8rem', marginTop: '8px', color: promoMessage.success ? 'var(--star-green)' : 'var(--nonveg-red)', fontWeight: 600 }}>
                        {promoMessage.message}
                      </p>
                    )}
                  </div>

                  {/* Bill Details */}
                  <div style={{ background: '#ffffff', padding: '16px 0', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>Bill Details</h5>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                      <span>Item Total</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{itemTotal}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                      <span>Delivery Fee</span>
                      <span style={{ color: deliveryFee === 0 ? 'var(--star-green)' : 'var(--text-primary)', fontWeight: 600 }}>
                        {deliveryFee === 0 ? 'FREE (Orders > ₹399)' : `₹${deliveryFee}`}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                      <span>Taxes & Charges (5%)</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{taxes}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--star-green)', fontWeight: 700 }}>
                        <span>Coupon Discount ({appliedCoupon?.code})</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '12px', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      <span>To Pay</span>
                      <span>₹{totalAmount}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Button */}
            {items.length > 0 && (
              <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-light)', background: '#ffffff' }}>
                <button onClick={handleProceed} className="btn-swiggy" style={{ width: '100%', padding: '14px 20px', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>₹{totalAmount}</span>
                    <span style={{ fontSize: '0.72rem', opacity: 0.9 }}>TOTAL PAYABLE</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight size={18} />
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CartDrawer;
