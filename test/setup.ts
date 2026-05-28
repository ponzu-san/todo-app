/**
 * Vitestテストセットアップファイル
 * 
 * このファイルは、すべてのテストが実行される前に一度だけ実行されます。
 * グローバルな設定、モックの初期化、テストユーティリティのインポートなどを行います。
 */

// Testing Libraryのカスタムマッチャーをインポート
// これにより、toBeInTheDocument() などのDOMマッチャーが使用可能になります
import '@testing-library/jest-dom/vitest';

/**
 * カスタムマッチャーの例：
 * 
 * expect(element).toBeInTheDocument() - 要素がDOMに存在するか
 * expect(element).toBeVisible() - 要素が表示されているか
 * expect(element).toBeDisabled() - 要素が無効化されているか
 * expect(element).toHaveTextContent('text') - 要素が特定のテキストを含むか
 * expect(element).toHaveClass('className') - 要素が特定のクラスを持つか
 * expect(element).toHaveValue('value') - input要素が特定の値を持つか
 */

/**
 * グローバルなモックやスタブをここで設定できます
 * 例：
 */

// Next.jsのuseRouterをモック（必要に応じて）
// vi.mock('next/navigation', () => ({
//   useRouter: () => ({
//     push: vi.fn(),
//     replace: vi.fn(),
//     prefetch: vi.fn(),
//   }),
//   usePathname: () => '/',
// }));

/**
 * グローバルなテスト前後の処理
 */

// 各テストの前に実行
// beforeEach(() => {
//   console.log('テスト開始');
// });

// 各テストの後に実行
// afterEach(() => {
//   console.log('テスト終了');
// });

// すべてのテストの前に一度だけ実行
// beforeAll(() => {
//   console.log('テストスイート開始');
// });

// すべてのテストの後に一度だけ実行
// afterAll(() => {
//   console.log('テストスイート終了');
// });
