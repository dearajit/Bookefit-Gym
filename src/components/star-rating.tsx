import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  className?: string;
}

export function StarRating({ rating, maxRating = 5, className }: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: maxRating }, (_, index) => (
        <Star
          key={index}
          className={cn(
            'w-4 h-4',
            rating > index ? 'text-accent fill-accent' : 'text-muted-foreground/50'
          )}
        />
      ))}
    </div>
  );
}
