import { Home, ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '@/types/fileManager';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (folderId: string | null) => void;
}

export const Breadcrumbs = ({ items, onNavigate }: BreadcrumbsProps) => {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-background border-b border-border">
      {items.map((item, index) => (
        <div key={item.id || 'root'} className="flex items-center gap-1">
          {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          <button
            onClick={() => onNavigate(item.id)}
            className="flex items-center gap-1 px-2 py-1 rounded hover:bg-accent transition-colors text-sm"
          >
            {index === 0 && <Home className="h-4 w-4" />}
            <span className="text-foreground">{item.name}</span>
          </button>
        </div>
      ))}
    </div>
  );
};
