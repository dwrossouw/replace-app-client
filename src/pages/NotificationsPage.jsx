
import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  Bell,
  BellRing,
  RefreshCw,
  CheckCheck,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
  Compass,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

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

  // Refresh notifications when entering the page

  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="mx-auto flex max-w-3xl flex-col gap-6">

        {/* Page heading */}

        <header className="flex flex-col gap-4">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-sage/20">

              <Bell
                className="h-7 w-7 sm:h-8 sm:w-8 text-forest"
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </div>

            <div className="min-w-0">

              <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                YOUR COMMUNITY · YOUR CONNECTIONS
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold">
                Notifications
              </h1>

            </div>

          </div>

          <p className="text-sm sm:text-base leading-relaxed text-charcoal/70">
            Stay connected with your community and follow
            your treasure-sharing journey.
          </p>

        </header>

        {/* Notification summary and controls */}

        <section
          aria-label="Notification controls"
          className="flex flex-col gap-4 rounded-2xl border border-sage/20 bg-white p-4 sm:p-5 shadow-sm"
        >

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            {/* Unread notification counter */}

            <div className="flex min-w-0 items-center gap-3">

              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/15">

                <BellRing
                  className="h-5 w-5 text-forest"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                {unreadCount > 0 && (

                  <span
                    className="absolute right-2 top-2 h-2 w-2 rounded-full bg-terracotta"
                    aria-hidden="true"
                  />

                )}

              </div>

              <div
                className="min-w-0"
                aria-live="polite"
              >

                <h2 className="text-base sm:text-lg font-bold text-forest">

                  {isLoading
                    ? "Updating notifications..."
                    : errorMessage
                      ? "Notifications unavailable"
                      : `${unreadCount} unread ${
                          unreadCount === 1
                            ? "notification"
                            : "notifications"
                        }`}

                </h2>

                <p className="text-xs text-charcoal/60">
                  Keep up with your community.
                </p>

              </div>

            </div>

            {/* Notification controls */}

            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">

              {/* Refresh */}

              <button
                type="button"
                onClick={getNotifications}
                disabled={isLoading || isProcessing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sage/50 px-3 py-2.5 text-xs sm:text-sm font-bold text-forest hover:bg-sage/10 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >

                <RefreshCw
                  className={`h-4 w-4 shrink-0 ${
                    isLoading ? "animate-spin" : ""
                  }`}
                  aria-hidden="true"
                />

                {isLoading ? "Refreshing..." : "Refresh"}

              </button>

              {/* Mark all as read */}

              <button
                type="button"
                onClick={markAllAsRead}
                disabled={
                  isLoading ||
                  isProcessing ||
                  unreadCount === 0 ||
                  !!errorMessage
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-3 py-2.5 text-xs sm:text-sm font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >

                {activeAction === "read-all" ? (

                  <LoaderCircle
                    className="h-4 w-4 shrink-0 animate-spin"
                    aria-hidden="true"
                  />

                ) : (

                  <CheckCheck
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />

                )}

                {activeAction === "read-all"
                  ? "Marking as read..."
                  : "Mark all as read"}

              </button>

            </div>

          </div>

        </section>

        {/* Notification action error */}

        {actionErrorMessage && (

          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
          >

            <CircleAlert
              className="h-5 w-5 shrink-0 text-red-600"
              aria-hidden="true"
            />

            <p className="text-sm leading-relaxed text-red-700">
              {actionErrorMessage}
            </p>

          </div>

        )}

        {/* Loading state */}

        {isLoading ? (

          <div
            role="status"
            className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-sage/20 bg-white px-6 py-16 shadow-sm"
          >

            <LoaderCircle
              className="h-9 w-9 animate-spin text-sage"
              aria-hidden="true"
            />

            <p className="text-sm font-semibold text-charcoal/70">
              Loading notifications...
            </p>

          </div>

        ) : errorMessage ? (

          /* Error state */

          <div className="flex flex-col items-center gap-4 rounded-3xl border border-sage/20 bg-white p-8 sm:p-12 text-center shadow-sm">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">

              <CircleAlert
                className="h-8 w-8 text-red-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </div>

            <h2 className="text-xl font-bold">
              Unable to load notifications
            </h2>

            <p
              role="alert"
              className="max-w-md text-sm leading-relaxed text-charcoal/70"
            >
              {errorMessage}
            </p>

            <button
              type="button"
              onClick={getNotifications}
              disabled={isProcessing}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >

              <RotateCcw
                className="h-4 w-4"
                aria-hidden="true"
              />

              Try again

            </button>

          </div>

        ) : notifications.length === 0 ? (

          /* Empty state */

          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-sage/40 bg-white p-8 sm:p-12 text-center shadow-sm">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sage/15">

              <BellRing
                className="h-10 w-10 text-sage"
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </div>

            <h2 className="text-xl sm:text-2xl font-bold">
              You're all caught up!
            </h2>

            <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
              When something happens along your treasure-sharing
              journey, your notifications will appear here.
            </p>

            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >

              <Compass
                className="h-5 w-5"
                aria-hidden="true"
              />

              Explore treasures

              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />

            </Link>

          </div>

        ) : (

          /* Notification feed */

          <section className="flex flex-col gap-3">

            <header className="flex items-center justify-between gap-3">

              <h2 className="text-lg font-bold">
                Your notifications
              </h2>

              <span className="shrink-0 rounded-full bg-sage/15 px-3 py-1.5 text-xs font-bold text-forest">

                {notifications.length} total

              </span>

            </header>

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

        {/* Community message */}

        <div className="flex items-center justify-center gap-2 py-2">

          <HeartHandshake
            className="h-5 w-5 shrink-0 text-sage"
            aria-hidden="true"
          />

          <p className="text-sm italic text-forest">
            We Have More When We Share.
          </p>

        </div>

      </div>

    </main>
  );
}

export default NotificationsPage;
