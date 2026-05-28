export function formatTodoDate(createdAt: number): string {
  const d = new Date(createdAt);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
