/**
 * Redux Sliceのユニットテスト
 *
 * このファイルでは、todoSliceのreducerとアクションをテストします。
 * Reduxのロジックは純粋関数なので、テストしやすい構造になっています。
 */

// Vitestのテスト関数をインポート
// describe: テストグループを作成
// test/it: 個別のテストケースを定義
// expect: アサーション（検証）を行う
// beforeEach: 各テストの前に実行する処理
import { describe, test, expect, beforeEach } from "vitest";

// テスト対象のreducerとアクションをインポート
import todoReducer, { addTodo, toggleTodo, deleteTodo, setFilter, editTodo, reorderTodo, Todo } from "./todoSlice";

/**
 * describe: 関連するテストをグループ化します
 * 第1引数: テストグループの説明
 * 第2引数: テストを含む関数
 */
describe("todoSlice", () => {
  /**
   * 初期状態の定義
   * beforeEachで各テストの前にリセットされます
   */
  let initialState: {
    todos: Todo[];
    filter: "all" | "active" | "completed";
  };

  /**
   * beforeEach: 各テストケースの実行前に毎回実行されます
   * テストの独立性を保つため、初期状態をリセットします
   */
  beforeEach(() => {
    initialState = {
      todos: [],
      filter: "all",
    };
  });

  /**
   * test/it: 個別のテストケースを定義します
   * どちらを使っても同じ機能ですが、読みやすい方を選びます
   *
   * 命名のベストプラクティス：
   * - 何をテストするか明確に記述
   * - 「should」で始めるか、動作を説明する文章にする
   */
  test("初期状態を返す", () => {
    // Arrange（準備）: テストに必要なデータを準備
    const state = undefined; // undefinedを渡すと初期状態が返る
    const action = { type: "unknown" }; // 未知のアクション

    // Act（実行）: テスト対象の関数を実行
    const result = todoReducer(state, action);

    // Assert（検証）: 期待される結果と実際の結果を比較
    // expect().toBe(): プリミティブ値や参照の比較
    // expect().toEqual(): オブジェクトや配列の値の比較
    expect(result).toEqual({
      todos: [],
      filter: "all",
    });
  });

  /**
   * describe内にdescribeをネストして、
   * より細かくテストを分類できます
   */
  describe("addTodo", () => {
    test("新しいTODOを追加する", () => {
      // Arrange
      const todoText = "テストTODO";

      // Act: アクションをdispatchする代わりに、reducerに直接渡す
      const newState = todoReducer(initialState, addTodo(todoText));

      // Assert: 配列の長さを確認
      expect(newState.todos).toHaveLength(1);

      // 追加されたTODOの内容を確認
      expect(newState.todos[0]).toMatchObject({
        text: todoText,
        completed: false,
        createdAt: expect.any(Number),
        color: "slate",
      });

      // IDが存在することを確認
      // expect().toBeDefined(): 値が undefined でないことを確認
      expect(newState.todos[0].id).toBeDefined();

      // IDが数値であることを確認
      // expect().toBeTypeOf(): 型を確認
      expect(newState.todos[0].id).toBeTypeOf("number");
    });

    test("複数のTODOを追加できる", () => {
      // 最初のTODOを追加
      let state = todoReducer(initialState, addTodo("TODO 1"));

      // 2番目のTODOを追加
      state = todoReducer(state, addTodo("TODO 2"));

      // 3番目のTODOを追加
      state = todoReducer(state, addTodo("TODO 3"));

      // 3つのTODOが追加されたことを確認
      expect(state.todos).toHaveLength(3);

      // すべてのTODOが正しい順序で存在することを確認
      expect(state.todos[0].text).toBe("TODO 1");
      expect(state.todos[1].text).toBe("TODO 2");
      expect(state.todos[2].text).toBe("TODO 3");
    });
  });

  describe("toggleTodo", () => {
    test("TODOの完了状態を切り替える", () => {
      // Arrange: 事前にTODOを追加
      const stateWithTodo = todoReducer(initialState, addTodo("テストTODO"));
      const todoId = stateWithTodo.todos[0].id;

      // Act: 完了状態をtrueに切り替え
      const toggledState = todoReducer(stateWithTodo, toggleTodo(todoId));

      // Assert
      expect(toggledState.todos[0].completed).toBe(true);

      // もう一度切り替えるとfalseに戻る
      const toggledBackState = todoReducer(toggledState, toggleTodo(todoId));
      expect(toggledBackState.todos[0].completed).toBe(false);
    });

    test("存在しないIDのTODOは無視される", () => {
      // Arrange
      const stateWithTodo = todoReducer(initialState, addTodo("テストTODO"));
      const nonExistentId = 999999;

      // Act
      const newState = todoReducer(stateWithTodo, toggleTodo(nonExistentId));

      // Assert: 状態が変わらないことを確認
      // toEqual(): オブジェクトの深い比較
      expect(newState).toEqual(stateWithTodo);
    });
  });

  describe("deleteTodo", () => {
    test("TODOを削除する", () => {
      // Arrange: テスト用の初期状態を直接作成
      // Note: Date.now()を使ったID生成では、テスト実行時に同じタイムスタンプになる可能性があるため
      // ここでは直接状態を構築します
      const stateWithTodos = {
        ...initialState,
        todos: [
          { id: 1, text: "TODO 1", completed: false, createdAt: 1, color: "slate" },
          { id: 2, text: "TODO 2", completed: false, createdAt: 2, color: "slate" },
          { id: 3, text: "TODO 3", completed: false, createdAt: 3, color: "slate" },
        ] satisfies Todo[],
      };

      // Act: 2番目のTODOを削除
      const newState = todoReducer(stateWithTodos, deleteTodo(2));

      // Assert: 1つ減っていることを確認
      expect(newState.todos).toHaveLength(2);

      // 削除されたTODOが存在しないことを確認
      const deletedTodo = newState.todos.find(todo => todo.id === 2);
      // toBeUndefined(): 値がundefinedであることを確認
      expect(deletedTodo).toBeUndefined();

      // 残りのTODOが正しいことを確認
      expect(newState.todos[0].id).toBe(1);
      expect(newState.todos[0].text).toBe("TODO 1");
      expect(newState.todos[1].id).toBe(3);
      expect(newState.todos[1].text).toBe("TODO 3");
    });
  });

  describe("editTodo", () => {
    test("TODOのテキストを編集する", () => {
      // Arrange
      const stateWithTodo = todoReducer(initialState, addTodo("古いテキスト"));
      const todoId = stateWithTodo.todos[0].id;
      const newText = "新しいテキスト";

      // Act
      const editedState = todoReducer(stateWithTodo, editTodo({ id: todoId, text: newText, color: "pink" }));

      // Assert
      expect(editedState.todos[0].text).toBe(newText);

      // IDと完了状態は変わらないことを確認
      expect(editedState.todos[0].id).toBe(todoId);
      expect(editedState.todos[0].completed).toBe(false);
      expect(editedState.todos[0].color).toBe("pink");
    });
  });

  describe("setFilter", () => {
    test("フィルターを変更する", () => {
      // Act & Assert: allからactiveへ
      let state = todoReducer(initialState, setFilter("active"));
      expect(state.filter).toBe("active");

      // activeからcompletedへ
      state = todoReducer(state, setFilter("completed"));
      expect(state.filter).toBe("completed");

      // completedからallへ
      state = todoReducer(state, setFilter("all"));
      expect(state.filter).toBe("all");
    });
  });

  describe("reorderTodo", () => {
    test("TODOをドラッグ&ドロップで並び替える", () => {
      const stateWithTodos = {
        ...initialState,
        todos: [
          { id: 1, text: "TODO 1", completed: false, createdAt: 1, color: "slate" },
          { id: 2, text: "TODO 2", completed: false, createdAt: 2, color: "slate" },
          { id: 3, text: "TODO 3", completed: false, createdAt: 3, color: "slate" },
        ] satisfies Todo[],
      };

      // TODO 3をTODO 1の位置へ移動
      const reorderedState = todoReducer(stateWithTodos, reorderTodo({ draggedId: 3, targetId: 1 }));

      expect(reorderedState.todos.map(todo => todo.id)).toEqual([3, 1, 2]);
    });

    test("存在しないIDを指定した場合は何もしない", () => {
      const stateWithTodos = {
        ...initialState,
        todos: [
          { id: 1, text: "TODO 1", completed: false, createdAt: 1, color: "slate" },
          { id: 2, text: "TODO 2", completed: false, createdAt: 2, color: "slate" },
        ] satisfies Todo[],
      };

      const unchangedState = todoReducer(stateWithTodos, reorderTodo({ draggedId: 999, targetId: 1 }));

      expect(unchangedState).toEqual(stateWithTodos);
    });
  });

  /**
   * 統合テスト: 複数のアクションを組み合わせたシナリオ
   */
  describe("統合シナリオ", () => {
    test("TODOの追加、完了、削除の一連の流れ", () => {
      // Arrange: テスト用の初期状態を直接作成
      let state: {
        todos: Todo[];
        filter: "all" | "active" | "completed";
      } = {
        ...initialState,
        todos: [
          { id: 1, text: "買い物", completed: false, createdAt: 1, color: "slate" },
          { id: 2, text: "洗濯", completed: false, createdAt: 2, color: "slate" },
          { id: 3, text: "掃除", completed: false, createdAt: 3, color: "slate" },
        ],
      };

      expect(state.todos).toHaveLength(3);

      // Act & Assert: 2番目のTODO（洗濯）を完了にする
      state = todoReducer(state, toggleTodo(2));
      const toggledTodo = state.todos.find(todo => todo.id === 2);
      expect(toggledTodo?.completed).toBe(true);

      // 1番目のTODO（買い物）を削除
      state = todoReducer(state, deleteTodo(1));
      expect(state.todos).toHaveLength(2);

      // 最終状態の確認
      const washingTodo = state.todos.find(todo => todo.id === 2);
      const cleaningTodo = state.todos.find(todo => todo.id === 3);

      expect(washingTodo?.text).toBe("洗濯");
      expect(washingTodo?.completed).toBe(true);
      expect(cleaningTodo?.text).toBe("掃除");
      expect(cleaningTodo?.completed).toBe(false);
    });
  });
});
