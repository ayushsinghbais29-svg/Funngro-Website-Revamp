import {Megaphone, Palette, PenTool, Search, Smartphone} from 'lucide-react';
import {OpportunityCategory} from '../data/content';

export function CategoryIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: OpportunityCategory['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'pen':
      return <PenTool className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
  }
}
