import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

export default function CtaForm() {
  const titleRef = useScrollReveal();
  const formRef = useScrollReveal();
  
  const [formData, setFormData] = useState({
    brandName: '',
    name: '',
    email: '',
    website: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you would send this to your backend or CRM
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="cta" className="section" style={{ padding: '120px 24px', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <h2 ref={titleRef} className="section-title fade-up" style={{ fontSize: '2.5rem' }}>
          See if Korea could be your next market <br/> <span style={{ color: 'var(--accent-gold)' }}>in 30 seconds</span>
        </h2>
        <p className="section-desc fade-up delay-100" style={{ marginBottom: '3rem' }}>
          Leave your details and we'll send a short <br/> <strong>Korea Market Opportunity Report</strong> for your product category.
        </p>

        <div ref={formRef} className="fade-up delay-200">
          {!submitted ? (
            <form 
              onSubmit={handleSubmit}
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: '40px',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
            >
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 500 }}>Brand Name <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="text" 
                  name="brandName" 
                  required 
                  value={formData.brandName} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', transition: 'border 0.2s ease' }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                />
              </div>
              
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 calc(50% - 10px)' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 500 }}>Your Name <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', transition: 'border 0.2s ease' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
                <div style={{ flex: '1 1 calc(50% - 10px)' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 500 }}>Email Address <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', transition: 'border 0.2s ease' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 500 }}>Website URL <span style={{ color: 'red' }}>*</span></label>
                <input 
                  type="url" 
                  name="website" 
                  required 
                  placeholder="https://"
                  value={formData.website} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '1rem', outline: 'none', transition: 'border 0.2s ease' }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--text-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', width: '100%', justifyContent: 'center' }}>
                Get My Free Korea Market Report <ArrowRight size={20} />
              </button>
              
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>No obligation. No sales call unless you want one.</p>
              </div>
            </form>
          ) : (
            <div style={{
              backgroundColor: 'var(--bg-card)',
              padding: '60px 40px',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Thank You!</h3>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                We've received your information. <br/> We'll prepare your custom Korea Market Opportunity Report and send it to {formData.email} within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
