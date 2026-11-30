import { useState, useEffect, useCallback } from "react";
import service from "../services/index.services";

function useNotifications() {
  // Notification states
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  // Action states
  const [activeAction, setActiveAction] = useState(null);
  const [actionErrorMessage, setActionErrorMessage] = useState(null);

  // Derived values
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const isProcessing = activeAction !== null;

  // Retrieve all notifications
  const getNotifications = useCallback(async () => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get("/notifications");

      setNotifications(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve notifications.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Retrieve notifications when the component mounts
  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  // Mark an individual notification as read
  const markAsRead = async (notificationId) => {
    if (isProcessing || isLoading) return;

    const notification = notifications.find(
      (notification) => notification._id === notificationId,
    );

    if (!notification || notification.isRead) return;

    setActionErrorMessage(null);
    setActiveAction(notificationId);

    try {
      const response = await service.patch(
        `/notifications/${notificationId}/read`,
      );

      setNotifications((previousNotifications) =>
        previousNotifications.map((notification) =>
          notification._id === notificationId
            ? response.data
            : notification,
        ),
      );
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to mark this notification as read.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    if (isProcessing || isLoading || unreadCount === 0) return;

    setActionErrorMessage(null);
    setActiveAction("read-all");

    try {
      await service.patch("/notifications/read-all");

      setNotifications((previousNotifications) =>
        previousNotifications.map((notification) => ({
          ...notification,
          isRead: true,
        })),
      );
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to mark all notifications as read.",
      );
    } finally {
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