import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FoodCard } from './FoodCard';
import type { FoodItem } from '../types';

interface FoodGridProps {
  items: FoodItem[];
}

export const FoodGrid: React.FC<FoodGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence>
        {items.map((item, index) => (
          <FoodCard key={item.id} item={item} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
};
