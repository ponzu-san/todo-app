/**
 * TodoFilter の Storybook ストーリー
 *
 * Redux store の `filter` 状態によって、
 * どのボタンがアクティブ表示になるかが変わります。
 */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TodoFilter from "./TodoFilter";
import { withReduxProvider } from "../.storybook/withReduxProvider";

const meta = {
  title: "Components/TodoFilter",
  component: TodoFilter,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "フィルター（すべて / 進行中 / 完了）を切り替えるボタン群。`useAppSelector` で現在の filter を参照します。",
      },
    },
  },
} satisfies Meta<typeof TodoFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 初期状態（「すべて」が選択） */
export const すべて選択: Story = {
  decorators: [withReduxProvider({ filter: "all" })],
};

/** 「進行中」が選択された状態 */
export const 進行中選択: Story = {
  decorators: [withReduxProvider({ filter: "active" })],
};

/** 「完了」が選択された状態 */
export const 完了選択: Story = {
  decorators: [withReduxProvider({ filter: "completed" })],
};
