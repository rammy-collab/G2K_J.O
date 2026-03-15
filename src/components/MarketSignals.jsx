import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { TrendingUp, Smartphone, ShoppingBag } from 'lucide-react';

export default function MarketSignals() {
  const titleRef = useScrollReveal();
  const cardsRef = useScrollReveal();

  const signals = [
    {
      icon: <ShoppingBag size={32} strokeWidth={1.5} />,
      title: 'Online Accessories Market',
      value: 'KRW 4.32T',
      subValue: '(Approx. $3.2B USD)',
    },
    {
      icon: <TrendingUp size={32} strokeWidth={1.5} />,
      title: 'Category Growth',
      value: '+7.1%',
      subValue: 'YoY Growth',
    },
    {
      icon: <Smartphone size={32} strokeWidth={1.5} />,
      title: 'Mobile Commerce Share',
      value: '80%+',
      subValue: 'Driven by social media',
    }
  ];

  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 ref={titleRef} className="section-title fade-up">
          Market signals already exist
        </h2>
        <p className="section-desc fade-up delay-100">
          Source: Statistics Korea. Jewelry organizers often follow the growth of the accessories category itself, which continues to expand rapidly in Korea.
        </p>

        <div 
          ref={cardsRef} 
          className="fade-up delay-200" 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '24px',
            marginTop: '3rem'
          }}
        >
          {signals.map((signal, idx) => (
            <div 
              key={idx} 
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: '40px 24px',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>
                {signal.icon}
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 500 }}>
                {signal.title}
              </p>
              <h3 style={{ fontSize: '2.5rem', fontFamily: 'Inter', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                {signal.value}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)' }}>
                {signal.subValue}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
