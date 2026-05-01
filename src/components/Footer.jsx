import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaFacebook size={20} />, href: "#" },
    { icon: <FaTwitter size={20} />, href: "#" },
    { icon: <FaInstagram size={20} />, href: "#" },
    { icon: <FaLinkedin size={20} />, href: "#" }
  ];

  return (
    <footer style={{ padding: '4rem 0 2rem', borderTop: '1px solid var(--glass-border)', background: 'var(--bg-primary)', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem', marginBottom: '3rem' }}>
          
          <div style={{ flex: '1', minWidth: '250px' }}>
             <a href="#home" style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--color-blue)', display: 'inline-block', marginBottom: '1rem' }}>
              Shandigital<span style={{ color: 'var(--color-cyan)' }}>.</span>
            </a>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Advanced healthcare facilities combining modern technology with compassionate care.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {socialLinks.map((link, index) => (
                <a 
                  key={index} 
                  href={link.href}
                  className="neumorph-panel"
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    color: 'var(--text-primary)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = 'var(--color-blue)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div style={{ flex: '1', minWidth: '150px' }}>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: '600' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {['Home', 'About Us', 'Services', 'Doctors', 'Contact'].map((item, index) => (
                <li key={index}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.target.style.color = 'var(--color-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ flex: '1', minWidth: '150px' }}>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: '600' }}>Services</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {['General Checkup', 'Skin Care', 'Dental', 'Emergency Care', 'Pediatrics'].map((item, index) => (
                <li key={index}>
                  <a href="#services" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.target.style.color = 'var(--color-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <p>&copy; {currentYear} Shandigital Medical Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
