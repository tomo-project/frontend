import { create } from 'zustand';

import { alertToast } from '../ui/alert-toast';

export type NotificationData = {
  id: string;
  type: 'todo' | 'system';
  message: string;
  time: string;
  read: boolean;
  important?: boolean;
};

type NotificationState = {
  notifications: NotificationData[];
  markRead: (id: string) => void;
  markAllRead: () => void;
};

export const useNotificationStore = create<NotificationState>()((set) => ({
  notifications: [],
  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((item) => ({ ...item, read: true })),
    })),
}));

type NotifyOptions = {
  focusing: boolean;
  onStart: () => void;
};

// 집중 세션 중에는 필수 알림만 띄우고 나머지는 목록에만 쌓는다.
export function notify(
  notification: Omit<NotificationData, 'read'>,
  { focusing, onStart }: NotifyOptions,
) {
  useNotificationStore.setState((state) => ({
    notifications: [{ ...notification, read: false }, ...state.notifications],
  }));
  if (!focusing || (notification.type === 'system' && notification.important)) {
    alertToast(notification.message, { important: notification.important, onStart });
  }
}
