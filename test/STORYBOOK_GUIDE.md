# Storybook 学習ガイド

このガイドでは、この TODO アプリで Storybook を使う方法を説明します。

## Storybook とは

**Storybook** は UI コンポーネントを **単体（isolated）** で開発・確認するためのツールです。

- ページ全体を起動しなくても、ボタンやフォームだけを表示できる
- 同じコンポーネントの「未完了」「完了済み」など、状態ごとの見た目を一覧できる
- デザイナー・他の開発者と UI の状態を共有しやすい

Vitest が **ロジックの正しさ** をテストするのに対し、Storybook は **見た目と操作** の確認に向いています。

---

## コマンド

```bash
# 開発サーバー起動（http://localhost:6006）
npm run storybook

# 静的 HTML としてビルド（デプロイ・共有用）
npm run build-storybook
```

ビルド結果は `storybook-static/` に出力されます。

---

## プロジェクト構成

```
.storybook/
├── main.ts              # ストーリーの場所・アドオン・フレームワーク
├── preview.tsx          # 全ストーリー共通（Tailwind CSS・レイアウト）
└── withReduxProvider.tsx # Redux 用デコレータ

components/
├── AddTodo.tsx
├── AddTodo.stories.tsx  # ← ストーリー定義
├── TodoItem.stories.tsx
└── ...

stories/
└── Introduction.mdx     # トップの説明ページ
```

---

## ストーリーの基本構造

`components/AddTodo.stories.tsx` を例にします。

```tsx
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import AddTodo from "./AddTodo";
import { withReduxProvider } from "../.storybook/withReduxProvider";

// 1. Meta … ファイル全体の設定
const meta = {
  title: "Components/AddTodo",   // サイドバーの表示名
  component: AddTodo,
  decorators: [withReduxProvider()], // Redux でラップ
  tags: ["autodocs"],              // Docs タブを自動生成
} satisfies Meta<typeof AddTodo>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. 個別のストーリー（状態のバリエーション）
export const Default: Story = {};
```

### 用語

| 用語 | 意味 |
|------|------|
| **Story** | コンポーネントの 1 つの表示パターン（例: 未完了の TodoItem） |
| **Meta** | そのファイルの共通設定 |
| **args** | コンポーネントに渡す props（Controls パネルから変更可能） |
| **decorators** | ストーリーをラップする関数（Provider など） |

---

## Redux コンポーネントの表示

`AddTodo` や `TodoFilter` は `useAppDispatch` / `useAppSelector` を使うため、**Provider がないとエラー**になります。

`.storybook/withReduxProvider.tsx` でラップします。

```tsx
// 空の store
decorators: [withReduxProvider()],

// 初期状態を指定（フィルターが「進行中」など）
decorators: [
  withReduxProvider({
    todos: [{ id: 1, text: "サンプル", completed: false }],
    filter: "active",
  }),
],
```

---

## props だけ渡すコンポーネント（TodoItem）

`TodoItem` は `todo` を props で受け取るため、`args` で状態を変えられます。

```tsx
export const 完了済み: Story = {
  args: {
    todo: {
      id: 1,
      text: "Vitest を導入する",
      completed: true,
    },
  },
};
```

Storybook 右下の **Controls** タブから、実行中に値を変更して試せます。

---

## インタラクション（操作の自動テスト）

`AddTodo.stories.tsx` の `入力して追加` では `play` 関数を使っています。

```tsx
import { expect, userEvent, within } from "storybook/test";

export const 入力して追加: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "Storybook から追加");
    await userEvent.click(canvas.getByRole("button", { name: "追加" }));
    await expect(input).toHaveValue("");
  },
};
```

ストーリーを開いたあと、**Interactions** パネルで操作の記録・再生が確認できます。

---

## 新しいストーリーを追加する手順

1. `components/MyComponent.tsx` があることを確認
2. 同じフォルダに `MyComponent.stories.tsx` を作成
3. `title`, `component`, 必要なら `decorators` を設定
4. `export const Default: Story = {}` を追加
5. `npm run storybook` で表示を確認

Redux が必要なら `withReduxProvider()` を `decorators` に追加してください。

---

## Vitest との連携

Storybook 初期化時に `@storybook/addon-vitest` が入っています。

```bash
# ストーリーをブラウザ上で Vitest 実行
npx vitest --project=storybook
```

通常のユニットテスト（`npm test`）とは別プロジェクトとして動きます。

---

## UI の見方

| パネル | 用途 |
|--------|------|
| **Canvas** | コンポーネントの表示 |
| **Docs** | 自動生成ドキュメント（`tags: ['autodocs']`） |
| **Controls** | props / args の変更 |
| **Actions** | イベント（onClick など）のログ |
| **Accessibility** | a11y チェック結果 |

上部ツールバーで **背景色** や **ビューポートサイズ** も切り替えられます。

---

## よくあるつまずき

### 「could not find react-redux context」

→ `decorators` に `withReduxProvider()` が付いているか確認

### Tailwind のスタイルが効かない

→ `.storybook/preview.tsx` で `app/globals.css` を import しているか確認

### ストーリーがサイドバーに出ない

→ ファイル名が `*.stories.tsx` か、`.storybook/main.ts` の `stories` パスに含まれるか確認

---

## 参考リンク

- [Storybook 公式ドキュメント](https://storybook.js.org/docs)
- [Next.js + Storybook](https://storybook.js.org/docs/get-started/frameworks/nextjs-vite)
- [Redux を Storybook で使う](https://storybook.js.org/docs/writing-stories/decorators)

---

Happy Storybooking!
