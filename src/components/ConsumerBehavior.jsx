import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle2 } from 'lucide-react';

export default function ConsumerBehavior() {
  const titleRef = useScrollReveal();
  const listRef = useScrollReveal();
  const problemRef = useScrollReveal();

  const behaviors = [
    "own multiple rings, earrings, and necklaces",
    "switch accessories depending on outfit",
    "remove and store jewelry throughout the day",
    "travel with accessories for styling"
  ];

  return (
    <section className="section bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <h2 ref={titleRef} className="section-title fade-up">
          How Korean consumers use accessories
        </h2>
        <p className="section-desc fade-up delay-100">
          Accessories are widely used as everyday styling items in Korea. Consumers frequently:
        </p>

        <div ref={listRef} className="fade-up delay-200" style={{ 
          backgroundColor: 'var(--bg-card)', 
          padding: '40px', 
          borderRadius: '16px',
          boxShadow: '0 4px 30px rgba(0,0,0,0.03)',
          border: '1px solid var(--border-color)',
          maxWidth: '600px',
          margin: '0 auto 3rem'
        }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {behaviors.map((item, idx) => (
              <li key={idx} style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                marginBottom: idx !== behaviors.length - 1 ? '1.5rem' : '0',
                fontSize: '1.1rem',
                color: 'var(--text-secondary)'
              }}>
                <CheckCircle2 size={24} style={{ color: 'var(--accent-gold)', marginRight: '1rem', flexShrink: 0, marginTop: '2px' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={problemRef} className="fade-up delay-300" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            This creates a simple but real problem:
          </p>
          <h3 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1.5rem', fontWeight: 600 }}>
            Where to safely store and organize jewelry?
          </h3>
          <p style={{ fontSize: '1.3rem', color: 'var(--accent-gold)', fontStyle: 'italic', fontWeight: '500' }}>
            Portable jewelry organizers and travel cases solve this problem directly.
          </p>
        </div>
      </div>
    </section>
  );
}
