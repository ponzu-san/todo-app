/**
 * Reactコンポーネントのテスト
 *
 * このファイルでは、AddTodoコンポーネントをテストします。
 * React Testing Libraryを使用して、ユーザーの視点からコンポーネントをテストします。
 */

import { describe, test, expect, vi, beforeEach } from "vitest";

/**
 * React Testing Libraryの主要な関数
 *
 * render: コンポーネントをテスト環境でレンダリング
 * screen: レンダリングされたコンポーネントからDOM要素を取得
 * cleanup: テスト後のクリーンアップ（自動実行されるため通常は不要）
 */
import { render, screen } from "@testing-library/react";

/**
 * userEvent: ユーザーの操作をシミュレート
 * fireEventよりも実際のユーザー操作に近い動作をします
 */
import userEvent from "@testing-library/user-event";

/**
 * Reduxのテストユーティリティ
 */
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "@/lib/redux/todoSlice";

// テスト対象のコンポーネント
import AddTodo from "./AddTodo";

/**
 * テスト用のRedux Storeを作成するヘルパー関数
 *
 * テストごとに新しいstoreを作成することで、
 * テスト間の独立性を保ちます
 */
function createTestStore() {
  return configureStore({
    reducer: {
      todos: todoReducer,
    },
  });
}

/**
 * コンポーネントをRedux Providerでラップしてレンダリングするヘルパー関数
 *
 * Reduxを使用するコンポーネントは、必ずProviderでラップする必要があります
 */
function renderWithProvider(component: React.ReactElement) {
  const store = createTestStore();

  return {
    // render関数の戻り値をそのまま返す
    ...render(<Provider store={store}>{component}</Provider>),
    // storeも返すことで、テスト内でstateを確認できるようにする
    store,
  };
}

