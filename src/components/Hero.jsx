import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Advanced Care with <br/>
              <span style={{ background: 'linear-gradient(135deg, var(--color-blue), var(--color-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Modern Technology
              </span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: 1.6 }}
          >
            Experience world-class healthcare tailored to your needs. Our state-of-the-art facility brings you the future of medicine, today.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}
          >
            <a href="#appointment" className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Book Appointment</a>
            <a href="#contact" className="btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Contact Us</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
