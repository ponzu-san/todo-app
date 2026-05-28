"use client";

import { useState } from "react";
import { useAppDispatch } from "@/lib/redux/hooks";
import { toggleTodo, deleteTodo, editTodo, TODO_COLORS, type TodoColor } from "@/lib/redux/todoSlice";
import type { Todo } from "@/lib/redux/todoSlice";
import { formatTodoDate } from "@/lib/formatTodoDate";

interface TodoItemProps {
  todo: Todo;
  isDragging?: boolean;
  isDragOver?: boolean;
  onDragStart?: () => void;
  onDragOver?: (e: React.DragEvent<HTMLLIElement>) => void;
  onDrop?: () => void;
  onDragEnd?: () => void;
}

/**
 * TodoItem: 個々のTODOアイテムを表示するコンポーネント
 * Redux Toolkitでの複数のactionsの使用例
 */
export default function TodoItem({ todo, isDragging = false, isDragOver = false, onDragStart, onDragOver, onDrop, onDragEnd }: TodoItemProps) {
  const dispatch = useAppDispatch();

  // 編集モードの状態管理
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editColor, setEditColor] = useState<TodoColor>(todo.color);
  const [originalColor, setOriginalColor] = useState<TodoColor>(todo.color);

  const colorClassByColor: Record<TodoColor, string> = {
    slate: "bg-slate-50 border-l-slate-200",
    pink: "bg-pink-50 border-l-pink-200",
    blue: "bg-sky-50 border-l-sky-200",
    green: "bg-emerald-50 border-l-emerald-200",
    yellow: "bg-amber-50 border-l-amber-200",
  };

  /**
   * TODOの完了状態を切り替える
   */
  const handleToggle = () => {
    // toggleTodo actionをdispatch
    dispatch(toggleTodo(todo.id));
  };

  /**
   * TODOを削除する
   */
  const handleDelete = () => {
    // deleteTodo actionをdispatch
    dispatch(deleteTodo(todo.id));
  };

  /**
   * 編集を保存する
   */
  const handleSave = () => {
    if (editText.trim()) {
      // editTodo actionをdispatch（複数のパラメータを持つaction）
      dispatch(editTodo({ id: todo.id, text: editText.trim(), color: editColor }));
      setIsEditing(false);
    }
  };

  /**
   * 編集をキャンセルする
   */
  const handleCancel = () => {
    setEditText(todo.text);
    setEditColor(originalColor);
    dispatch(editTodo({ id: todo.id, text: todo.text, color: originalColor }));
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    setEditText(todo.text);
    setEditColor(todo.color);
    setOriginalColor(todo.color);
    setIsEditing(true);
  };

  const handleColorChange = (color: TodoColor) => {
    setEditColor(color);
    // 色は選択時に即時反映。キャンセル時はoriginalColorへ戻す
    dispatch(editTodo({ id: todo.id, text: todo.text, color }));
  };

  return (
    <li
      draggable={!isEditing}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`flex items-center gap-3 p-4 rounded-lg border border-l-4 transition-shadow ${colorClassByColor[todo.color]} ${
        isDragging ? "opacity-50 shadow-lg border-blue-300" : "shadow-sm border-gray-100 hover:shadow-md"
      } ${isDragOver ? "ring-2 ring-blue-300" : ""}`}
    >
      {/* チェックボックス */}
      <input type="checkbox" checked={todo.completed} onChange={handleToggle} className="w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer" />

      {/* TODOテキスト（編集モードと表示モード） */}
      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <select
            aria-label="TODOカラー"
            value={editColor}
            onChange={e => handleColorChange(e.target.value as TodoColor)}
            className="px-2 py-1 text-sm border text-gray-800 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {TODO_COLORS.map(color => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <>
          <span className={`flex-1 ${todo.completed ? "line-through text-gray-400" : "text-gray-800"}`}>{todo.text}</span>
          <span className="text-sm text-gray-500 shrink-0">{formatTodoDate(todo.createdAt)}</span>
        </>
      )}

      {/* ボタン群 */}
      <div className="flex gap-2">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors">
              保存
            </button>
            <button onClick={handleCancel} className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors">
              キャンセル
            </button>
          </>
        ) : (
          <>
            <button onClick={handleStartEdit} className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors" disabled={todo.completed}>
              編集
            </button>
            <button onClick={handleDelete} className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
              削除
            </button>
          </>
        )}
      </div>
    </li>
  );
}
