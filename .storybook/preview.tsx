/**
 * Storybook プレビュー設定
 *
 * すべてのストーリーに共通で適用される設定です。
 * - グローバル CSS（Tailwind）
 * - レイアウト
 * - コントロール / アクセシビリティ
 */
import type { Preview } from "@storybook/nextjs-vite";
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    // 左サイドバーのストーリー並び順
    options: {
      storySort: {
        order: ["はじめに", "Components", "*"],
      },
    },
    // Controls パネル: props の型に応じた入力 UI
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // ドキュメント（Docs タブ）の見た目
    docs: {
      toc: true,
    },
    // アクセシビリティチェック（a11y アドオン）
    a11y: {
      // 'todo' - 違反を UI に表示のみ
      // 'error' - CI で失敗させる
      // 'off' - チェックしない
      test: "todo",
    },
    // キャンバスの背景（ライト / ダーク切り替え用）
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#f3f4f6" },
        { name: "white", value: "#ffffff" },
        { name: "dark", value: "#171717" },
      ],
    },
  },
  // すべてのストーリーに共通のラッパー（余白など）
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl p-6 font-sans">
        <Story />
      </div>
    ),
  ],
};

export default preview;
