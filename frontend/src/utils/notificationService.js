/**
 * Checks Web Notification permission.
 * Returns 'granted' | 'denied' | 'default' | 'unsupported'.
 */
export const getNotificationPermission = async () => {
  try {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
  } catch {
    // ignore
  }
  return 'unsupported';
};

/**
 * Requests browser notification permission from the user.
 */
export const requestNotificationPermission = async () => {
  try {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return await Notification.requestPermission();
    }
  } catch {
    // ignore
  }
  return 'unsupported';
};

/**
 * Dispatches a browser notification ONLY when permission === 'granted'.
 * Otherwise returns false so the alert stays strictly in the in-app bell icon.
 */
export const sendSystemNotificationIfAllowed = async (title, body, id) => {
  try {
    const status = await getNotificationPermission();
    if (status !== 'granted') return false;

    if (typeof window !== 'undefined' && 'Notification' in window) {
      new Notification(title || 'KisanDirect', {
        body: body || '',
        icon: '/logo.png',
        tag: `kd-notif-${id || Date.now()}`,
      });
      return true;
    }
  } catch {
    // fallback silently to in-app bell
  }
  return false;
};
