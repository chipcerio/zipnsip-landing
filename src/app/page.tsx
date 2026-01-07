'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { name: 'Dragon Fruit Mango', category: 'Fruit Shake', price: '₱99', emoji: '🥭', color: '#FF1493' },
    { name: 'Avocado Supreme', category: 'Fruit Shake', price: '₱105', emoji: '🥑', color: '#9ACD32' },
    { name: 'Mango Graham', category: 'Specialty', price: '₱115', emoji: '🥭', color: '#FFA500' },
    { name: 'Iced Coffee', category: 'Coffee', price: '₱89', emoji: '☕', color: '#8B4513' },
    { name: 'Matcha Overload', category: 'Specialty', price: '₱120', emoji: '🍵', color: '#7CB342' },
    { name: 'Berry Smoothie', category: 'Fruit Shake', price: '₱99', emoji: '🍓', color: '#DC143C' },
  ];

  const testimonials = [
    {
      text: "Zip 'N Sip franchise was the best business decision! The ROI is amazing and customers love our products.",
      author: "Maria Cruz",
      location: "Quezon City",
      months: 9
    },
    {
      text: "The support from the main office is incredible. They helped us every step of the way. Now we're planning our 2nd branch!",
      author: "Jun Santos",
      location: "Pasig City",
      months: 14
    },
    {
      text: "Low investment, high returns. Our location broke even in just 5 months. Highly recommended!",
      author: "Anna Reyes",
      location: "Manila",
      months: 6
    }
  ];

  return (
    <div className="zipnsip-landing">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Quicksand:wght@400;600;700&family=Pacifico&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .zipnsip-landing {
          --yellow: #FFD700;
          --orange: #FFA500;
          --lime: #9ACD32;
          --pink: #FF1493;
          --black: #1a1a1a;
          --dark-gray: #2a2a2a;
          --white: #ffffff;
          --cream: #FFF8DC;
          font-family: 'Quicksand', sans-serif;
          background: var(--cream);
          color: var(--black);
          overflow-x: hidden;
        }

        /* Header/Nav */
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: var(--black);
          padding: 1rem 2rem;
          z-index: 1000;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .nav-content {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-text {
          font-family: 'Pacifico', cursive;
          font-size: 2rem;
          color: var(--lime);
          text-shadow: 2px 2px 0 var(--yellow);
        }

        .nav-cta {
          background: var(--yellow);
          color: var(--black);
          padding: 0.8rem 2rem;
          border-radius: 50px;
          border: none;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Quicksand', sans-serif;
        }

        .nav-cta:hover {
          background: var(--lime);
          transform: scale(1.05);
        }

        /* Hero Section */
        .hero {
          margin-top: 80px;
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--yellow) 0%, var(--orange) 50%, var(--pink) 100%);
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background:
            radial-gradient(circle at 20% 30%, rgba(154, 205, 50, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255, 20, 147, 0.3) 0%, transparent 50%);
          animation: pulseHero 10s ease-in-out infinite;
        }

        @keyframes pulseHero {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        .hero-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-left h1 {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(3rem, 8vw, 6rem);
          color: var(--white);
          text-shadow:
            4px 4px 0 var(--black),
            6px 6px 0 var(--lime);
          margin-bottom: 1rem;
          line-height: 0.9;
          animation: slideInLeft 1s ease-out;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hero-tagline {
          font-size: clamp(1.2rem, 2.5vw, 1.8rem);
          color: var(--white);
          font-weight: 600;
          margin-bottom: 2rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          animation: slideInLeft 1s ease-out 0.2s both;
        }

        .hero-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2.5rem;
          animation: slideInLeft 1s ease-out 0.4s both;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.2);
          padding: 1rem 1.5rem;
          border-radius: 50px;
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .feature-icon {
          font-size: 2rem;
        }

        .feature-text {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--white);
        }

        .hero-cta-group {
          display: flex;
          gap: 1.5rem;
          animation: slideInLeft 1s ease-out 0.6s both;
        }

        .cta-btn {
          padding: 1.2rem 2.5rem;
          font-size: 1.3rem;
          font-weight: 700;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Quicksand', sans-serif;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .cta-primary {
          background: var(--black);
          color: var(--yellow);
          border: 3px solid var(--black);
        }

        .cta-primary:hover {
          background: var(--yellow);
          color: var(--black);
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .cta-secondary {
          background: transparent;
          color: var(--white);
          border: 3px solid var(--white);
        }

        .cta-secondary:hover {
          background: var(--white);
          color: var(--black);
          transform: translateY(-5px) scale(1.05);
        }

        .hero-right {
          position: relative;
          animation: slideInRight 1s ease-out 0.3s both;
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .logo-display {
          position: relative;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }

        .circle-logo {
          width: 100%;
          height: auto;
          aspect-ratio: 1;
          background: var(--black);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 10px solid var(--yellow);
          box-shadow:
            0 0 0 15px var(--lime),
            0 20px 60px rgba(0, 0, 0, 0.4);
          animation: rotateLogo 20s linear infinite;
        }

        @keyframes rotateLogo {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .logo-inner {
          animation: counterRotate 20s linear infinite;
        }

        @keyframes counterRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        .logo-text-large {
          font-family: 'Pacifico', cursive;
          font-size: 4rem;
          color: var(--lime);
          text-shadow: 3px 3px 0 var(--yellow);
        }

        .swoosh {
          position: absolute;
          width: 120%;
          height: 120%;
          border: 8px solid var(--yellow);
          border-radius: 50%;
          top: -10%;
          left: -10%;
          border-left-color: transparent;
          border-bottom-color: transparent;
          transform: rotate(-45deg);
        }

        /* Stats Section */
        .stats-section {
          background: var(--black);
          padding: 5rem 2rem;
          position: relative;
        }

        .stats-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
        }

        .stat-card {
          text-align: center;
          position: relative;
          animation: popIn 0.6s ease-out both;
        }

        .stat-card:nth-child(1) { animation-delay: 0.1s; }
        .stat-card:nth-child(2) { animation-delay: 0.2s; }
        .stat-card:nth-child(3) { animation-delay: 0.3s; }
        .stat-card:nth-child(4) { animation-delay: 0.4s; }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .stat-number {
          font-family: 'Bebas Neue', cursive;
          font-size: 5rem;
          background: linear-gradient(135deg, var(--yellow), var(--lime));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1.3rem;
          color: var(--white);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        /* Why Franchise Section */
        .why-section {
          padding: 6rem 2rem;
          background: var(--cream);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(3rem, 6vw, 5rem);
          color: var(--black);
          text-shadow: 3px 3px 0 var(--yellow);
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-size: 1.5rem;
          color: var(--dark-gray);
        }

        .benefits-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2.5rem;
        }

        .benefit-card {
          background: var(--white);
          padding: 3rem 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.4s ease;
          border-top: 6px solid var(--yellow);
          position: relative;
        }

        .benefit-card:nth-child(2) { border-top-color: var(--lime); }
        .benefit-card:nth-child(3) { border-top-color: var(--pink); }

        .benefit-card:hover {
          transform: translateY(-15px) rotate(-2deg);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
        }

        .benefit-emoji {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .benefit-title {
          font-family: 'Bebas Neue', cursive;
          font-size: 2.5rem;
          color: var(--black);
          margin-bottom: 1rem;
        }

        .benefit-desc {
          font-size: 1.2rem;
          line-height: 1.8;
          color: var(--dark-gray);
        }

        /* Menu Section */
        .menu-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, var(--white) 0%, var(--cream) 100%);
        }

        .menu-grid {
          max-width: 1200px;
          margin: 3rem auto 0;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .menu-item {
          background: var(--white);
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 3px solid transparent;
        }

        .menu-item:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
          border-color: var(--yellow);
        }

        .menu-image {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 6rem;
          background: linear-gradient(135deg, var(--yellow), var(--orange));
          position: relative;
          overflow: hidden;
        }

        .menu-image::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
        }

        .menu-content {
          padding: 1.5rem;
          text-align: center;
        }

        .menu-name {
          font-family: 'Bebas Neue', cursive;
          font-size: 2rem;
          color: var(--black);
          margin-bottom: 0.5rem;
        }

        .menu-category {
          font-size: 1rem;
          color: var(--lime);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .menu-price {
          font-family: 'Bebas Neue', cursive;
          font-size: 2.5rem;
          color: var(--pink);
        }

        /* Testimonials */
        .testimonials-section {
          padding: 6rem 2rem;
          background: var(--black);
          position: relative;
          overflow: hidden;
        }

        .testimonials-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background:
            radial-gradient(circle at 20% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(154, 205, 50, 0.1) 0%, transparent 50%);
        }

        .testimonial-container {
          max-width: 900px;
          margin: 3rem auto 0;
          position: relative;
          min-height: 350px;
        }

        .testimonial {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          transition: opacity 0.8s ease;
          text-align: center;
          padding: 2rem;
        }

        .testimonial.active {
          opacity: 1;
        }

        .quote-icon {
          font-size: 5rem;
          color: var(--yellow);
          opacity: 0.3;
          margin-bottom: 1rem;
        }

        .testimonial-text {
          font-size: 1.8rem;
          color: var(--white);
          line-height: 1.8;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .testimonial-author {
          font-family: 'Bebas Neue', cursive;
          font-size: 2rem;
          color: var(--lime);
          margin-bottom: 0.5rem;
        }

        .testimonial-meta {
          color: var(--yellow);
          font-size: 1.2rem;
        }

        .testimonial-dots {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 3rem;
          position: relative;
          z-index: 2;
        }

        .dot {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: var(--yellow);
          transform: scale(1.5);
        }

        /* Investment Section */
        .investment-section {
          padding: 6rem 2rem;
          background: linear-gradient(135deg, var(--lime), var(--yellow));
        }

        .investment-content {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
          color: var(--black);
        }

        .investment-title {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(3rem, 6vw, 5rem);
          margin-bottom: 2rem;
          text-shadow: 3px 3px 0 rgba(255, 255, 255, 0.5);
        }

        .investment-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin: 3rem 0;
        }

        .investment-item {
          background: rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
          padding: 2rem;
          border-radius: 15px;
          border: 2px solid rgba(255, 255, 255, 0.5);
        }

        .investment-label {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-transform: uppercase;
        }

        .investment-amount {
          font-family: 'Bebas Neue', cursive;
          font-size: 3rem;
          color: var(--black);
        }

        /* Final CTA */
        .final-cta {
          padding: 6rem 2rem;
          background: var(--black);
          text-align: center;
        }

        .final-cta-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .final-cta h2 {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(3rem, 6vw, 5rem);
          color: var(--white);
          margin-bottom: 2rem;
          text-shadow: 3px 3px 0 var(--yellow);
        }

        .final-cta p {
          font-size: 1.5rem;
          color: var(--white);
          margin-bottom: 3rem;
          line-height: 1.8;
        }

        .urgency-badge {
          display: inline-block;
          background: var(--pink);
          color: var(--white);
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 1.2rem;
          margin-bottom: 2rem;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        /* Footer */
        footer {
          background: var(--dark-gray);
          color: var(--white);
          padding: 3rem 2rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
        }

        .footer-section h3 {
          font-family: 'Bebas Neue', cursive;
          font-size: 2rem;
          color: var(--yellow);
          margin-bottom: 1rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .footer-links a {
          color: var(--white);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: var(--lime);
        }

        .social-icons {
          display: flex;
          gap: 1rem;
          font-size: 2rem;
        }

        .copyright {
          text-align: center;
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          opacity: 0.8;
        }

        @media (max-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-left {
            order: 2;
          }

          .hero-right {
            order: 1;
          }

          .hero-cta-group {
            justify-content: center;
          }

          .feature-item {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero-cta-group {
            flex-direction: column;
          }

          .cta-btn {
            width: 100%;
          }
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <div className="nav-content">
          <div className="logo-text">Zip 'N Sip</div>
          <button className="nav-cta">Be a Franchisee</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-left">
            <h1>
              OWN YOUR<br/>
              ZIP 'N SIP<br/>
              FRANCHISE
            </h1>
            <p className="hero-tagline">
              Start your refreshment empire with the Philippines' fastest-growing shake & coffee brand
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <span className="feature-icon">💰</span>
                <span className="feature-text">Low Capital Investment</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📈</span>
                <span className="feature-text">Quick ROI (6-8 Months)</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🎓</span>
                <span className="feature-text">Complete Training & Support</span>
              </div>
            </div>
            <div className="hero-cta-group">
              <button className="cta-btn cta-primary">Get Started Today</button>
              <button className="cta-btn cta-secondary">Download Package</button>
            </div>
          </div>
          <div className="hero-right">
            <div className="logo-display">
              <div className="circle-logo">
                <div className="logo-inner">
                  <div className="logo-text-large">Zip 'N<br/>Sip</div>
                </div>
              </div>
              <div className="swoosh"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">200+</div>
            <div className="stat-label">Active Franchises</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">₱350K</div>
            <div className="stat-label">Starting Package</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">6-8</div>
            <div className="stat-label">Months ROI</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">97%</div>
            <div className="stat-label">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Why Franchise */}
      <section className="why-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Zip 'N Sip?</h2>
          <p className="section-subtitle">Join a proven business model with unbeatable support</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-emoji">🏪</div>
            <h3 className="benefit-title">Turnkey Business</h3>
            <p className="benefit-desc">
              We handle everything - from store design to equipment setup. You just open the doors and start selling!
            </p>
          </div>
          <div className="benefit-card">
            <div className="benefit-emoji">📚</div>
            <h3 className="benefit-title">Complete Training</h3>
            <p className="benefit-desc">
              2-week intensive training on operations, recipes, customer service, and marketing. Lifetime support included.
            </p>
          </div>
          <div className="benefit-card">
            <div className="benefit-emoji">📱</div>
            <h3 className="benefit-title">Marketing Power</h3>
            <p className="benefit-desc">
              National campaigns, social media kits, promo materials - we keep customers coming back for more!
            </p>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="menu-section">
        <div className="section-header">
          <h2 className="section-title">Our Best Sellers</h2>
          <p className="section-subtitle">Premium quality at affordable prices</p>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-item">
              <div className="menu-image" style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)` }}>
                {item.emoji}
              </div>
              <div className="menu-content">
                <h3 className="menu-name">{item.name}</h3>
                <p className="menu-category">{item.category}</p>
                <div className="menu-price">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title" style={{ color: 'white' }}>Success Stories</h2>
          <p className="section-subtitle" style={{ color: 'var(--yellow)' }}>
            Hear from our thriving franchisees
          </p>
        </div>
        <div className="testimonial-container">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial ${index === activeTestimonial ? 'active' : ''}`}
            >
              <div className="quote-icon">"</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">{testimonial.author}</p>
              <p className="testimonial-meta">
                {testimonial.location} • {testimonial.months} months in business
              </p>
            </div>
          ))}
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <div
              key={index}
              className={`dot ${index === activeTestimonial ? 'active' : ''}`}
              onClick={() => setActiveTestimonial(index)}
            />
          ))}
        </div>
      </section>

      {/* Investment Breakdown */}
      <section className="investment-section">
        <div className="investment-content">
          <h2 className="investment-title">Franchise Investment</h2>
          <div className="investment-grid">
            <div className="investment-item">
              <div className="investment-label">Kiosk Package</div>
              <div className="investment-amount">₱350K</div>
            </div>
            <div className="investment-item">
              <div className="investment-label">Store Package</div>
              <div className="investment-amount">₱550K</div>
            </div>
            <div className="investment-item">
              <div className="investment-label">Premium Package</div>
              <div className="investment-amount">₱750K</div>
            </div>
          </div>
          <p style={{ fontSize: '1.3rem', marginTop: '2rem', fontWeight: '600' }}>
            Includes: Equipment, Initial Inventory, Training, Marketing Materials & More!
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="final-cta-content">
          <div className="urgency-badge">⚡ Limited Slots Available in Your Area!</div>
          <h2>Ready to Start Your Journey?</h2>
          <p>
            Don't miss this opportunity to own a profitable Zip 'N Sip franchise.
            Join our growing family of successful entrepreneurs today!
          </p>
          <button className="cta-btn cta-primary" style={{ fontSize: '1.5rem', padding: '1.5rem 3rem' }}>
            Apply for Franchise Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>Zip 'N Sip</h3>
            <p>The Philippines' favorite refreshment franchise</p>
            <div className="social-icons">
              <span>📘</span>
              <span>📷</span>
              <span>🐦</span>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <a href="#about">About Us</a>
              <a href="#menu">Our Menu</a>
              <a href="#franchise">Franchise Info</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <div className="footer-links">
              <a href="tel:+639123456789">📞 +63 912 345 6789</a>
              <a href="mailto:franchise@zipnsip.ph">✉️ franchise@zipnsip.ph</a>
              <a href="#locations">📍 Find a Location</a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2026 Zip 'N Sip. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
