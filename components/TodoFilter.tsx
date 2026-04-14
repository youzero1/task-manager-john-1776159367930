'use client';

import { FilterType } from './TodoApp';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  completedCount: number;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilter({
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount,
}: TodoFilterProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-orange-100">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f.value
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-gray-500 hover:text-orange-500 hover:bg-orange-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
