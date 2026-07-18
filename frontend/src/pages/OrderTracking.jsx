import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, ChefHat, Bike, Home, Phone, MapPin, RefreshCw, Play, Pause, ArrowRight } from 'lucide-react';

const sequence = ['Placed', 'Preparing', 'OutForDelivery', 'Delivered'];

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [autoSimulate, setAutoSimulate] = useState(true);

  const fetchOrder = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/orders/${id}`);
      setOrder(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching order details:', error);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOrder();
    const pollInterval = setInterval(fetchOrder, 3000);
    return () => clearInterval(pollInterval);
  }, [fetchOrder]);

  useEffect(() => {
    let simInterval;
    if (autoSimulate && order && order.status !== 'Delivered') {
      simInterval = setInterval(async () => {
        try {
          const res = await axios.post(`http://localhost:5001/api/orders/${id}/advance-status`);
          setOrder(res.data);
          if (res.data.status === 'Delivered') {
            setAutoSimulate(false);
          }
        } catch (err) {
          console.error('Simulation advance error:', err);
        }
      }, 7000);
    }
    return () => clearInterval(simInterval);
  }, [autoSimulate, order, id]);

  const advanceManual = async () => {
    try {
      const res = await axios.post(`http://localhost:5001/api/orders/${id}/advance-status`);
      setOrder(res.data);
      if (res.data.status === 'Delivered') {
        setAutoSimulate(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !order) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <RefreshCw size={36} style={{ color: 'var(--swiggy-orange)', margin: '0 auto 16px auto' }} />
        <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>Loading live tracking...</h3>
      </div>
    );
  }

  const currentStepIndex = sequence.indexOf(order.status);

  return (
    <div className="container" style={{ padding: '36px 20px 80px 20px', maxWidth: '900px' }}>
      
      {/* Top Status Card */}
      <div className="swiggy-card" style={{ padding: '32px', borderRadius: '24px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--swiggy-orange)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '6px' }}>
              <span>LIVE TRACKING</span>
              <span style={{ width: '8px', height: '8px', background: 'var(--star-green)', borderRadius: '50%', display: 'inline-block' }} />
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {order.status === 'Placed' && 'Order Placed & Confirmed'}
              {order.status === 'Preparing' && 'Kitchen is preparing your food'}
              {order.status === 'OutForDelivery' && 'Delivery partner is on the way'}
              {order.status === 'Delivered' && 'Order Delivered Successfully! 🎉'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
              Order #{order._id.slice(-8).toUpperCase()} • From <strong style={{ color: 'var(--text-primary)' }}>{order.restaurantName}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {order.status !== 'Delivered' && (
              <>
                <button
                  onClick={() => setAutoSimulate(!autoSimulate)}
                  style={{
                    background: '#f8f9fb',
                    border: '1px solid var(--border-light)',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    color: autoSimulate ? 'var(--star-green)' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {autoSimulate ? <Pause size={15} /> : <Play size={15} />}
                  <span>{autoSimulate ? 'Auto-Advancing (7s)' : 'Auto-Simulate Off'}</span>
                </button>

                <button
                  onClick={advanceManual}
                  className="btn-swiggy"
                  style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                >
                  <span>Next Step</span>
                  <ArrowRight size={15} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Visual Timeline Bar */}
        <div style={{ position: 'relative', margin: '36px 0 20px 0' }}>
          <div style={{
            position: 'absolute',
            top: '24px',
            left: '40px',
            right: '40px',
            height: '6px',
            background: '#e2e8f0',
            borderRadius: '3px',
            zIndex: 1
          }}>
            <div style={{
              height: '100%',
              background: 'var(--swiggy-orange)',
              borderRadius: '3px',
              width: `${(currentStepIndex / (sequence.length - 1)) * 100}%`,
              transition: 'width 0.4s ease'
            }} />
          </div>

          {/* Step Icons */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: currentStepIndex >= 0 ? 'var(--swiggy-orange)' : '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: currentStepIndex >= 0 ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.3s'
              }}>
                <CheckCircle size={22} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '10px', color: currentStepIndex >= 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Placed</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: currentStepIndex >= 1 ? 'var(--swiggy-orange)' : '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: currentStepIndex >= 1 ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.3s'
              }}>
                <ChefHat size={22} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '10px', color: currentStepIndex >= 1 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Preparing</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: currentStepIndex >= 2 ? 'var(--swiggy-orange)' : '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: currentStepIndex >= 2 ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.3s'
              }}>
                <Bike size={22} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '10px', color: currentStepIndex >= 2 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Out for Delivery</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: currentStepIndex === 3 ? 'var(--star-green)' : '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: currentStepIndex === 3 ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.3s'
              }}>
                <Home size={22} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: '10px', color: currentStepIndex === 3 ? 'var(--star-green)' : 'var(--text-secondary)' }}>Delivered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Valet & Delivery Address Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        <div className="swiggy-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem' }}>
            🛵
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--swiggy-orange)', fontWeight: 800 }}>SWIGGY DELIVERY PARTNER</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>Ramesh Kumar</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>4.9 ★ • KA 03 HQ 7890</p>
          </div>
          <a href="tel:+919845012345" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--star-green)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Phone size={17} />
          </a>
        </div>

        <div className="swiggy-card" style={{ padding: '20px', borderRadius: '16px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
          <MapPin size={22} color="var(--swiggy-orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 800 }}>DELIVERY ADDRESS</span>
            <h4 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {order.deliveryAddress?.street || '4th Block, Koramangala'}
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {order.deliveryAddress?.city || 'Bengaluru'} - {order.deliveryAddress?.pincode || '560034'}
            </p>
          </div>
        </div>
      </div>

      {/* Item Details */}
      <div className="swiggy-card" style={{ padding: '24px', borderRadius: '20px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '14px', marginBottom: '16px' }}>
          Order Details ({order.items?.length || 0} items)
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
          {order.items?.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className={item.isVeg ? 'veg-badge' : 'nonveg-badge'} />
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{item.name}</span>
                <span style={{ color: 'var(--text-secondary)' }}>x{item.quantity}</span>
              </div>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '1.12rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          <span>Total Paid ({order.paymentMethod})</span>
          <span>₹{order.totalAmount}</span>
        </div>
      </div>

    </div>
  );
};

export default OrderTracking;