describe("AddTodo", () => {
  /**
   * beforeEach: 各テストの前に実行
   * ここでは特に処理はありませんが、必要に応じて初期化処理を追加できます
   */
  beforeEach(() => {
    // 必要に応じてモックをリセット
    vi.clearAllMocks();
  });

  /**
   * 基本的なレンダリングのテスト
   */
  test("コンポーネントが正しくレンダリングされる", () => {
    // Arrange & Act: コンポーネントをレンダリング
    renderWithProvider(<AddTodo />);

    /**
     * screen.getByRole(): アクセシビリティのrole属性で要素を取得
     *
     * これはユーザーがどのように要素を認識するかに基づいています
     * 主なrole:
     * - button: ボタン
     * - textbox: テキスト入力
     * - heading: 見出し
     * - link: リンク
     * - checkbox: チェックボックス
     */
    const input = screen.getByRole("textbox");
    const button = screen.getByRole("button", { name: "追加" });

    // Assert: 要素が存在することを確認
    // toBeInTheDocument(): 要素がDOMに存在するか確認
    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  /**
   * placeholder属性のテスト
   */
  test("inputにplaceholderが表示される", () => {
    renderWithProvider(<AddTodo />);

    /**
     * screen.getByPlaceholderText(): placeholder属性で要素を取得
     */
    const input = screen.getByPlaceholderText("新しいTODOを入力...");
    expect(input).toBeInTheDocument();
  });

  /**
   * ユーザーインタラクションのテスト
   */
  test("入力フィールドに文字を入力できる", async () => {
    // userEvent.setup(): userEventのインスタンスを作成
    // 非同期操作を扱うため、async/awaitを使用します
    const user = userEvent.setup();

    renderWithProvider(<AddTodo />);

    // なぜas HTMLInputElementが必要か:
    // screen.getByRole('textbox')はHTMLInputElement型を返すが、
    // そのままではtoHaveValue()マッチャーが使えないため、
    // 型アサーションを使用してHTMLInputElement型にキャストしています。
    const input = screen.getByRole("textbox") as HTMLInputElement;

    // Act: テキストを入力
    // type(): キーボード入力をシミュレート
    await user.type(input, "テストTODO");

    // Assert: 入力値が反映されているか確認
    // toHaveValue(): input要素の値を確認
    expect(input).toHaveValue("テストTODO");
  });

  /**
   * フォーム送信のテスト
   */
  test("フォームを送信するとTODOが追加される", async () => {
    const user = userEvent.setup();

    // コンポーネントをレンダリングし、storeを取得
    const { store } = renderWithProvider(<AddTodo />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const button = screen.getByRole("button", { name: "追加" });

    // Act: テキストを入力してボタンをクリック
    await user.type(input, "新しいTODO");
    await user.click(button);

    // Assert: storeにTODOが追加されたことを確認
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(1);
    expect(state.todos.todos[0].text).toBe("新しいTODO");
    expect(state.todos.todos[0].completed).toBe(false);
    expect(state.todos.todos[0].color).toBe("slate");
  });

  /**
   * フォーム送信後のクリアのテスト
   */
  test("フォーム送信後、入力フィールドがクリアされる", async () => {
    const user = userEvent.setup();

    renderWithProvider(<AddTodo />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const button = screen.getByRole("button", { name: "追加" });

    // Act
    await user.type(input, "新しいTODO");
    await user.click(button);

    // Assert: 入力フィールドが空になっているか確認
    expect(input).toHaveValue("");
  });

  /**
   * エッジケースのテスト: 空文字の送信
   */
  test("空文字のTODOは追加されない", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProvider(<AddTodo />);

    const button = screen.getByRole("button", { name: "追加" });

    // Act: 何も入力せずにボタンをクリック
    await user.click(button);

    // Assert: storeにTODOが追加されていないことを確認
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(0);
  });

  /**
   * エッジケースのテスト: 空白文字のみの送信
   */
  test("空白文字のみのTODOは追加されない", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProvider(<AddTodo />);

    const input = screen.getByRole("textbox");
    const button = screen.getByRole("button", { name: "追加" });

    // Act: 空白文字のみを入力
    await user.type(input, "   ");
    await user.click(button);

    // Assert
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(0);
  });

  /**
   * Enterキーでの送信テスト
   */
  test("Enterキーを押してもフォームが送信される", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProvider(<AddTodo />);

    const input = screen.getByRole("textbox");

    // Act: テキストを入力してEnterキーを押す
    await user.type(input, "新しいTODO");

    /**
     * keyboard(): キーボードイベントをシミュレート
     * {Enter}: Enterキーを押す
     */
    await user.keyboard("{Enter}");

    // Assert
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(1);
    expect(state.todos.todos[0].text).toBe("新しいTODO");
    expect(state.todos.todos[0].color).toBe("slate");
  });

  /**
   * 複数のTODO追加テスト
   */
  test("複数のTODOを連続して追加できる", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProvider(<AddTodo />);

    const input = screen.getByRole("textbox");
    const button = screen.getByRole("button", { name: "追加" });

    // Act: 3つのTODOを追加
    await user.type(input, "TODO 1");
    await user.click(button);

    await user.type(input, "TODO 2");
    await user.click(button);

    await user.type(input, "TODO 3");
    await user.click(button);

    // Assert
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(3);
    expect(state.todos.todos[0].text).toBe("TODO 1");
    expect(state.todos.todos[1].text).toBe("TODO 2");
    expect(state.todos.todos[2].text).toBe("TODO 3");
  });

  /**
   * スナップショットテスト
   *
   * コンポーネントの出力が予期せず変更されていないか確認します
   */
  test("コンポーネントのスナップショットが一致する", () => {
    const { container } = renderWithProvider(<AddTodo />);

    /**
     * toMatchSnapshot(): 初回実行時にスナップショットを作成し、
     * 以降の実行では前回のスナップショットと比較します
     *
     * スナップショットが意図的に変更された場合は、
     * `npm test -- -u` でスナップショットを更新できます
     */
    expect(container).toMatchSnapshot();
  });

  /**
   * 前後に空文字が入力された際、空文字が削除されているか確認
   */
  test("前後に空文字が入力された際、空文字が削除されているか確認", async () => {
    const user = userEvent.setup();

    // storeを取得できるようにする
    const { store } = renderWithProvider(<AddTodo />); // ← これが必要
    const input = screen.getByRole("textbox");
    const button = screen.getByRole("button", { name: "追加" });

    // Act: 前後に空白がある文字列を入力
    await user.type(input, "  空文字 ");
    await user.click(button);

    // Assert: storeに追加されたTODOを確認
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(1);
    expect(state.todos.todos[0].text).toBe("空文字"); // trim()されて前後の空白が削除されている
    expect(state.todos.todos[0].color).toBe("slate");

    // 入力フィールドは送信後に空になっている
    expect(input).toHaveValue("");
  });
});

/**
 * テストのベストプラクティス:
 *
 * 1. AAA パターン (Arrange-Act-Assert)
 *    - Arrange: テストの準備
 *    - Act: テスト対象の実行
 *    - Assert: 結果の検証
 *
 * 2. ユーザーの視点でテスト
 *    - IDやクラス名ではなく、roleやテキストで要素を取得
 *    - 実際のユーザー操作に近い方法でテスト
 *
 * 3. テストの独立性
 *    - 各テストは他のテストに依存しない
 *    - beforeEachで初期状態をリセット
 *
 * 4. 明確なテスト名
 *    - 何をテストしているか一目でわかる名前
 *    - 失敗時に原因を特定しやすい
 *
 * 5. エッジケースもテスト
 *    - 正常系だけでなく、異常系もテスト
 *    - 境界値のテスト
 */
