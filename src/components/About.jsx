import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">Meet Our Experts</h2>
        <p className="section-subtitle">Dedicated professionals committed to your health and well-being.</p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel"
            style={{ padding: '2rem', flex: '1', minWidth: '300px', maxWidth: '400px', textAlign: 'center' }}
          >
            <div style={{ width: '200px', height: '200px', margin: '0 auto 2rem', borderRadius: '50%', overflow: 'hidden', border: '4px solid var(--color-blue)' }}>
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop" alt="Dr. John Doe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Dr. Sarah Jenkins</h3>
            <p style={{ color: 'var(--color-blue)', fontWeight: '600', marginBottom: '1rem' }}>Chief Medical Officer</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>With over 15 years of experience in internal medicine, Dr. Jenkins leads our team with a focus on patient-centered care and innovative treatments.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1', minWidth: '300px' }}
          >
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Why Choose Us?</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                "State-of-the-art medical equipment",
                "Award-winning team of specialists",
                "24/7 Emergency care support",
                "Personalized treatment plans",
                "Comfortable and modern facilities"
              ].map((item, index) => (
                <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-blue)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem' }}>✓</div>
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
