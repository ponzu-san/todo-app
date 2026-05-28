/**
 * TodoItem の Storybook ストーリー
 *
 * props で渡す `todo` の値を変えることで、
 * 未完了 / 完了 / 日付表示などの見た目を Storybook 上で確認できます。
 */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TodoItem from "./TodoItem";
import type { Todo } from "@/lib/redux/todoSlice";
import { withReduxProvider } from "../.storybook/withReduxProvider";
import { STORY_DATES, STORY_COLORS, createStoryTodo } from "../.storybook/todoFixtures";

const sampleTodo: Todo = createStoryTodo({
  id: 1,
  text: "Redux Toolkit を学ぶ",
  createdAt: STORY_DATES.may27,
  color: "slate",
});

const meta = {
  title: "Components/TodoItem",
  component: TodoItem,
  decorators: [withReduxProvider()],
  tags: ["autodocs"],
  args: {
    todo: sampleTodo,
  },
  argTypes: {
    todo: {
      control: "object",
      description:
        "TODO データ。`createdAt` は追加日、`color` はパステル色（slate/pink/blue/green/yellow）です。",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "1 件の TODO を表示。テキストの後ろに追加日（`createdAt` を M/D 形式で表示）があります。チェック・編集・削除は Redux の action を dispatch します。",
      },
    },
  },
} satisfies Meta<typeof TodoItem>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 進行中の TODO */
export const 未完了: Story = {
  args: {
    todo: { ...sampleTodo, completed: false },
  },
};

/** 完了済みの TODO（取り消し線スタイル） */
export const 完了済み: Story = {
  args: {
    todo: {
      ...sampleTodo,
      text: "Vitest を導入する",
      completed: true,
      createdAt: STORY_DATES.jan1,
    },
  },
};

/** 追加日が 1/1 と表示される例 */
export const 日付表示_1月1日: Story = {
  args: {
    todo: createStoryTodo({
      id: 2,
      text: "新年の目標を決める",
      createdAt: STORY_DATES.jan1,
    }),
  },
};

/** パステル5色の表示比較 */
export const 色バリエーション: Story = {
  render: args => (
    <div className="space-y-3">
      {STORY_COLORS.map((color, index) => (
        <TodoItem
          key={color}
          {...args}
          todo={{
            ...args.todo,
            id: 100 + index,
            text: `カラー: ${color}`,
            color,
          }}
        />
      ))}
    </div>
  ),
};

/** 長いテキストの表示確認 */
export const 長いテキスト: Story = {
  args: {
    todo: {
      ...sampleTodo,
      text: "Storybook でコンポーネントを isolated（単体）に表示して、デザインと動作を確認する",
      createdAt: STORY_DATES.dec25,
    },
  },
};
