import { useContext, useEffect } from "react";
import NotificationCard from "../components/NotificationCard";
import { NotificationContext } from "../context/notification.context";

function NotificationsPage() {
  const {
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
  } = useContext(NotificationContext);

  useEffect(() => {
  getNotifications();
}, [getNotifications]);

  return (
    <main>
      {/* Page header */}
      <header>
        <h1>Notifications</h1>
        <p>Stay connected with your community.</p>
      </header>

      {/* Notification controls */}
      <div>
        <p>
          {unreadCount} unread{" "}
          {unreadCount === 1 ? "notification" : "notifications"}
        </p>

        <button
          type="button"
          onClick={getNotifications}
          disabled={isLoading || isProcessing}
        >
          {isLoading ? "Refreshing..." : "Refresh"}
        </button>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={
            isLoading ||
            isProcessing ||
            unreadCount === 0 ||
            !!errorMessage
          }
        >
          {activeAction === "read-all"
            ? "Marking all as read..."
            : "Mark all as read"}
        </button>
      </div>

      {/* Action error */}
      {actionErrorMessage && (
        <p role="alert">{actionErrorMessage}</p>
      )}

      {/* Notification content */}
      {isLoading ? (
        <p role="status">Loading notifications...</p>
      ) : errorMessage ? (
        <div>
          <p role="alert">{errorMessage}</p>

          <button
            type="button"
            onClick={getNotifications}
            disabled={isProcessing}
          >
            Try again
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <div>
          <h2>You're all caught up!</h2>

          <p>
            When something happens within your community,
            your notifications will appear here.
          </p>
        </div>
      ) : (
        <section className="flex flex-col gap-3">
          {notifications.map((notification) => (
            <NotificationCard
              key={notification._id}
              notification={notification}
              markAsRead={markAsRead}
              isProcessing={isProcessing}
              isMarkingAsRead={
                activeAction === notification._id
              }
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default NotificationsPage;