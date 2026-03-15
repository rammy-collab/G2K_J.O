import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const titleRef = useScrollReveal();
  const subtitleRef = useScrollReveal({ threshold: 0.1 });
  const btnRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 ref={titleRef} className="fade-up">
            Your jewelry organizer is <br />
            <span className="text-gold">trending on TikTok.</span><br />
            Korea could be your next growth market.
          </h1>
          
          <div ref={subtitleRef} className="fade-up delay-100 subtitle-wrap">
            <p className="hero-subtext">
              Korean consumers are actively buying fashion accessories &mdash; and the products that organize them.
            </p>
            <p className="hero-subtext">
              Yet many jewelry organizers trending on TikTok still have no official distribution in Korea.
            </p>
            <p className="hero-subtext highlight">
              We help brands validate demand and enter the Korean market without committing inventory or building a local team.
            </p>
          </div>

          <div ref={btnRef} className="fade-up delay-200">
            <a href="#cta" className="btn btn-primary hero-btn">
              Get Your Korea Market Opportunity Report
              <ArrowRight size={20} />
            </a>
            <p className="hero-btn-subtext">Free. No obligation. Response within 24 hours.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
