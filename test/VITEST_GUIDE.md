# Vitest学習ガイド

このガイドでは、Vitestを使用したテストの書き方と実行方法を説明します。

## 📚 目次

1. [Vitestとは](#vitestとは)
2. [テストの実行方法](#テストの実行方法)
3. [基本的なテストの書き方](#基本的なテストの書き方)
4. [Reactコンポーネントのテスト](#reactコンポーネントのテスト)
5. [便利なマッチャー一覧](#便利なマッチャー一覧)
6. [テストのベストプラクティス](#テストのベストプラクティス)

---

## Vitestとは

**Vitest**は、Viteベースの高速なテストフレームワークです。

### 主な特徴

- ⚡ **高速**: Viteの高速なHMRとESM機能を活用
- 🔄 **Jest互換**: JestのAPIとほぼ互換性があり、移行が簡単
- 📦 **設定不要**: Viteの設定を共有できる
- 🎯 **TypeScript対応**: 追加設定なしでTypeScriptをサポート
- 🔍 **Watch Mode**: ファイル変更を検知して自動でテスト実行

---

## テストの実行方法

### 基本コマンド

```bash
# すべてのテストを実行
npm test

# Watchモード（ファイル変更を監視して自動実行）
npm test -- --watch

# UIモードで実行（ブラウザでテスト結果を確認）
npm run test:ui

# カバレッジレポートを生成（初回は@vitest/coverage-v8のインストールが必要）
npm run test:coverage

# 特定のファイルだけテスト
npm test -- todoSlice.test.ts

# 特定のテスト名にマッチするテストだけ実行
npm test -- -t "TODOを追加"
```

### Watchモードのキーボードショートカット

Watchモード中に使えるキー：

- `a` - すべてのテストを再実行
- `f` - 失敗したテストだけ再実行
- `p` - ファイル名でフィルター
- `t` - テスト名でフィルター
- `q` - 終了

---

## 基本的なテストの書き方

### テストの構造

```typescript
import { describe, test, expect } from 'vitest';

// テストグループを作成
describe('機能名', () => {
  // 個別のテストケース
  test('テストの説明', () => {
    // Arrange（準備）: テストに必要なデータを準備
    const input = 5;
    
    // Act（実行）: テスト対象の関数を実行
    const result = input * 2;
    
    // Assert（検証）: 期待される結果と実際の結果を比較
    expect(result).toBe(10);
  });
});
```

### describe と test/it

- **describe**: 関連するテストをグループ化
- **test / it**: 個別のテストケース（どちらも同じ機能）

```typescript
describe('計算機能', () => {
  describe('足し算', () => {
    test('正の数の足し算', () => {
      expect(1 + 1).toBe(2);
    });
    
    test('負の数の足し算', () => {
      expect(-1 + -1).toBe(-2);
    });
  });
});
```

### beforeEach / afterEach

各テストの前後に実行される処理を定義できます。

```typescript
describe('データベーステスト', () => {
  let database;
  
  // 各テストの前に実行
  beforeEach(() => {
    database = createDatabase();
  });
  
  // 各テストの後に実行
  afterEach(() => {
    database.clear();
  });
  
  test('データを追加', () => {
    database.add('test');
    expect(database.length).toBe(1);
  });
});
```

---

## Reactコンポーネントのテスト

### 基本的なレンダリングテスト

```typescript
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import MyComponent from './MyComponent';

test('コンポーネントがレンダリングされる', () => {
  render(<MyComponent />);
  
  // テキストで要素を取得
  const element = screen.getByText('Hello World');
  expect(element).toBeInTheDocument();
});
```

### ユーザー操作のテスト

```typescript
import userEvent from '@testing-library/user-event';

test('ボタンをクリックできる', async () => {
  const user = userEvent.setup();
  render(<MyButton />);
  
  const button = screen.getByRole('button');
  await user.click(button);
  
  // クリック後の状態を確認
  expect(screen.getByText('Clicked!')).toBeInTheDocument();
});
```

### 要素の取得方法

```typescript
// 優先度の高い順（アクセシビリティを重視）

// 1. role で取得（最も推奨）
screen.getByRole('button', { name: '送信' });

// 2. label のテキストで取得
screen.getByLabelText('ユーザー名');

// 3. placeholder で取得
screen.getByPlaceholderText('メールアドレスを入力');

// 4. 表示テキストで取得
screen.getByText('こんにちは');

// 5. alt テキストで取得（画像など）
screen.getByAltText('プロフィール画像');

// ⚠️ 非推奨（できるだけ使わない）
screen.getByTestId('custom-element'); // テストIDでの取得
```

### クエリの種類

- **getBy**: 要素が見つからない場合エラー
- **queryBy**: 要素が見つからない場合 null を返す（存在しないことを確認する時に使用）
- **findBy**: 非同期で要素を検索（Promiseを返す）

```typescript
// 要素が存在することを確認
expect(screen.getByText('Hello')).toBeInTheDocument();

// 要素が存在しないことを確認
expect(screen.queryByText('Goodbye')).not.toBeInTheDocument();

// 非同期に表示される要素を待つ
const element = await screen.findByText('Loaded!');
expect(element).toBeInTheDocument();
```

---

## 便利なマッチャー一覧

### 基本的なマッチャー

```typescript
// 値の比較
expect(value).toBe(5);                    // ===で比較（プリミティブ値）
expect(value).toEqual({ a: 1, b: 2 });    // 深い比較（オブジェクト・配列）
expect(value).not.toBe(3);                // 否定

// 真偽値
expect(value).toBeTruthy();               // 真と評価される
expect(value).toBeFalsy();                // 偽と評価される
expect(value).toBeDefined();              // undefined でない
expect(value).toBeUndefined();            // undefined
expect(value).toBeNull();                 // null

// 数値
expect(value).toBeGreaterThan(5);         // 5より大きい
expect(value).toBeGreaterThanOrEqual(5);  // 5以上
expect(value).toBeLessThan(10);           // 10未満
expect(value).toBeLessThanOrEqual(10);    // 10以下
expect(value).toBeCloseTo(0.3);           // 浮動小数点の比較

// 文字列
expect(text).toContain('hello');          // 部分文字列を含む
expect(text).toMatch(/^hello/);           // 正規表現にマッチ

// 配列
expect(array).toHaveLength(3);            // 配列の長さ
expect(array).toContain('item');          // 要素を含む
expect(array).toContainEqual({ a: 1 });   // オブジェクトを含む

// オブジェクト
expect(obj).toHaveProperty('name');       // プロパティを持つ
expect(obj).toMatchObject({ a: 1 });      // 部分的にマッチ

// 型チェック
expect(value).toBeTypeOf('string');       // 型の確認
expect(value).toBeInstanceOf(Date);       // インスタンスの確認
```

### DOM関連のマッチャー（@testing-library/jest-dom）

```typescript
// 要素の存在
expect(element).toBeInTheDocument();      // DOMに存在する
expect(element).toBeVisible();            // 表示されている
expect(element).toBeEmptyDOMElement();    // 空の要素

// 属性
expect(element).toHaveAttribute('type', 'text');
expect(element).toHaveClass('active');
expect(element).toHaveStyle({ color: 'red' });

// フォーム
expect(input).toHaveValue('text');        // inputの値
expect(input).toBeDisabled();             // 無効化されている
expect(input).toBeEnabled();              // 有効
expect(checkbox).toBeChecked();           // チェックされている

// テキスト
expect(element).toHaveTextContent('Hello');
expect(element).toContainHTML('<span>Hello</span>');

// フォーカス
expect(element).toHaveFocus();            // フォーカスされている
```

### 関数・モック関連

```typescript
const mockFn = vi.fn();

// 関数が呼ばれたか
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledTimes(2);
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
expect(mockFn).toHaveBeenLastCalledWith('arg');

// 戻り値の設定
mockFn.mockReturnValue(42);
mockFn.mockResolvedValue('async result');
mockFn.mockRejectedValue(new Error('error'));
```

---

## テストのベストプラクティス

### 1. AAAパターンを使う

```typescript
test('TODOを追加する', () => {
  // Arrange（準備）
  const todoText = 'テストTODO';
  
  // Act（実行）
  const result = addTodo(todoText);
  
  // Assert（検証）
  expect(result.text).toBe(todoText);
});
```

### 2. 明確なテスト名を付ける

```typescript
// ❌ 悪い例
test('test1', () => { ... });

// ✅ 良い例
test('空文字のTODOは追加されない', () => { ... });
```

### 3. 1つのテストで1つのことをテスト

```typescript
// ❌ 悪い例：複数のことをテストしている
test('TODOの機能', () => {
  expect(addTodo('test')).toBeDefined();
  expect(toggleTodo(1)).toBeDefined();
  expect(deleteTodo(1)).toBeDefined();
});

// ✅ 良い例：それぞれ個別にテスト
test('TODOを追加できる', () => { ... });
test('TODOを完了にできる', () => { ... });
test('TODOを削除できる', () => { ... });
```

### 4. 実装の詳細ではなく、動作をテスト

```typescript
// ❌ 悪い例：実装の詳細（クラス名）に依存
const element = container.querySelector('.todo-item');

// ✅ 良い例：ユーザーが見る内容でテスト
const element = screen.getByText('買い物');
```

### 5. テストの独立性を保つ

```typescript
// ✅ 各テストでstateをリセット
describe('TODOアプリ', () => {
  beforeEach(() => {
    // 毎回クリーンな状態から開始
    store = createTestStore();
  });
  
  test('テスト1', () => { ... });
  test('テスト2', () => { ... });
});
```

### 6. エッジケースもテストする

```typescript
describe('入力検証', () => {
  test('正常な入力', () => { ... });
  test('空文字', () => { ... });
  test('空白のみ', () => { ... });
  test('非常に長い文字列', () => { ... });
  test('特殊文字', () => { ... });
});
```

---

## 🎓 学習の進め方

1. **既存のテストを読む**
   - `lib/redux/todoSlice.test.ts` - Reduxのテスト
   - `components/AddTodo.test.tsx` - Reactコンポーネントのテスト

2. **テストを実行してみる**
   ```bash
   npm test
   ```

3. **テストを修正してみる**
   - わざとテストを失敗させる
   - エラーメッセージを読む

4. **新しいテストを書く**
   - 他のコンポーネントのテストを追加
   - エッジケースを追加

5. **カバレッジを確認**
   ```bash
   npm run test:coverage
   ```

---

## 📖 参考リンク

- [Vitest公式ドキュメント](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Libraryのクエリの優先順位](https://testing-library.com/docs/queries/about#priority)

---

Happy Testing! 🎉
