
import { Link } from "react-router-dom";

import {
  MapPin,
  Clock,
  MessageCircle,
  HeartHandshake,
  LoaderCircle,
  ChevronRight,
  CalendarClock,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";

const claimStatusStyles = {
  pending: {
    label: "Pending",
    classes: "bg-amber-100 text-amber-800",
  },
  selected: {
    label: "Awaiting confirmation",
    classes: "bg-amber-100 text-amber-800",
  },
  confirmed: {
    label: "Confirmed",
    classes: "bg-sage/20 text-forest",
  },
  completed: {
    label: "Collected",
    classes: "bg-forest text-cream",
  },
  withdrawn: {
    label: "Withdrawn",
    classes: "bg-gray-100 text-gray-600",
  },
  declined: {
    label: "Declined",
    classes: "bg-gray-100 text-gray-600",
  },
  expired: {
    label: "Expired",
    classes: "bg-gray-100 text-gray-600",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-100 text-red-700",
  },
  not_selected: {
    label: "Not selected",
    classes: "bg-gray-100 text-gray-600",
  },
};

function ClaimCard({
  claim,
  handleSelectRecipient,
  isSelecting,
  canSelectRecipient,
}) {
  // Retrieve requester information

  const displayName =
    claim.requester?.displayName || "Community member";

  const initial =
    displayName.trim().charAt(0).toUpperCase() || "?";

  // Retrieve the appropriate status styling

  const status = claimStatusStyles[claim.status] || {
    label: claim.status,
    classes: "bg-gray-100 text-gray-600",
  };

  // Determine whether this request can be selected

  const canSelect =
    claim.status === "pending" && canSelectRecipient;

  return (
    <article
      className={`flex h-full flex-col gap-4 rounded-2xl border bg-white p-5 transition-shadow duration-200 hover:shadow-sm ${
        claim.status === "selected" ||
        claim.status === "confirmed"
          ? "border-sage"
          : "border-sage/25"
      }`}
    >

      {/* Requester information */}

      <header className="flex flex-wrap items-start gap-3">

        {/* Personalised avatar */}

        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/20 font-heading text-xl font-bold text-forest"
          aria-hidden="true"
        >
          {initial}
        </div>

        <div className="min-w-0 flex-1">

          {claim.requester?._id ? (
            <Link
              to={`/users/${claim.requester._id}`}
              className="inline-flex items-center gap-1 font-bold text-forest hover:text-terracotta transition-colors"
            >
              <span className="wrap-break-word">
                {displayName}
              </span>

              <ChevronRight
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <p className="font-bold text-forest">
              {displayName}
            </p>
          )}

          <div className="mt-1 flex items-center gap-1.5 text-xs text-charcoal/60">

            <MapPin
              className="w-3.5 h-3.5 shrink-0 text-sage"
              aria-hidden="true"
            />

            <span>
              {claim.requester?.neighbourhood ||
                "Local community"}
            </span>

          </div>

        </div>

        {/* Claim status */}

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-bold ${status.classes}`}
        >
          {status.label}
        </span>

      </header>

      {/* Personal message */}

      <div className="flex-1 rounded-xl bg-cream p-4">

        <div className="mb-2 flex items-center gap-2">

          <MessageCircle
            className="w-4 h-4 text-terracotta"
            aria-hidden="true"
          />

          <p className="text-xs font-bold text-forest">
            Personal message
          </p>

        </div>

        {claim.message?.trim() ? (
          <p className="text-sm text-charcoal/80 leading-relaxed whitespace-pre-wrap wrap-break-word">
            {claim.message}
          </p>
        ) : (
          <p className="text-sm italic text-charcoal/50">
            No personal message provided.
          </p>
        )}

      </div>

      {/* Request date */}

      <div className="flex items-start gap-2 text-xs text-charcoal/60">

        <Clock
          className="w-4 h-4 shrink-0 text-sage"
          aria-hidden="true"
        />

        <span>
          Requested on {formatDate(claim.createdAt)}
        </span>

      </div>

      {/* Recipient confirmation deadline */}

      {claim.status === "selected" &&
        claim.confirmationDeadline && (

          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">

            <CalendarClock
              className="w-5 h-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />

            <div>
              <p className="text-xs font-bold text-amber-800">
                Awaiting recipient confirmation
              </p>

              <p className="mt-1 text-xs text-amber-800">
                Confirm by{" "}
                {formatDate(claim.confirmationDeadline)}
              </p>
            </div>

          </div>

        )}

      {/* Confirmed recipient message */}

      {claim.status === "confirmed" && (
        <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-3">

          <HeartHandshake
            className="w-5 h-5 shrink-0 text-forest"
            aria-hidden="true"
          />

          <p className="text-xs font-bold text-forest leading-relaxed">
            This community member has confirmed the
            treasure and can arrange collection.
          </p>

        </div>
      )}

      {/* Recipient selection button */}

      {canSelect && (
        <button
          type="button"
          onClick={() =>
            handleSelectRecipient(claim._id)
          }
          disabled={isSelecting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          {isSelecting ? (
            <>
              <LoaderCircle
                className="w-4 h-4 animate-spin"
                aria-hidden="true"
              />

              Selecting...
            </>
          ) : (
            <>
              <HeartHandshake
                className="w-5 h-5"
                aria-hidden="true"
              />

              Select recipient
            </>
          )}
        </button>
      )}

    </article>
  );
}

export default ClaimCard;
