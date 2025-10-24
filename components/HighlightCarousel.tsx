import React from 'react';
import { FoodCard } from './FoodCard';
import type { FoodItem } from '../types';

interface HighlightCarouselProps {
  items: FoodItem[];
}

export const HighlightCarousel: React.FC<HighlightCarouselProps> = ({ items }) => {
  return (
    <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 scrollbar-hide">
      {items.map((item, index) => (
        <div key={item.id} className="min-w-[70vw] sm:min-w-[300px] flex-shrink-0">
          <FoodCard item={item} isHighlight={true} index={index} />
        </div>
      ))}
    </div>
  );
};
