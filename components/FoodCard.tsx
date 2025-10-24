import React from 'react';
import { motion } from 'framer-motion';
import type { FoodItem } from '../types';

interface FoodCardProps {
  item: FoodItem;
  isHighlight?: boolean;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
      ease: 'easeOut'
    },
  }),
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

export const FoodCard: React.FC<FoodCardProps> = ({ item, isHighlight = false, index }) => {
  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      custom={index}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full cursor-pointer"
    >
      <div className="relative">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-48 object-cover"
        />
        {item.isPopular && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-gray-800 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            ⭐ Popular
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
          <p className="text-lg font-semibold text-orange-500 whitespace-nowrap ml-2">
            {item.price} {item.currency}
          </p>
        </div>
        <p className="text-sm text-gray-600 flex-grow">{item.ingredients}</p>
      </div>
    </motion.div>
  );
};
