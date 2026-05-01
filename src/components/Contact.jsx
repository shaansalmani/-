import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Globe, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{ background: 'rgba(0,0,0,0.02)' }}>
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">We are here to answer any questions you may have. Reach out to us and we'll respond as soon as we can.</p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1', minWidth: '300px' }}
          >
            <div className="glass-panel" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Contact Information</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-blue)' }}>
                  <Phone size={20} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone</p>
                  <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>9149074092</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-blue)' }}>
                  <Globe size={20} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Website</p>
                  <a href="https://www.shandigital.io" target="_blank" rel="noopener noreferrer" style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--color-blue)' }}>www.shandigital.io</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-blue)' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</p>
                  <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>contact@shandigital.io</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-blue)' }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Location</p>
                  <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>123 Medical Drive, Tech City</p>
                </div>
              </div>

            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ flex: '1', minWidth: '300px', height: '400px' }}
          >
            {/* Google Maps iframe mockup */}
            <div className="neumorph-panel" style={{ width: '100%', height: '100%', overflow: 'hidden', padding: '1rem' }}>
               <iframe 
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '12px' }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
