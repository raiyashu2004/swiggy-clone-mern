import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, ShoppingBag } from 'lucide-react';

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/orders/my-orders');
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders, user]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.4rem', color: 'var(--text-secondary)' }}>Loading order history...</h3>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '36px 20px 80px 20px', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '24px' }}>
        Past Orders
      </h1>

      {orders.length === 0 ? (
        <div className="swiggy-panel" style={{ textAlign: 'center', padding: '60px 24px', borderRadius: '20px' }}>
          <ShoppingBag size={56} style={{ opacity: 0.2, color: 'var(--text-secondary)', margin: '0 auto 16px auto' }} />
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>No orders placed yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            When you place orders, their live status and history will show up here.
          </p>
          <Link to="/" className="btn-swiggy">Browse Restaurants</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map((order) => (
            <div key={order._id} className="swiggy-card" style={{
              padding: '24px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {order.restaurantName}
                  </h3>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '20px',
                    background: order.status === 'Delivered' ? '#dcfce7' : '#fff7ed',
                    color: order.status === 'Delivered' ? 'var(--star-green)' : 'var(--swiggy-orange)'
                  }}>
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>
                  {order.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.82rem', color: 'var(--text-light)' }}>
                  <span>Order #{order._id.slice(-8).toUpperCase()}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-light)', display: 'block' }}>TOTAL AMOUNT</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>₹{order.totalAmount}</span>
                </div>

                <Link
                  to={`/orders/${order._id}`}
                  className="btn-swiggy"
                  style={{ padding: '10px 18px', fontSize: '0.88rem' }}
                >
                  <span>Track Status</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
