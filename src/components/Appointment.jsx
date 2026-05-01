import React from 'react';
import { motion } from 'framer-motion';

const Appointment = () => {
  return (
    <section id="appointment">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: '1', minWidth: '300px' }}
          >
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
              Book an <span style={{ color: 'var(--color-blue)' }}>Appointment</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
              Schedule your visit with our expert doctors. We offer flexible timings to accommodate your busy lifestyle.
            </p>
            
            <div className="neumorph-panel" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--color-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>1</div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Choose a Service</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Select the medical department.</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--color-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>2</div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Pick a Date & Time</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Find a slot that works for you.</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--color-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>3</div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Confirm Booking</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Get instant confirmation.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel"
            style={{ flex: '1', minWidth: '300px', padding: '3rem 2rem' }}
          >
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <input type="text" placeholder="First Name" className="neumorph-input" style={{ flex: '1', minWidth: '120px' }} />
                <input type="text" placeholder="Last Name" className="neumorph-input" style={{ flex: '1', minWidth: '120px' }} />
              </div>
              <input type="email" placeholder="Email Address" className="neumorph-input" />
              <input type="tel" placeholder="Phone Number" className="neumorph-input" />
              
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <select className="neumorph-input" style={{ flex: '1', minWidth: '120px', appearance: 'none' }}>
                  <option value="">Select Service</option>
                  <option value="general">General Checkup</option>
                  <option value="skin">Skin Care</option>
                  <option value="dental">Dental</option>
                  <option value="emergency">Emergency</option>
                </select>
                <input type="date" className="neumorph-input" style={{ flex: '1', minWidth: '120px' }} />
              </div>
              
              <textarea placeholder="Additional Notes (Optional)" className="neumorph-input" rows="4" style={{ resize: 'none' }}></textarea>
              
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1.1rem' }}>
                Confirm Appointment
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Appointment;
