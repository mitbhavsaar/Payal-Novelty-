import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export default function ReviewStars({ rating, size = 16 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} size={size} className="fill-amber-400 text-amber-400 flex-shrink-0" />
      ))}
      {hasHalf && (
        <StarHalf size={size} className="fill-amber-400 text-amber-400 flex-shrink-0" />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-slate-300 flex-shrink-0" />
      ))}
    </div>
  );
}
