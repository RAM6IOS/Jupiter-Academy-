import {
  Languages,
  BookOpen,
  Blocks,
  PenLine,
  Palette,
} from 'lucide-react';
import type { CategoryId } from '../data/academyData';

interface CategoryIconProps {
  categoryId: CategoryId;
  className?: string;
}

export function CategoryIcon({ categoryId, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (categoryId) {
    case 'langues':
      return <Languages className={className} aria-hidden="true" />;
    case 'soutien':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'preparation':
      return <Blocks className={className} aria-hidden="true" />;
    case 'arabe':
      return <PenLine className={className} aria-hidden="true" />;
    case 'creatifs':
      return <Palette className={className} aria-hidden="true" />;
  }
}
