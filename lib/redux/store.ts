import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './todoSlice';

/**
 * Redux Toolkitの「configureStore」でstoreを作成します
 * 従来のcreateStoreと比べて、以下の機能が自動的に設定されます：
 * - Redux DevTools Extensionの有効化
 * - デフォルトのミドルウェア設定（redux-thunkなど）
 * - 開発時の便利な警告機能
 */
export const makeStore = () => {
  return configureStore({
    // reducer: アプリケーション全体のstateを管理する関数
    // 複数のsliceを組み合わせることができます
    reducer: {
      todos: todoReducer, // todosスライスをstoreに追加
      // 他のスライスがある場合はここに追加します
      // 例: users: usersReducer,
    },
  });
};

// storeの型を推論
export type AppStore = ReturnType<typeof makeStore>;

// RootStateの型: storeの全体的なstateの型
// useSelector フックで使用します
export type RootState = ReturnType<AppStore['getState']>;

// AppDispatchの型: dispatchの型
// useDispatch フックで使用します
export type AppDispatch = AppStore['dispatch'];
