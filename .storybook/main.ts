/**
 * Storybook メイン設定
 *
 * ストーリーファイルの場所、アドオン、フレームワークなどを定義します。
 * 公式: https://storybook.js.org/docs/configure
 */
import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  // ストーリーファイルの検索パターン
  // - components 配下: このプロジェクトの UI コンポーネント
  // - stories 配下: 学習用の MDX ドキュメントなど
  stories: [
    "../stories/**/*.mdx",
    "../components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],

  // アドオン一覧
  addons: [
    "@chromatic-com/storybook", // Chromatic 連携（ビジュアルリグレッション）
    "@storybook/addon-vitest", // Vitest でストーリーをテスト
    "@storybook/addon-a11y", // アクセシビリティチェック
    "@storybook/addon-docs", // 自動ドキュメント（Docs タブ）
    "@storybook/addon-mcp", // MCP 連携
  ],

  // Next.js + Vite 用フレームワーク（App Router プロジェクト向け）
  framework: "@storybook/nextjs-vite",

  // public フォルダを静的ファイルとして配信
  staticDirs: ["../public"],
};

export default config;
