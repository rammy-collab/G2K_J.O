import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ShieldCheck, Video, Store } from 'lucide-react';

export default function WhatWeDo() {
  const titleRef = useScrollReveal();
  const servicesRef = useScrollReveal();
  const summaryRef = useScrollReveal();

  const services = [
    {
      icon: <ShieldCheck size={40} strokeWidth={1.5} />,
      title: 'Market Validation',
      desc: 'Test Korean demand risk-free before you commit mass inventory.',
    },
    {
      icon: <Video size={40} strokeWidth={1.5} />,
      title: 'Localized Marketing',
      desc: 'Adapt your TikTok and social content specifically for Korean platforms.',
    },
    {
      icon: <Store size={40} strokeWidth={1.5} />,
      title: 'Channel Setup',
      desc: 'Manage local e-commerce channels (Coupang, Naver) and fulfillment.',
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 ref={titleRef} className="section-title fade-up">
          What we handle for your brand
        </h2>
        
        <div 
          ref={servicesRef} 
          className="fade-up delay-100" 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '30px',
            marginTop: '3.5rem',
            marginBottom: '3.5rem'
          }}
        >
          {services.map((service, idx) => (
            <div 
              key={idx} 
              style={{
                backgroundColor: 'var(--bg-primary)',
                padding: '40px 32px',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-gold)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'Inter', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                {service.title}
              </h3>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div ref={summaryRef} className="fade-up delay-200" style={{ textAlign: 'center' }}>
          <p style={{ 
            fontSize: '1.4rem', 
            fontWeight: 500, 
            color: 'var(--text-primary)',
            padding: '24px 40px',
            backgroundColor: 'var(--bg-secondary)',
            display: 'inline-block',
            borderRadius: '50px'
          }}>
            You keep control of your brand while we handle local execution.
          </p>
        </div>
      </div>
    </section>
  );
}
