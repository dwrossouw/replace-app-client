
import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import service from "../services/index.services";

function useNotifications() {
  // Notification states

  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  // Action states

  const [activeAction, setActiveAction] = useState(null);
  const [actionErrorMessage, setActionErrorMessage] = useState(null);

  // Request and action references

  const requestControllerRef = useRef(null);
  const actionRef = useRef(null);

  // Derived values

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const isProcessing = activeAction !== null;

  // Retrieve all notifications

  const getNotifications = useCallback(async () => {
    if (requestControllerRef.current || actionRef.current) {
      return;
    }

    const controller = new AbortController();

    requestControllerRef.current = controller;

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/notifications", {
        signal: controller.signal,
      });

      if (!controller.signal.aborted) {
        setNotifications(response.data);
      }
    } catch (error) {
      if (controller.signal.aborted) return;

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve notifications."
      );
    } finally {
      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;

        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
  }, []);

  // Retrieve notifications when the provider mounts

  useEffect(() => {
    getNotifications();

    return () => {
      requestControllerRef.current?.abort();
      requestControllerRef.current = null;
    };
  }, [getNotifications]);

  // Mark an individual notification as read

  const markAsRead = async (notificationId) => {
    const notification = notifications.find(
      (notification) => notification._id === notificationId
    );

    if (!notification) return false;

    if (notification.isRead) return true;

    if (
      actionRef.current ||
      requestControllerRef.current ||
      isLoading
    ) {
      return false;
    }

    actionRef.current = notificationId;

    setActionErrorMessage(null);
    setActiveAction(notificationId);

    try {
      const response = await service.patch(
        `/notifications/${notificationId}/read`
      );

      setNotifications((previousNotifications) =>
        previousNotifications.map((notification) =>
          notification._id === notificationId
            ? {
                ...notification,
                ...response.data,
                isRead: true,
              }
            : notification
        )
      );

      return true;

    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to mark this notification as read."
      );

      return false;

    } finally {
      actionRef.current = null;
      setActiveAction(null);
    }
  };

  // Mark all notifications as read

  const markAllAsRead = async () => {
    if (
      actionRef.current ||
      requestControllerRef.current ||
      isLoading ||
      unreadCount === 0
    ) {
      return false;
    }

    actionRef.current = "read-all";

    setActionErrorMessage(null);
    setActiveAction("read-all");

    try {
      await service.patch("/notifications/read-all");

      setNotifications((previousNotifications) =>
        previousNotifications.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );

      return true;

    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to mark all notifications as read."
      );

      return false;

    } finally {
      actionRef.current = null;
      setActiveAction(null);
    }
  };

  return {
    notifications,
    isLoading,
    errorMessage,
    activeAction,
    actionErrorMessage,
    unreadCount,
    isProcessing,
    getNotifications,
    markAsRead,
    markAllAsRead,
  };
}

export default useNotifications;
