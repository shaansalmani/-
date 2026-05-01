import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Heart, Activity, ShieldPlus } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope size={40} color="var(--color-blue)" />,
      title: "General Checkup",
      description: "Comprehensive health evaluations to keep you in optimal condition."
    },
    {
      icon: <Activity size={40} color="var(--color-blue)" />,
      title: "Skin Care",
      description: "Advanced dermatological treatments for healthy, glowing skin."
    },
    {
      icon: <Heart size={40} color="var(--color-blue)" />,
      title: "Dental Care",
      description: "Complete dental services from regular cleaning to complex procedures."
    },
    {
      icon: <ShieldPlus size={40} color="var(--color-blue)" />,
      title: "Emergency Care",
      description: "24/7 immediate medical attention for urgent health situations."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="services" style={{ background: 'rgba(0,0,0,0.02)' }}>
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Comprehensive healthcare solutions tailored to your individual needs.</p>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel"
              style={{ padding: '2.5rem 2rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
            >
              <div style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
