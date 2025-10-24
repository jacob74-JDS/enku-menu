import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${isScrolled ? 'bg-[#FFF8F0]/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}
      animate={{
        paddingTop: isScrolled ? '0.5rem' : '1.5rem',
        paddingBottom: isScrolled ? '0.5rem' : '1.5rem',
      }}
    >
      <div className="max-w-4xl mx-auto flex justify-center items-center gap-4 px-4">
        <motion.div
            animate={{ scale: isScrolled ? 0.8 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center font-bold text-white text-xl shadow-sm border-2 border-white">
                AB
            </div>
        </motion.div>
        <motion.h1 
          className="text-2xl md:text-3xl font-bold tracking-tight"
          animate={{
            fontSize: isScrolled ? '1.5rem' : '1.875rem',
            lineHeight: isScrolled ? '2rem' : '2.25rem',
          }}
          transition={{ duration: 0.3 }}
        >
          Restaurant Name
        </motion.h1>
      </div>
    </motion.header>
  );
};
