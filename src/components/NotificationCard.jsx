
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Bell,
  HandHeart,
  Undo2,
  PartyPopper,
  CircleCheck,
  CircleMinus,
  Clock,
  CircleX,
  MapPin,
  PackageX,
  CalendarX,
  Package,
  HeartHandshake,
  Check,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";

const notificationConfig = {
  new_claim: {
    heading: "New request",
    icon: HandHeart,
    iconClasses: "bg-sage/20 text-forest",
  },

  claim_withdrawn: {
    heading: "Request withdrawn",
    icon: Undo2,
    iconClasses: "bg-charcoal/5 text-charcoal/60",
  },

  claim_selected: {
    heading: "You've been selected!",
    icon: PartyPopper,
    iconClasses: "bg-terracotta/15 text-terracotta",
  },

  claim_confirmed: {
    heading: "Collection confirmed",
    icon: CircleCheck,
    iconClasses: "bg-sage/20 text-forest",
  },

  claim_declined: {
    heading: "Request declined",
    icon: CircleMinus,
    iconClasses: "bg-charcoal/5 text-charcoal/60",
  },

  claim_expired: {
    heading: "Request expired",
    icon: Clock,
    iconClasses: "bg-amber-50 text-amber-700",
  },

  claim_cancelled: {
    heading: "Collection cancelled",
    icon: CircleX,
    iconClasses: "bg-red-50 text-red-600",
  },

  collection_updated: {
    heading: "Collection details updated",
    icon: MapPin,
    iconClasses: "bg-sage/20 text-forest",
  },

  listing_cancelled: {
    heading: "Treasure cancelled",
    icon: PackageX,
    iconClasses: "bg-red-50 text-red-600",
  },

  listing_expired: {
    heading: "Listing expired",
    icon: CalendarX,
    iconClasses: "bg-amber-50 text-amber-700",
  },

  claim_not_selected: {
    heading: "Request unsuccessful",
    icon: Package,
    iconClasses: "bg-charcoal/5 text-charcoal/60",
  },

  gift_completed: {
    heading: "Sharing made a difference!",
    icon: HeartHandshake,
    iconClasses: "bg-sage/20 text-forest",
  },
};

const defaultConfig = {
  heading: "Notification",
  icon: Bell,
  iconClasses: "bg-sage/15 text-forest",
};

function NotificationCard({
  notification,
  markAsRead,
  isProcessing,
  isMarkingAsRead,
}) {
  const navigate = useNavigate();

  const [isNavigating, setIsNavigating] = useState(false);

  const isMountedRef = useRef(true);
  const navigationRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const config =
    notificationConfig[notification.type] || defaultConfig;

  const Icon = config.icon;

  const isUnread = !notification.isRead;

  const listingPath = notification.listing
    ? `/listings/${notification.listing}`
    : null;

  // Mark as read before opening the treasure

  const handleViewTreasure = async (event) => {
    // Preserve normal browser behaviour for modified clicks

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (!isUnread) return;

    event.preventDefault();

    if (isProcessing || navigationRef.current) return;

    navigationRef.current = true;
    setIsNavigating(true);

    try {
      await markAsRead(notification._id);
    } finally {
      navigationRef.current = false;

      if (isMountedRef.current) {
        setIsNavigating(false);

        navigate(listingPath);
      }
    }
  };

  return (
    <article
      className={`flex min-w-0 flex-col gap-3 rounded-2xl border p-4 sm:p-5 shadow-sm transition-shadow duration-200 hover:shadow-md ${
        isUnread
          ? "border-sage/50 bg-[#F0F5EF]"
          : "border-sage/20 bg-white"
      }`}
    >

      {/* Notification overview */}

      <div className="flex items-start gap-3 sm:gap-4">

        {/* Notification icon */}

        <div
          className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl ${config.iconClasses}`}
        >

          <Icon
            className="h-5 w-5 sm:h-6 sm:w-6"
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        {/* Notification information */}

        <div className="flex min-w-0 flex-1 flex-col gap-2">

          {/* Heading and read status */}

          <div className="flex flex-wrap items-start justify-between gap-2">

            <h3 className="min-w-0 text-base sm:text-lg font-bold text-forest wrap-break-word">
              {config.heading}
            </h3>

            {isUnread ? (

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-forest">

                <span
                  className="h-2 w-2 rounded-full bg-terracotta"
                  aria-hidden="true"
                />

                Unread

              </span>

            ) : (

              <span className="inline-flex shrink-0 items-center gap-1 text-xs text-charcoal/50">

                <Check
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                Read

              </span>

            )}

          </div>

          {/* Notification message */}

          <p className="text-sm leading-relaxed text-charcoal/80 whitespace-pre-wrap wrap-break-word">
            {notification.message}
          </p>

          {/* Notification timestamp */}

          <p className="flex items-center gap-1.5 text-xs text-charcoal/60">

            <Clock
              className="h-3.5 w-3.5 shrink-0 text-sage"
              aria-hidden="true"
            />

            {formatDate(notification.createdAt)}

          </p>

        </div>

      </div>

      {/* Notification actions */}

      {(listingPath || isUnread) && (

        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3 border-t border-sage/20 pt-3">

          {/* Mark as read */}

          {isUnread && (

            <button
              type="button"
              disabled={isProcessing || isNavigating}
              onClick={() => markAsRead(notification._id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-bold text-forest hover:bg-sage/15 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >

              {isMarkingAsRead && !isNavigating ? (

                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />

              ) : (

                <Check
                  className="h-4 w-4"
                  aria-hidden="true"
                />

              )}

              {isMarkingAsRead && !isNavigating
                ? "Marking as read..."
                : "Mark as read"}

            </button>

          )}

          {/* View treasure */}

          {listingPath && (

            <Link
              to={listingPath}
              onClick={handleViewTreasure}
              aria-disabled={
                isUnread && (isProcessing || isNavigating)
              }
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                isUnread
                  ? "bg-forest text-cream hover:bg-forest/90"
                  : "border border-sage/50 text-forest hover:bg-sage/10"
              } ${
                isUnread && (isProcessing || isNavigating)
                  ? "opacity-60 cursor-not-allowed"
                  : ""
              }`}
            >

              {isNavigating
                ? "Opening treasure..."
                : "View treasure"}

              {isNavigating ? (

                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />

              ) : (

                <ChevronRight
                  className="h-4 w-4"
                  aria-hidden="true"
                />

              )}

            </Link>

          )}

        </div>

      )}

    </article>
  );
}

export default NotificationCard;
