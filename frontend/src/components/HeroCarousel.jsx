import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, ArrowRight } from 'lucide-react';

const banners = [
  {
    id: 1,
    title: "50% OFF up to ₹150",
    subtitle: "On your first gourmet order above ₹299 across 5,000+ top restaurants.",
    badge: "SWIGGY WELCOME",
    code: "WELCOME50",
    bgGradient: "linear-gradient(135deg, #FC8019 0%, #FF9E4A 100%)",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "Late Night Cravings Delivered",
    subtitle: "Authentic Dum Biryani, Wood-fired Pizza & Truffle Burgers in 25 mins.",
    badge: "SWIGGY IT NOW",
    code: "SWIGGYIT",
    bgGradient: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "Artisanal Ice Creams & Desserts",
    subtitle: "Death By Chocolate & Hot Chocolate Fudge sundae specials.",
    badge: "GUEST FAVORITE",
    code: "SWEET100",
    bgGradient: "linear-gradient(135deg, #e11d48 0%, #fb7185 100%)",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=80"
  }
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ margin: '24px 0 32px 0' }}>
      <div style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(40, 44, 63, 0.12)'
      }}>
        <div style={{
          background: banners[current].bgGradient,
          padding: '36px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '260px',
          color: '#ffffff'
        }}>
          {/* Left Content */}
          <div style={{ maxWidth: '580px', zIndex: 2 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.22)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 800,
              letterSpacing: '0.5px',
              marginBottom: '14px'
            }}>
              <Sparkles size={14} color="#FFD700" />
              <span>{banners[current].badge}</span>
            </div>

            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1.15, marginBottom: '10px' }}>
              {banners[current].title}
            </h1>

            <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.95)', marginBottom: '22px' }}>
              {banners[current].subtitle}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                background: '#ffffff',
                color: 'var(--text-primary)',
                fontWeight: 800,
                padding: '8px 18px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <span>USE CODE:</span>
                <span style={{ color: 'var(--swiggy-orange)' }}>{banners[current].code}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 700 }}>
                <Zap size={18} color="#FFD700" />
                <span>Superfast 25-min Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Dish Photo */}
          <div style={{
            position: 'relative',
            width: '220px',
            height: '220px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '5px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
            flexShrink: 0
          }}>
            <img src={banners[current].image} alt="Offer Dish" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>

        {/* Dots */}
        <div style={{ position: 'absolute', bottom: '16px', left: '48px', display: 'flex', gap: '8px', zIndex: 3 }}>
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              style={{
                width: current === index ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: current === index ? '#ffffff' : 'rgba(255, 255, 255, 0.45)',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
