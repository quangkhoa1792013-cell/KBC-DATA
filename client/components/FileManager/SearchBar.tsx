import { Search, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: 'name' | 'date' | 'size';
  onSortChange: (sortBy: 'name' | 'date' | 'size') => void;
}

export const SearchBar = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: SearchBarProps) => {
  return (
    <div className="flex gap-3 px-4 py-3 bg-background border-b border-border">
      <div className="flex-1 relative">
        <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Tìm kiếm tệp..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-8"
        />
      </div>
      <Select value={sortBy} onValueChange={(value: any) => onSortChange(value)}>
        <SelectTrigger className="w-32">
          <ArrowUpDown className="h-4 w-4 mr-2" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="name">Tên</SelectItem>
          <SelectItem value="date">Ngày</SelectItem>
          <SelectItem value="size">Kích thước</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
