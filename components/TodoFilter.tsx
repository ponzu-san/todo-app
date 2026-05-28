'use client';

import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { setFilter } from '@/lib/redux/todoSlice';

/**
 * TodoFilter: TODOのフィルター（全て/進行中/完了）を切り替えるコンポーネント
 * Redux Toolkitのstateを読み取り、actionをdispatchする例
 */
export default function TodoFilter() {
  const dispatch = useAppDispatch();

  /**
   * useAppSelector: Redux storeからstateを取得するhook
   * stateが更新されると、このコンポーネントが自動的に再レンダリングされます
   */
  const currentFilter = useAppSelector((state) => state.todos.filter);

  const filters: Array<{ value: 'all' | 'active' | 'completed'; label: string }> = [
    { value: 'all', label: 'すべて' },
    { value: 'active', label: '進行中' },
    { value: 'completed', label: '完了' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => dispatch(setFilter(filter.value))}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilter === filter.value
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
