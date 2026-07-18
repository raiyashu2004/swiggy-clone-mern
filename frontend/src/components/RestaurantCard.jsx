import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant._id}`} style={{ textDecoration: 'none' }}>
      <div className="swiggy-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', border: 'none', background: 'transparent', boxShadow: 'none' }}>
        
        {/* Photo Container */}
        <div style={{ position: 'relative', height: '175px', width: '100%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          />
          {/* Gradient overlay at bottom of photo */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '70px',
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 60%, transparent 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '10px 12px'
          }}>
            <span style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.05rem', letterSpacing: '-0.3px', textTransform: 'uppercase' }}>
              {restaurant.discountBanner || 'ITEMS AT ₹149'}
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div style={{ padding: '12px 4px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {restaurant.name}
          </h3>

          {/* Rating and Delivery Time */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div className="rating-pill">
              <Star size={12} fill="#ffffff" color="#ffffff" />
              <span>{restaurant.rating}</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              • {restaurant.deliveryTime}
            </span>
          </div>

          {/* Cuisines */}
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
            {restaurant.cuisine?.join(', ')}
          </p>

          {/* Location / Area */}
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '2px 0 0 0' }}>
            {restaurant.location?.split(',')[0]}
          </p>
        </div>

      </div>
    </Link>
  );
};

export default RestaurantCard;
