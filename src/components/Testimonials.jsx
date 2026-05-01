import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Michael R.",
      role: "Patient",
      text: "The level of care at Shandigital is unparalleled. From the moment I walked in, I felt completely at ease. The staff is professional and the technology is cutting-edge."
    },
    {
      name: "Emily S.",
      role: "Patient",
      text: "I used their emergency services recently. The response was immediate, and the medical team was brilliant. Highly recommend their 24/7 care."
    },
    {
      name: "David L.",
      role: "Patient",
      text: "Booking an appointment was seamless. Dr. Jenkins took the time to explain everything clearly. It's the best healthcare experience I've ever had."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <h2 className="section-title">Patient Stories</h2>
        <p className="section-subtitle">Don't just take our word for it. Hear what our patients have to say.</p>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Quote size={40} color="var(--color-blue)" style={{ margin: '0 auto 1.5rem', opacity: 0.5 }} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.8 }}>
                  "{testimonials[currentIndex].text}"
                </p>
                <h4 style={{ fontSize: '1.2rem', color: 'var(--color-blue)' }}>{testimonials[currentIndex].name}</h4>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{testimonials[currentIndex].role}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button onClick={prevTestimonial} className="neumorph-panel" style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none', cursor: 'pointer', borderRadius: '50%', color: 'var(--text-primary)' }}>
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextTestimonial} className="neumorph-panel" style={{ width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none', cursor: 'pointer', borderRadius: '50%', color: 'var(--text-primary)' }}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
