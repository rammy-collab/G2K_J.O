import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function WhyKorea() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  return (
    <section className="section bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 ref={ref1} className="section-title fade-up">
          Why jewelry organizer brands <br/> are looking at Korea
        </h2>
        
        <div ref={ref2} className="fade-up delay-100" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            Korea is one of the most mobile-driven e-commerce markets in the world, where fashion and lifestyle products spread quickly through social media and short-form content.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            Jewelry is an especially active category. Consumers frequently purchase earrings, rings, and necklaces as everyday style items, often owning multiple pieces.
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            As accessory ownership grows, so does the need for simple solutions to store, protect, and travel with jewelry.
          </p>
          <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: '2rem', textAlign: 'center', fontSize: '1.4rem' }}>
            This is exactly where jewelry organizers and portable storage products fit.
          </p>
        </div>
      </div>
    </section>
  );
}
