/**
 * Storybook用 Redux デコレータ
 *
 * Redux を使うコンポーネントを Storybook で表示するには、
 * 本番と同様に React-Redux の Provider でラップする必要があります。
 */
import type { Decorator } from "@storybook/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import todoReducer, { type Todo } from "@/lib/redux/todoSlice";

/** Storybook で store の初期状態を上書きするときに使う型 */
export type TodoPreloadedState = Partial<{
  todos: Todo[];
  filter: "all" | "active" | "completed";
}>;

/**
 * Redux Provider で Story をラップするデコレータを生成する
 *
 * @example
 * // ストーリー単位で使う
 * decorators: [withReduxProvider({ filter: "active" })],
 */
export function withReduxProvider(
  preloadedTodos?: TodoPreloadedState,
): Decorator {
  return function ReduxDecorator(Story) {
    const store = configureStore({
      reducer: { todos: todoReducer },
      preloadedState: preloadedTodos
        ? {
            todos: {
              todos: [],
              filter: "all",
              ...preloadedTodos,
            },
          }
        : undefined,
    });

    return (
      <Provider store={store}>
        <Story />
      </Provider>
    );
  };
}
