import Hero from './components/Hero';
import WhyKorea from './components/WhyKorea';
import MarketSignals from './components/MarketSignals';
import ConsumerBehavior from './components/ConsumerBehavior';
import WhatWeDo from './components/WhatWeDo';
import WhyReachedOut from './components/WhyReachedOut';
import CtaForm from './components/CtaForm';

function App() {
  return (
    <>
      <nav className="navbar fade-up visible">
        <div className="container nav-container">
          <div className="logo">Korea Market Partners</div>
          <a href="#cta" className="nav-link text-gold">Get Report &rarr;</a>
        </div>
      </nav>
      
      <main>
        <Hero />
        <WhyKorea />
        <MarketSignals />
        <ConsumerBehavior />
        <WhatWeDo />
        <WhyReachedOut />
        <CtaForm />
      </main>

      <footer style={{ textAlign: 'center', padding: '40px 24px', backgroundColor: 'var(--text-primary)', color: 'white' }}>
        <p style={{ fontSize: '0.9rem', color: '#a0a0a0' }}>
          &copy; {new Date().getFullYear()} Korea Market Partners. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
