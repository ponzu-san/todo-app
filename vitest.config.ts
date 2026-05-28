import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Vitest設定ファイル
 * 
 * Vitestは、Viteベースの高速なテストフレームワークです。
 * Jestと互換性のあるAPIを持ちながら、より高速に動作します。
 */
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  // プラグイン: Reactのサポートを有効化
  plugins: [react()],
  /**
   * resolve: モジュール解決の設定
   * Next.jsの@エイリアスをテストでも使用できるようにします
   */
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './')
    }
  },
  test: {
    /**
     * coverage: コードカバレッジ（テストのカバー率）の設定
     */
    coverage: {
      // provider: カバレッジを計測するツール
      // 'v8': V8エンジンの組み込みカバレッジ（高速）
      // 'istanbul': より詳細なカバレッジ情報を提供
      provider: 'v8',
      // レポート形式
      reporter: ['text', 'json', 'html'],
      // カバレッジから除外するファイル
      exclude: ['node_modules/', 'test/', '**/*.config.{ts,js}', '**/*.d.ts', '.next/']
    },
    projects: [{
      // 通常のユニット / コンポーネントテスト（npm test で実行）
      extends: true,
      test: {
        name: 'unit',
        /**
         * environment: テスト実行環境の設定
         * - 'jsdom': ブラウザ環境をシミュレート（Reactコンポーネントのテストに必要）
         * - 'node': Node.js環境（ブラウザAPIが不要な場合）
         * - 'happy-dom': jsdomより高速な代替
         */
        environment: 'jsdom',
        /**
         * globals: グローバル変数としてVitest APIを使用可能にする
         * これを有効にすると、describe, test, expect などを
         * インポートせずに使用できます
         */
        globals: true,
        /**
         * setupFiles: 各テストファイルの実行前に実行するセットアップファイル
         * グローバルな設定やモックの初期化などを行います
         */
        setupFiles: './test/setup.ts',
        /**
         * css: CSSのモック設定
         * true: CSSを実際に処理する
         * false: CSSをモックする（高速化）
         */
        css: false,
        /**
         * include: テストファイルとして認識するパターン
         */
        include: ['**/*.{test,spec}.{ts,tsx}', '**/tests/**/*.{ts,tsx}'],
        /**
         * exclude: テストから除外するファイル/ディレクトリ
         */
        exclude: ['node_modules', '.next', 'dist']
      }
    }, {
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});