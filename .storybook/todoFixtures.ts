import type { Todo, TodoColor } from "@/lib/redux/todoSlice";

/** Storybook 用の固定日付（表示が毎回変わらないようローカル日付で生成） */
export const STORY_DATES = {
  jan1: new Date(2026, 0, 1).getTime(),
  may27: new Date(2026, 4, 27).getTime(),
  dec25: new Date(2025, 11, 25).getTime(),
} as const;

export const STORY_COLORS: TodoColor[] = ["slate", "pink", "blue", "green", "yellow"];

export function createStoryTodo(
  // 説明
  // Pick<Todo, "id" | "text">: Todo型からidとtextを選択
  // Partial<Omit<Todo, "id" | "text">>: Todo型からidとtextを除外した型をPartial型で宣言
  // なぜ？：idとtextは必須で、createdAtは任意であるため
  partial: Pick<Todo, "id" | "text"> & Partial<Omit<Todo, "id" | "text">>
): Todo {
  return {
    completed: false,
    createdAt: STORY_DATES.may27,
    color: "slate",
    ...partial,
  };
}
