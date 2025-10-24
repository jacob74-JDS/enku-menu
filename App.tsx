import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { HighlightCarousel } from './components/HighlightCarousel';
import { CategoryTabs } from './components/CategoryTabs';
import { FoodGrid } from './components/FoodGrid';
import { Footer } from './components/Footer';
import { MENU_ITEMS, CATEGORIES } from './constants';
import type { Category } from './types';
import { BackgroundPattern } from './components/BackgroundPattern';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const popularItems = useMemo(() => MENU_ITEMS.filter(item => item.isPopular), []);
  
  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#FFF8F0] min-h-screen text-[#333]">
      <BackgroundPattern />
      <Header />
      <motion.main
        className="max-w-4xl mx-auto px-4 pb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <section className="pt-28 md:pt-32">
          <h2 className="text-2xl font-bold mb-4">Popular Dishes</h2>
          <HighlightCarousel items={popularItems} />
        </section>

        <section className="mt-8">
          <CategoryTabs 
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </section>

        <section className="mt-6">
          <FoodGrid items={filteredItems} />
        </section>
      </motion.main>
      <Footer />
    </div>
  );
};

export default App;
