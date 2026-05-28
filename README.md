# Redux Toolkit TODO App

Next.js + Redux Toolkitで作成したTODOアプリケーションです。Redux Toolkitの学習用として、詳しいコメントを付けています。

## 🚀 機能

- ✅ TODOの追加
- ✅ TODOの完了/未完了切り替え
- ✅ TODOの編集
- ✅ TODOの削除
- ✅ フィルター機能（すべて/進行中/完了）
- ✅ 統計情報の表示

## 📚 学習ポイント

このプロジェクトでは、Redux ToolkitとVitestの以下の機能を学ぶことができます：

### Redux Toolkit

#### 1. createSlice
`lib/redux/todoSlice.ts`で使用しています。

- reducerとaction creatorsを一度に定義
- 従来のReduxより大幅にコードが簡潔に
- Immerが統合されているため、直接stateを変更するような書き方が可能

```typescript
const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(newTodo); // 直接変更できる！
    },
  },
});
```

#### 2. configureStore
`lib/redux/store.ts`で使用しています。

- Redux DevToolsが自動で有効化
- redux-thunkなどのミドルウェアが自動設定
- 開発時の便利な警告機能

```typescript
export const makeStore = () => {
  return configureStore({
    reducer: {
      todos: todoReducer,
    },
  });
};
```

#### 3. 型付きHooks
`lib/redux/hooks.ts`で定義しています。

- TypeScriptの型推論が効く
- `useAppDispatch`と`useAppSelector`を使用

```typescript
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

#### 4. Next.js App Routerとの統合
`lib/redux/StoreProvider.tsx`と`app/layout.tsx`で実装しています。

- 'use client'ディレクティブの使用
- useRefでstoreの参照を保持
- Providerでアプリ全体をラップ

### Vitest & テスト

#### 1. Redux Sliceのユニットテスト
`lib/redux/todoSlice.test.ts`で実装しています。

- describe/test/expectの基本構文
- reducerとactionsのテスト方法
- beforeEachでの初期化パターン
- AAAパターン（Arrange-Act-Assert）

```typescript
test('TODOを追加する', () => {
  // Arrange: 準備
  const todoText = 'テストTODO';
  
  // Act: 実行
  const newState = todoReducer(initialState, addTodo(todoText));
  
  // Assert: 検証
  expect(newState.todos).toHaveLength(1);
});
```

#### 2. Reactコンポーネントのテスト
`components/AddTodo.test.tsx`で実装しています。

- React Testing Libraryの使い方
- userEventでのユーザー操作シミュレーション
- screen.getByRoleなどのクエリメソッド
- Reduxと統合したコンポーネントのテスト

```typescript
test('フォームを送信するとTODOが追加される', async () => {
  const user = userEvent.setup();
  const { store } = renderWithProvider(<AddTodo />);
  
  await user.type(screen.getByRole('textbox'), '新しいTODO');
  await user.click(screen.getByRole('button', { name: '追加' }));
  
  expect(store.getState().todos.todos).toHaveLength(1);
});
```

#### 3. テスト設定
`vitest.config.ts`と`test/setup.ts`で設定しています。

- Vitestの環境設定（jsdom）
- カバレッジの設定
- グローバルマッチャーの設定
- Next.jsとの統合

## 📁 プロジェクト構造

```
todo-app/
├── app/
│   ├── layout.tsx          # ルートレイアウト（StoreProviderを配置）
│   └── page.tsx            # メインページ
├── .storybook/             # Storybook設定
├── components/
│   ├── AddTodo.tsx         # TODO追加フォーム
│   ├── AddTodo.test.tsx    # AddTodoのテスト
│   ├── AddTodo.stories.tsx # AddTodoのStorybookストーリー
│   ├── TodoList.tsx        # TODOリスト表示
│   ├── TodoItem.tsx        # 個別のTODOアイテム
│   └── TodoFilter.tsx      # フィルター切り替え
├── lib/
│   └── redux/
│       ├── todoSlice.ts    # Slice定義（reducers + actions）
│       ├── todoSlice.test.ts # todoSliceのテスト
│       ├── store.ts        # Store設定
│       ├── hooks.ts        # 型付きhooks
│       └── StoreProvider.tsx # Providerコンポーネント
├── stories/
│   └── Introduction.mdx    # Storybookトップページ
└── test/
    ├── setup.ts            # テストセットアップファイル
    ├── VITEST_GUIDE.md     # Vitest学習ガイド
    └── STORYBOOK_GUIDE.md  # Storybook学習ガイド
