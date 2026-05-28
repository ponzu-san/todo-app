import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// TODOアイテムの型定義
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
  color: TodoColor;
}

export const TODO_COLORS = ["slate", "pink", "blue", "green", "yellow"] as const;
export type TodoColor = (typeof TODO_COLORS)[number];

// stateの型定義
interface TodoState {
  todos: Todo[];
  filter: "all" | "active" | "completed";
}

// 初期状態
const initialState: TodoState = {
  todos: [],
  filter: "all",
};

/**
 * Redux Toolkitの「createSlice」は、reducerとactionsを一度に作成できる便利な関数です
 * 従来のReduxでは、action types、action creators、reducersを別々に定義する必要がありましたが
 * createSliceを使うことで、これらをまとめて簡潔に定義できます
 */
const todoSlice = createSlice({
  // スライスの名前（action typeの接頭辞になります）
  name: "todos",

  // 初期状態
  initialState,

  // reducers: stateを更新する関数の集まり
  // 各関数は自動的にaction creatorになります
  reducers: {
    /**
     * TODOを追加するアクション
     * PayloadAction<string>は、アクションのpayloadがstring型であることを示します
     */
    addTodo: (state, action: PayloadAction<string>) => {
      const now = Date.now();
      // Redux Toolkitは「Immer」というライブラリを内部で使用しているため
      // stateを直接変更するような書き方ができます（実際には不変更新されます）
      const newTodo: Todo = {
        id: Date.now(), // 簡易的なID生成（本番環境ではuuidなどを使用推奨）
        text: action.payload,
        completed: false,
        createdAt: now,
        color: "slate",
      };
      state.todos.push(newTodo);
    },

    /**
     * TODOの完了状態を切り替えるアクション
     */
    toggleTodo: (state, action: PayloadAction<number>) => {
      // IDに一致するTODOを検索
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        // 完了状態を反転
        todo.completed = !todo.completed;
      }
    },

    /**
     * TODOを削除するアクション
     */
    deleteTodo: (state, action: PayloadAction<number>) => {
      // IDに一致しないTODOだけを残す（フィルタリング）
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },

    /**
     * フィルターを設定するアクション
     */
    setFilter: (state, action: PayloadAction<"all" | "active" | "completed">) => {
      state.filter = action.payload;
    },

    /**
     * TODOのテキストを編集するアクション
     */
    editTodo: (state, action: PayloadAction<{ id: number; text: string; color: TodoColor }>) => {
      const todo = state.todos.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
        todo.color = action.payload.color;
      }
    },

    /**
     * TODOの順番を入れ替えるアクション（ドラッグ&ドロップ用）
     */
    reorderTodo: (state, action: PayloadAction<{ draggedId: number; targetId: number }>) => {
      const { draggedId, targetId } = action.payload;
      const fromIndex = state.todos.findIndex(todo => todo.id === draggedId);
      const toIndex = state.todos.findIndex(todo => todo.id === targetId);

      // 対象が存在しない、または同じ位置なら何もしない
      if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
        return;
      }

      // 配列から一度取り出し、目的の位置へ挿入
      const [draggedTodo] = state.todos.splice(fromIndex, 1);
      state.todos.splice(toIndex, 0, draggedTodo);
    },
  },
});

// action creatorsをエクスポート
// これらは自動的に生成されます
export const { addTodo, toggleTodo, deleteTodo, setFilter, editTodo, reorderTodo } = todoSlice.actions;

// reducerをエクスポート（storeで使用します）
export default todoSlice.reducer;
