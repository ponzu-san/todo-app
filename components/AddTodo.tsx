"use client";

import { useState } from "react";
import { useAppDispatch } from "@/lib/redux/hooks";
import { addTodo } from "@/lib/redux/todoSlice";

/**
 * AddTodo: 新しいTODOを追加するコンポーネント
 * Redux Toolkitを使った基本的なフォーム処理の例
 */
export default function AddTodo() {
  const [text, setText] = useState("");

  /**
   * useAppDispatch: 型付きのdispatch hook
   * actionsをstoreにdispatchするために使用します
   */
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = text.trim();

    if (trimmedText) {
      /**
       * dispatch(addTodo(trimmedText))を実行することで：
       * 1. addTodo action creatorがactionオブジェクトを生成
       * 2. そのactionがstoreにdispatchされる
       * 3. todoSliceのreducerが実行され、stateが更新される
       * 4. stateが更新されると、useAppSelectorを使っているコンポーネントが再レンダリングされる
       */
      dispatch(addTodo(trimmedText));
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新しいTODOを入力..."
          className="text-gray-800 flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          追加
        </button>
      </div>
    </form>
  );
}
