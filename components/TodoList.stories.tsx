/**
 * TodoList の Storybook ストーリー
 *
 * store に TODO が入っているか、filter が何かによって表示が変わります。
 */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TodoList from "./TodoList";
import type { Todo } from "@/lib/redux/todoSlice";
import { withReduxProvider } from "../.storybook/withReduxProvider";
import { STORY_DATES, createStoryTodo } from "../.storybook/todoFixtures";

const sampleTodos: Todo[] = [
  createStoryTodo({
    id: 1,
    text: "Storybook を導入する",
    completed: true,
    createdAt: STORY_DATES.jan1,
    color: "pink",
  }),
  createStoryTodo({
    id: 2,
    text: "Vitest でテストを書く",
    completed: false,
    createdAt: STORY_DATES.may27,
    color: "blue",
  }),
  createStoryTodo({
    id: 3,
    text: "README を更新する",
    completed: false,
    createdAt: STORY_DATES.dec25,
    color: "green",
  }),
];

const meta = {
  title: "Components/TodoList",
  component: TodoList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "TODO 一覧と統計情報。各項目のテキストの後ろに追加日（M/D）が表示されます。`useAppSelector` で todos と filter を取得し、条件で絞り込みます。",
      },
    },
  },
} satisfies Meta<typeof TodoList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** TODO が 0 件のとき */
export const 空のリスト: Story = {
  decorators: [withReduxProvider({ todos: [], filter: "all" })],
};

/** 複数 TODO があるとき（createdAt が異なる日付で表示される） */
export const 一覧あり: Story = {
  decorators: [
    withReduxProvider({ todos: sampleTodos, filter: "all" }),
  ],
};

/** filter が active のとき（未完了のみ表示） */
export const 進行中フィルター: Story = {
  decorators: [
    withReduxProvider({ todos: sampleTodos, filter: "active" }),
  ],
};
