import z from 'zod';

import { Todo, TodoPriority } from '@/entities/todo';

export const todoFormSchema = z.object({
  title: z.string().trim().min(1, '제목을 입력해 주세요.'),
  categoryId: z.string(),
  priority: z.enum(['NONE', 'HIGH', 'MEDIUM', 'LOW']),
  dueDate: z.string(),
  estimatedMinutes: z.string().regex(/^\d*$/, '분 단위 숫자로 입력해 주세요.'),
  alarmTime: z.string(),
});

export type TodoFormValues = z.infer<typeof todoFormSchema>;

export const EMPTY_TODO_FORM: TodoFormValues = {
  title: '',
  categoryId: '',
  priority: 'NONE',
  dueDate: '',
  estimatedMinutes: '',
  alarmTime: '',
};

const DEFAULT_ESTIMATED_MINUTES = 25;

export function toTodoFormValues(todo: Todo): TodoFormValues {
  return {
    title: todo.title,
    categoryId: todo.category ? String(todo.category.id) : '',
    priority: todo.priority ?? 'NONE',
    dueDate: todo.dueDate,
    estimatedMinutes: String(todo.estimatedMinutes),
    alarmTime: todo.alarmTime ?? '',
  };
}

export type TodoPayload = {
  title: string;
  categoryId: number | null;
  priority: TodoPriority | null;
  dueDate: string | null;
  estimatedMinutes: number;
  alarmTime: string | null;
};

export function toTodoPayload(values: TodoFormValues): TodoPayload {
  return {
    title: values.title,
    categoryId: values.categoryId ? Number(values.categoryId) : null,
    priority: values.priority === 'NONE' ? null : values.priority,
    dueDate: values.dueDate || null,
    estimatedMinutes: values.estimatedMinutes
      ? Number(values.estimatedMinutes)
      : DEFAULT_ESTIMATED_MINUTES,
    alarmTime: values.alarmTime || null,
  };
}
