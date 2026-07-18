import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { MapPin, CreditCard, DollarSign, Smartphone, ShieldCheck, ShoppingBag } from 'lucide-react';

const Checkout = () => {
  const { user } = useAuth();
  const { items, restaurant, itemTotal, deliveryFee, taxes, discountAmount, totalAmount, clearCart, appliedCoupon } = useCart();
  const navigate = useNavigate();

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [customAddress, setCustomAddress] = useState({
    street: '4th Block, Koramangala 100ft Road',
    city: 'Bengaluru',
    pincode: '560034'
  });
  const [useCustomAddress, setUseCustomAddress] = useState(!user || !user.savedAddresses || user.savedAddresses.length === 0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <ShoppingBag size={64} style={{ opacity: 0.2, color: 'var(--text-secondary)', margin: '0 auto 16px auto' }} />
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>Your cart is empty</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Add some delicious food to checkout</p>
        <Link to="/" className="btn-swiggy">Explore Restaurants</Link>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const deliveryAddress = useCustomAddress
        ? customAddress
        : (user?.savedAddresses[selectedAddressIndex] || customAddress);

      const orderPayload = {
        restaurantId: restaurant._id,
        restaurantName: restaurant.name,
        items,
        itemTotal,
        deliveryFee,
        taxes,
        discount: discountAmount,
        totalAmount,
        deliveryAddress,
        paymentMethod,
        guestInfo: user ? { name: user.name, phone: user.phone } : { name: 'Swiggy Foodie', phone: '+91 98765 43210' }
      };

      const response = await axios.post('http://localhost:5001/api/orders', orderPayload);
      const createdOrder = response.data;

      clearCart();
      navigate(`/orders/${createdOrder._id}`);
    } catch (err) {
      console.error('Order creation error:', err);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '36px 20px 80px 20px', maxWidth: '1100px' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '24px' }}>
        Checkout
      </h1>

      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #f87171', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '24px' }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '28px', alignItems: 'flex-start' }}>
        
        {/* Left Column: Address & Payment */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Delivery Address */}
          <div className="swiggy-card" style={{ padding: '24px', borderRadius: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <MapPin size={22} color="var(--swiggy-orange)" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>Delivery Address</h2>
            </div>

            {user && user.savedAddresses && user.savedAddresses.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
                {user.savedAddresses.map((addr, idx) => (
                  <label
                    key={idx}
                    onClick={() => { setSelectedAddressIndex(idx); setUseCustomAddress(false); }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '16px',
                      borderRadius: '12px',
                      background: !useCustomAddress && selectedAddressIndex === idx ? '#fff7ed' : '#f8f9fb',
                      border: !useCustomAddress && selectedAddressIndex === idx ? '1px solid var(--swiggy-orange)' : '1px solid var(--border-light)',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={!useCustomAddress && selectedAddressIndex === idx}
                      onChange={() => { setSelectedAddressIndex(idx); setUseCustomAddress(false); }}
                      style={{ marginTop: '4px', accentColor: 'var(--swiggy-orange)' }}
                    />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{addr.label || 'Home'}</span>
                        {addr.isDefault && (
                          <span style={{ fontSize: '0.68rem', background: 'var(--star-green)', color: '#fff', padding: '1px 6px', borderRadius: '4px', fontWeight: 700 }}>
                            DEFAULT
                          </span>
                        )}
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                        {addr.street}, {addr.city} - {addr.pincode}
                      </p>
                    </div>
                  </label>
                ))}

                <button
                  type="button"
                  onClick={() => setUseCustomAddress(true)}
                  style={{ background: 'transparent', color: 'var(--swiggy-orange)', fontWeight: 700, fontSize: '0.9rem', textAlign: 'left', padding: '6px 0' }}
                >
                  + Add New Address
                </button>
              </div>
            )}

            {useCustomAddress && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: '#f8f9fb', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>Enter Delivery Address</h4>
                <input
                  type="text"
                  placeholder="Street / Flat / Building Name"
                  value={customAddress.street}
                  onChange={(e) => setCustomAddress({ ...customAddress, street: e.target.value })}
                  className="input-field"
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input
                    type="text"
                    placeholder="City"
                    value={customAddress.city}
                    onChange={(e) => setCustomAddress({ ...customAddress, city: e.target.value })}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={customAddress.pincode}
                    onChange={(e) => setCustomAddress({ ...customAddress, pincode: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Option */}
          <div className="swiggy-card" style={{ padding: '24px', borderRadius: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <CreditCard size={22} color="var(--swiggy-orange)" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>Payment Option</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label
                onClick={() => setPaymentMethod('UPI')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  borderRadius: '12px',
                  background: paymentMethod === 'UPI' ? '#fff7ed' : '#f8f9fb',
                  border: paymentMethod === 'UPI' ? '1px solid var(--swiggy-orange)' : '1px solid var(--border-light)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input type="radio" name="payment" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} style={{ accentColor: 'var(--swiggy-orange)' }} />
                  <Smartphone size={20} color="var(--swiggy-orange)" />
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>UPI (Instant Pay)</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>GooglePay, PhonePe, Paytm</p>
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', background: '#dcfce7', color: 'var(--star-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                  RECOMMENDED
                </span>
              </label>

              <label
                onClick={() => setPaymentMethod('Card')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: paymentMethod === 'Card' ? '#fff7ed' : '#f8f9fb',
                  border: paymentMethod === 'Card' ? '1px solid var(--swiggy-orange)' : '1px solid var(--border-light)',
                  cursor: 'pointer'
                }}
              >
                <input type="radio" name="payment" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} style={{ accentColor: 'var(--swiggy-orange)' }} />
                <CreditCard size={20} color="var(--swiggy-orange)" />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Credit / Debit Card</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Visa, Mastercard, RuPay</p>
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('COD')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: '12px',
                  background: paymentMethod === 'COD' ? '#fff7ed' : '#f8f9fb',
                  border: paymentMethod === 'COD' ? '1px solid var(--swiggy-orange)' : '1px solid var(--border-light)',
                  cursor: 'pointer'
                }}
              >
                <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} style={{ accentColor: 'var(--swiggy-orange)' }} />
                <DollarSign size={20} color="var(--swiggy-orange)" />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Cash on Delivery (COD)</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pay cash or UPI upon delivery</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Place Order */}
        <div className="swiggy-card" style={{ padding: '24px', borderRadius: '20px', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px', marginBottom: '16px' }}>
            Order Summary ({items.length} {items.length === 1 ? 'item' : 'items'})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '240px', overflowY: 'auto' }}>
            {items.map((item) => (
              <div key={item.menuItemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '200px' }}>
                  <span className={item.isVeg ? 'veg-badge' : 'nonveg-badge'} style={{ flexShrink: 0 }} />
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>x{item.quantity}</span>
                </div>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Item Total</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{itemTotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Delivery Fee</span>
              <span style={{ color: deliveryFee === 0 ? 'var(--star-green)' : 'var(--text-primary)', fontWeight: 600 }}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Taxes & Charges (5%)</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>₹{taxes}</span>
            </div>
            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--star-green)', fontWeight: 700 }}>
                <span>Coupon Discount ({appliedCoupon?.code})</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '14px', fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              <span>To Pay</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            className="btn-swiggy"
            style={{ width: '100%', padding: '16px', marginTop: '24px', fontSize: '1.05rem', fontWeight: 800, borderRadius: '12px' }}
          >
            {isSubmitting ? 'PLACING ORDER...' : 'PROCEED TO PAY'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '16px' }}>
            <ShieldCheck size={16} color="var(--star-green)" />
            <span>100% Safe & Secure Swiggy Checkout</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
