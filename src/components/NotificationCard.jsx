import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

const notificationHeadings = {
  new_claim: "New request",
  claim_withdrawn: "Request withdrawn",
  claim_selected: "You've been selected!",
  claim_confirmed: "Collection confirmed",
  claim_declined: "Request declined",
  claim_expired: "Request expired",
  claim_cancelled: "Collection cancelled",
  collection_updated: "Collection details updated",
  listing_cancelled: "Treasure cancelled",
  listing_expired: "Listing expired",
  claim_not_selected: "Request unsuccessful",
  gift_completed: "Sharing made a difference!",
};

function NotificationCard({
  notification,
  markAsRead,
  isProcessing,
  isMarkingAsRead,
}) {
  const heading =
    notificationHeadings[notification.type] || "Notification";

  return (
    <article
      className={`rounded-lg border border-sage p-4 ${
        notification.isRead ? "bg-cream" : "bg-sage/20"
      }`}
    >
      {/* Notification heading and read status */}
      <div>
        <h3>{heading}</h3>

        <span>
          {notification.isRead ? "Read" : "Unread"}
        </span>
      </div>

      {/* Notification message */}
      <p>{notification.message}</p>

      {/* Notification timestamp */}
      <p>{formatDate(notification.createdAt)}</p>

      {/* Notification actions */}
      <div className="flex flex-wrap gap-3">
        {notification.listing && (
          <Link to={`/listings/${notification.listing}`}>
            View treasure
          </Link>
        )}

        {!notification.isRead && (
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => markAsRead(notification._id)}
          >
            {isMarkingAsRead
              ? "Marking as read..."
              : "Mark as read"}
          </button>
        )}
      </div>
    </article>
  );
}

export default NotificationCard;