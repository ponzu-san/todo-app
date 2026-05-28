'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import TodoItem from './TodoItem';
import { reorderTodo, type Todo } from '@/lib/redux/todoSlice';

/**
 * TodoList: TODOリストを表示するコンポーネント
 * Redux Toolkitのstateを使った条件付きレンダリングの例
 */
export default function TodoList() {
  const dispatch = useAppDispatch();
  const [draggedTodoId, setDraggedTodoId] = useState<number | null>(null);
  const [dragOverTodoId, setDragOverTodoId] = useState<number | null>(null);

  /**
   * useAppSelectorでstateから必要なデータを取得
   * ここでは、todosの配列とfilter設定を取得しています
   */
  const todos = useAppSelector((state) => state.todos.todos);
  const filter = useAppSelector((state) => state.todos.filter);

  /**
   * フィルター設定に基づいてTODOをフィルタリング
   * これは通常のJavaScriptのロジックです
   * Redux Toolkitは状態管理を担当し、表示ロジックはコンポーネント内で実装します
   */
  const filteredTodos = todos.filter((todo: Todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'の場合はすべて表示
  });

  // 統計情報を計算
  const totalCount = todos.length;
  const activeCount = todos.filter((todo: Todo) => !todo.completed).length;
  const completedCount = todos.filter((todo: Todo) => todo.completed).length;

  const handleDragStart = (id: number) => {
    setDraggedTodoId(id);
  };

  const handleDragOver = (id: number, e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    if (dragOverTodoId !== id) {
      setDragOverTodoId(id);
    }
  };

  const handleDrop = (targetId: number) => {
    if (draggedTodoId === null) return;
    dispatch(reorderTodo({ draggedId: draggedTodoId, targetId }));
    setDraggedTodoId(null);
    setDragOverTodoId(null);
  };

  const handleDragEnd = () => {
    setDraggedTodoId(null);
    setDragOverTodoId(null);
  };

  return (
    <div>
      {/* 統計情報 */}
      <div className="mb-4 text-sm text-gray-600">
        <p>
          全体: {totalCount}件 | 進行中: {activeCount}件 | 完了: {completedCount}件
        </p>
      </div>

      {/* TODOリスト */}
      {filteredTodos.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          {filter === 'all' && 'TODOがありません。上のフォームから追加してください。'}
          {filter === 'active' && '進行中のTODOはありません。'}
          {filter === 'completed' && '完了したTODOはありません。'}
        </div>
      ) : (
        <ul className="space-y-3">
          {/**
           * 配列をmapして各TODOを表示
           * TodoItemコンポーネントにtodoを渡すことで、
           * 各アイテムが独立して動作します
           */}
          {filteredTodos.map((todo: Todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              isDragging={draggedTodoId === todo.id}
              isDragOver={dragOverTodoId === todo.id}
              onDragStart={() => handleDragStart(todo.id)}
              onDragOver={(e) => handleDragOver(todo.id, e)}
              onDrop={() => handleDrop(todo.id)}
              onDragEnd={handleDragEnd}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
