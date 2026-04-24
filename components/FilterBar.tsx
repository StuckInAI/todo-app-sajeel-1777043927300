'use client';

import { FilterType } from '@/types';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterBarProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: activeCount + completedCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1 mb-3">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
            filter === f.value
              ? 'bg-violet-100 text-violet-700'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
          }`}
        >
          {f.label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === f.value ? 'bg-violet-200 text-violet-700' : 'bg-gray-100 text-gray-400'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
