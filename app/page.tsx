import AddTodo from "@/components/AddTodo";
import TodoList from "@/components/TodoList";
import TodoFilter from "@/components/TodoFilter";

/**
 * Home: TODOアプリのメインページ
 *
 * このページは、Redux Toolkitで管理されているstateを使用する
 * 各コンポーネントの集合体です
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <main className="max-w-3xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📝 TODOアプリ</h1>
          <p className="text-gray-600">Next.js + Redux Toolkit + Tailwind CSS + Vitest + Storybook</p>
        </div>

        {/* TODOアプリのメインコンテナ */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
          {/* 
            AddTodo: 新しいTODOを追加するコンポーネント
            - useAppDispatch でactionsをdispatch
            - addTodo actionを使用
          */}
          <AddTodo />

          {/* 
            TodoFilter: フィルターの切り替えコンポーネント
            - useAppSelector でstateから現在のfilterを取得
            - setFilter actionでfilterを変更
          */}
          <TodoFilter />

          {/* 
            TodoList: TODOリストを表示するコンポーネント
            - useAppSelector でstateからtodosとfilterを取得
            - フィルタリングロジックを実装
            - 各TodoItemにtoggleTodo, deleteTodo, editTodo actionをdispatch
          */}
          <TodoList />
        </div>
      </main>
    </div>
  );
}
