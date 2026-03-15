import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function WhyReachedOut() {
  const ref = useScrollReveal();

  return (
    <section className="section bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)', padding: '120px 24px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div 
          ref={ref} 
          className="fade-up"
          style={{ 
            backgroundColor: 'var(--bg-card)', 
            padding: '60px 48px', 
            borderRadius: '24px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
            border: '1px solid var(--border-color)',
            textAlign: 'center'
          }}
        >
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>
            Why we contacted you
          </h2>
          
          <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            <p style={{ marginBottom: '1.5rem' }}>
              We track product categories that show strong demand signals in Korea but limited local availability.
            </p>
            <p style={{ marginBottom: '1.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>
              Jewelry organizers and storage products are currently one of those categories.
            </p>
            <p style={{ fontSize: '1.3rem', color: 'var(--accent-gold)' }}>
              Your product stood out as a potential fit for the Korean market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