```

## 🛠️ 使用技術

- **Next.js 14+** - Reactフレームワーク（App Router）
- **Redux Toolkit** - 状態管理ライブラリ
- **React-Redux** - React用のReduxバインディング
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Vitest** - テストフレームワーク
- **React Testing Library** - Reactコンポーネントのテスト
- **Storybook** - UIコンポーネントのカタログ・単体表示

## 🏃‍♂️ 実行方法

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### テストの実行

```bash
# すべてのテストを実行
npm test

# Watchモード（ファイル変更を監視）
npm test -- --watch

# UIモードでテストを実行
npm run test:ui

# カバレッジレポートを生成
npm run test:coverage

# StorybookのストーリーをVitestで実行（Playwrightが必要）
npm run test:storybook
```

### Storybook（UIコンポーネントの確認）

```bash
# 開発サーバー起動（http://localhost:6006）
npm run storybook

# 静的ビルド
npm run build-storybook
```

詳細は [test/STORYBOOK_GUIDE.md](test/STORYBOOK_GUIDE.md) を参照してください。

### ビルド

```bash
npm run build
```

### 本番環境で実行

```bash
npm start
```

## 💡 コードの読み方

### ステップ1: Redux Toolkitの設定を理解する

1. `lib/redux/todoSlice.ts` - Sliceの定義方法
2. `lib/redux/store.ts` - Storeの設定方法
3. `lib/redux/hooks.ts` - 型付きHooksの定義
4. `lib/redux/StoreProvider.tsx` - Providerの実装

### ステップ2: コンポーネントでの使い方を理解する

1. `components/AddTodo.tsx` - useAppDispatchでactionをdispatch
2. `components/TodoList.tsx` - useAppSelectorでstateを取得
3. `components/TodoItem.tsx` - 複数のactionsの使用例
4. `components/TodoFilter.tsx` - state取得とaction dispatchの組み合わせ

### ステップ3: Next.jsとの統合を理解する

1. `app/layout.tsx` - StoreProviderの配置
2. `app/page.tsx` - 全体の構成

### ステップ4: Vitestでのテストを理解する

1. `test/VITEST_GUIDE.md` - Vitestの基本的な使い方
2. `lib/redux/todoSlice.test.ts` - Redux Sliceのテスト方法
3. `components/AddTodo.test.tsx` - Reactコンポーネントのテスト方法
4. `test/setup.ts` - テスト環境のセットアップ

### ステップ5: StorybookでUIを確認する

1. `test/STORYBOOK_GUIDE.md` - Storybookの基本的な使い方
2. `components/*.stories.tsx` - 各コンポーネントのストーリー定義
3. `.storybook/withReduxProvider.tsx` - Redux用デコレータ

## 📖 学習リソース

### Redux Toolkit
- [Redux Toolkit公式ドキュメント](https://redux-toolkit.js.org/)
- [Redux Toolkit チュートリアル](https://redux-toolkit.js.org/tutorials/overview)

### Next.js
- [Next.js公式ドキュメント](https://nextjs.org/docs)

### Vitest
- [Vitest公式ドキュメント](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [test/VITEST_GUIDE.md](test/VITEST_GUIDE.md) - このプロジェクト内のVitest学習ガイド

### Storybook
- [Storybook公式ドキュメント](https://storybook.js.org/docs)
- [test/STORYBOOK_GUIDE.md](test/STORYBOOK_GUIDE.md) - このプロジェクト内のStorybook学習ガイド

## 📝 各ファイルの詳細な説明

すべてのファイルには、学習用の詳しいコメントが付けられています。特に以下のポイントに注目してください：

- **createSlice**: reducerとactionsを一度に定義する方法
- **Immer統合**: stateを直接変更するような書き方ができる理由
- **型安全性**: TypeScriptでRedux Toolkitを使う方法
- **useAppDispatch**: actionsをどのようにdispatchするか
- **useAppSelector**: stateからどのようにデータを取得するか

## 🎯 練習課題

このアプリを使って、以下の機能を追加してみましょう：

1. TODOの優先度設定機能
2. TODOのカテゴリ分け機能
3. LocalStorageへの保存機能
4. TODOの並び替え機能
5. 期限の設定機能

これらを実装することで、Redux Toolkitの理解がさらに深まります！

## 📄 ライセンス

MIT
