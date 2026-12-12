export function formatShortDate(dueDate: string) {
  const [, month, day] = dueDate.split('-').map(Number);
  return `${month}/${day}`;
}
