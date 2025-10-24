import React from 'react';
import { motion } from 'framer-motion';
import type { Category } from '../types';

interface CategoryTabsProps {
  categories: { name: Category; emoji: string }[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-hide">
      {categories.map(({ name, emoji }) => (
        <button
          key={name}
          onClick={() => onSelectCategory(name)}
          className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 whitespace-nowrap ${
            selectedCategory === name ? 'text-white' : 'text-orange-500 bg-white border border-orange-500'
          }`}
        >
          {selectedCategory === name && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-orange-500 rounded-full z-0"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{emoji} {name}</span>
        </button>
      ))}
    </div>
  );
};
