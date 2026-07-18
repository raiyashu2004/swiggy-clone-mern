import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Star, Clock, MapPin, Search, ChevronRight, Plus, Minus, Tag } from 'lucide-react';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuSearch, setMenuSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { items, addToCart, updateQuantity } = useCart();

  const fetchRestaurant = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5001/api/restaurants/${id}`);
      setRestaurant(response.data);
    } catch (error) {
      console.error('Error fetching restaurant details:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRestaurant();
  }, [fetchRestaurant]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.4rem', color: 'var(--text-secondary)' }}>Loading menu details...</h3>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>Restaurant not found</h3>
        <Link to="/" className="btn-swiggy">Back to Restaurants</Link>
      </div>
    );
  }

  const menuCategories = ['All', ...Array.from(new Set(restaurant.menuItems.map(item => item.category)))];
  const filteredMenuItems = restaurant.menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = !menuSearch || item.name.toLowerCase().includes(menuSearch.toLowerCase()) || (item.description && item.description.toLowerCase().includes(menuSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container" style={{ paddingBottom: '80px', maxWidth: '960px' }}>
      {/* Breadcrumb Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-light)', margin: '20px 0' }}>
        <Link to="/" style={{ color: 'var(--text-light)' }}>Home</Link>
        <ChevronRight size={14} />
        <span>Bengaluru</span>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{restaurant.name}</span>
      </div>

      {/* Swiggy Restaurant Header Card */}
      <div className="swiggy-card" style={{ padding: '24px 28px', marginBottom: '32px', borderRadius: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              {restaurant.name}
            </h1>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              {restaurant.cuisine.join(', ')} • {restaurant.priceRange}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-primary)' }}>
                <Clock size={16} color="var(--swiggy-orange)" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} />
                <span>{restaurant.location}</span>
              </div>
            </div>
          </div>

          {/* Swiggy Star Rating Box */}
          <div style={{
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
            padding: '10px 14px',
            textAlign: 'center',
            background: '#ffffff',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: 'var(--star-green)', fontWeight: 800, fontSize: '1.15rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', marginBottom: '6px' }}>
              <Star size={16} fill="var(--star-green)" />
              <span>{restaurant.rating}</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {restaurant.ratingCount}
            </span>
          </div>
        </div>

        {/* Discount Ribbon */}
        {restaurant.discountBanner && (
          <div style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px dashed var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--swiggy-orange)',
            fontWeight: 700,
            fontSize: '0.95rem'
          }}>
            <Tag size={18} />
            <span>{restaurant.discountBanner}</span>
          </div>
        )}
      </div>

      {/* Menu Categories & Search Bar */}
      <div style={{
        position: 'sticky',
        top: '80px',
        background: 'var(--bg-page)',
        padding: '16px 0',
        zIndex: 40,
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', flex: 1, paddingBottom: '4px', scrollbarWidth: 'none' }}>
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '24px',
                fontWeight: 700,
                fontSize: '0.88rem',
                whiteSpace: 'nowrap',
                background: activeCategory === cat ? 'var(--text-primary)' : '#ffffff',
                color: activeCategory === cat ? '#ffffff' : 'var(--text-primary)',
                border: activeCategory === cat ? 'none' : '1px solid var(--border-light)',
                boxShadow: activeCategory === cat ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: '260px' }}>
          <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search in menu..."
            value={menuSearch}
            onChange={(e) => setMenuSearch(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '40px', background: '#ffffff', borderRadius: '12px' }}
          />
        </div>
      </div>

      {/* Menu List */}
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '20px' }}>
          {activeCategory === 'All' ? 'Recommended & Specialties' : activeCategory} ({filteredMenuItems.length})
        </h2>

        {filteredMenuItems.length === 0 ? (
          <div className="swiggy-panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>No dishes found matching "{menuSearch}"</p>
          </div>
        ) : (
          <div className="swiggy-panel" style={{ padding: '0 24px' }}>
            {filteredMenuItems.map((item, index) => {
              const cartItem = items.find((i) => i.menuItemId === item._id);
              const quantity = cartItem ? cartItem.quantity : 0;

              return (
                <div
                  key={item._id}
                  style={{
                    padding: '24px 0',
                    borderBottom: index < filteredMenuItems.length - 1 ? '1px solid var(--border-light)' : 'none',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '24px'
                  }}
                >
                  {/* Item Details */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span className={item.isVeg ? 'veg-badge' : 'nonveg-badge'} />
                      {item.isBestSeller && (
                        <span style={{
                          color: 'var(--swiggy-orange)',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          letterSpacing: '0.3px',
                          textTransform: 'uppercase'
                        }}>
                          Bestseller
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {item.name}
                    </h3>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        ₹{item.price}
                      </span>
                      {item.rating && (
                        <span className="rating-pill" style={{ fontSize: '0.75rem' }}>
                          <Star size={11} fill="#ffffff" color="#ffffff" />
                          <span>{item.rating}</span>
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5, maxWidth: '600px' }}>
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Food Image + Swiggy Floating ADD Button */}
                  <div style={{ position: 'relative', width: '130px', height: '110px', flexShrink: 0 }}>
                    <div style={{ width: '130px', height: '110px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                          🍽️
                        </div>
                      )}
                    </div>

                    <div style={{ position: 'absolute', bottom: '-12px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, minWidth: '100px' }}>
                      {quantity === 0 ? (
                        <button
                          onClick={() => addToCart(item, restaurant)}
                          className="swiggy-add-btn"
                          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                        >
                          <span>ADD</span>
                          <Plus size={14} strokeWidth={3} />
                        </button>
                      ) : (
                        <div className="swiggy-qty-btn" style={{ width: '100%', justifyContent: 'space-between' }}>
                          <button onClick={() => updateQuantity(item._id, -1)} style={{ background: 'transparent', color: 'var(--star-green)', display: 'flex' }}>
                            <Minus size={15} strokeWidth={3} />
                          </button>
                          <span>{quantity}</span>
                          <button onClick={() => updateQuantity(item._id, 1)} style={{ background: 'transparent', color: 'var(--star-green)', display: 'flex' }}>
                            <Plus size={15} strokeWidth={3} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;
