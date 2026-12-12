import { type NotificationData, useNotificationStore } from '../model/notification-store';
import { alertToast } from './alert-toast';

type NotifyOptions = {
  focusing: boolean;
  onStart: () => void;
};

// 집중 세션 중에는 필수 시스템 알림만 띄우고 나머지는 목록에만 쌓는다.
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
