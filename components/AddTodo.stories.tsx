/**
 * AddTodo の Storybook ストーリー
 *
 * Story（ストーリー）= コンポーネントの特定の状態を表示する 1 つの例
 * 同じコンポーネントでも、props や store の状態を変えて複数のストーリーを作れます。
 */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import AddTodo from "./AddTodo";
import { withReduxProvider } from "../.storybook/withReduxProvider";

/**
 * Meta: このファイル全体の共通設定
 *
 * - title: サイドバー上の表示パス（"/" で階層化）
 * - component: 対象コンポーネント
 * - decorators: すべてのストーリーに適用するラッパー
 * - tags: autodocs を付けると Docs タブが自動生成される
 */
const meta = {
  title: "Components/AddTodo",
  component: AddTodo,
  // Redux が必要なため、Provider でラップ
  decorators: [withReduxProvider()],
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "新しい TODO を追加するフォーム。`useAppDispatch` で `addTodo` を dispatch し、追加時に `createdAt` が付与されます（一覧では M/D 形式で表示）。",
      },
    },
  },
} satisfies Meta<typeof AddTodo>;

export default meta;

/** StoryObj: 個別ストーリーの型（meta から props の型が推論される） */
type Story = StoryObj<typeof meta>;

/**
 * Default（デフォルト）ストーリー
 * 特に args を指定しなければ、コンポーネントの初期状態が表示されます。
 */
export const Default: Story = {};

/**
 * 操作デモ用ストーリー
 * play 関数で Storybook 上でユーザー操作を自動再生できます（インタラクションテスト）。
 */
export const 入力して追加: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");

    await userEvent.type(input, "Storybook から追加");
    await userEvent.click(canvas.getByRole("button", { name: "追加" }));

    // 送信後は入力欄がクリアされる
    await expect(input).toHaveValue("");
  },
};
