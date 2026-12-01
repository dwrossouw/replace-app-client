
import { Link } from "react-router-dom";

import {
  MapPin,
  Package,
  Clock,
  CalendarCheck,
  HeartHandshake,
  CircleCheck,
  PackageX,
  ArrowRight,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";
import StatusBadge from "./StatusBadge";

const requestMessages = {
  pending:
    "Waiting for the giver to select a recipient.",
  confirmed:
    "Your collection is confirmed. View the treasure for your private collection details.",
  completed:
    "Your treasure has found a new home. Enjoy!",
  not_selected:
    "Another community member received this treasure.",
  withdrawn:
    "You have withdrawn your request.",
  declined:
    "You declined the collection invitation.",
  expired:
    "Your request has expired.",
  cancelled:
    "This request has been cancelled.",
};

function MyRequestCard({ claim }) {
  const listing = claim.listing;

  // Handle unavailable listing information

  if (!listing) {
    return (
      <article className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-sage/20 bg-white p-8 text-center">

        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">

          <PackageX
            className="w-8 h-8 text-gray-500"
            strokeWidth={1.5}
            aria-hidden="true"
          />

        </div>

        <h3 className="text-xl font-bold">
          Treasure no longer available
        </h3>

        <p className="text-sm text-charcoal/70">
          This treasure's information is no longer available,
          but your request remains in your history.
        </p>

        <StatusBadge
          status={claim.status}
          type="claim"
        />

      </article>
    );
  }

  const isSelected = claim.status === "selected";
  const isConfirmed = claim.status === "confirmed";
  const isCompleted = claim.status === "completed";

  const confirmationDeadlinePassed =
    isSelected &&
    Boolean(claim.confirmationDeadline) &&
    new Date(claim.confirmationDeadline).getTime() <= Date.now();

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow duration-200 ${
        isSelected
          ? "border-amber-300"
          : "border-sage/20"
      }`}
    >

      {/* Treasure image */}

      <div className="relative aspect-4/3 overflow-hidden bg-cream">

        <img
          src={listing.imageUrl}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        <span className="absolute top-3 left-3 rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest shadow-sm">
          {listing.category}
        </span>

      </div>

      {/* Request information */}

      <div className="flex flex-1 flex-col gap-4 p-5">

        <h3 className="text-xl font-bold line-clamp-2">
          {listing.title}
        </h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-charcoal/70">

          <span className="inline-flex items-center gap-2">

            <MapPin
              className="w-4 h-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            {listing.neighbourhood || "Local community"}

          </span>

          <span className="inline-flex items-center gap-2">

            <Package
              className="w-4 h-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            {listing.quantity}{" "}
            {listing.quantity === 1 ? "item" : "items"}

          </span>

        </div>

        {/* Listing and request statuses */}

        <div className="flex flex-wrap gap-x-5 gap-y-3">

          <div className="flex flex-col gap-1.5">

            <p className="text-xs text-charcoal/60">
              Treasure status
            </p>

            <StatusBadge status={listing.status} />

          </div>

          <div className="flex flex-col gap-1.5">

            <p className="text-xs text-charcoal/60">
              Your request
            </p>

            <StatusBadge
              status={claim.status}
              type="claim"
            />

          </div>

        </div>

        {/* Selected request */}

        {isSelected ? (

          <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

            <div className="flex items-center gap-2">

              <HeartHandshake
                className="w-5 h-5 shrink-0 text-amber-800"
                aria-hidden="true"
              />

              <p className="text-sm font-bold text-amber-800">
                {confirmationDeadlinePassed
                  ? "Confirmation window has ended"
                  : "You've been selected!"}
              </p>

            </div>

            <p className="text-xs text-amber-800 leading-relaxed">
              {confirmationDeadlinePassed
                ? "View your request for its latest collection status."
                : "Confirm your collection before the confirmation deadline."}
            </p>

            {claim.confirmationDeadline && (
              <div>

                <p className="text-xs text-amber-800">
                  Confirm before
                </p>

                <p className="mt-1 text-sm font-bold text-amber-900">
                  {formatDate(claim.confirmationDeadline)}
                </p>

              </div>
            )}

          </div>

        ) : requestMessages[claim.status] ? (

          /* Other request status messages */

          <div
            className={`flex items-start gap-3 rounded-xl p-4 ${
              isConfirmed || isCompleted
                ? "bg-sage/15 text-forest"
                : "bg-cream text-charcoal/70"
            }`}
          >

            {isConfirmed || isCompleted ? (
              <CircleCheck
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <HeartHandshake
                className="w-5 h-5 shrink-0 text-sage"
                aria-hidden="true"
              />
            )}

            <p className="text-xs leading-relaxed">
              {requestMessages[claim.status]}
            </p>

          </div>

        ) : null}

        {/* Request dates */}

        <div className="mt-auto flex flex-col gap-3 rounded-xl bg-cream p-4">

          <div className="flex items-start gap-3">

            <Clock
              className="w-5 h-5 shrink-0 text-terracotta"
              aria-hidden="true"
            />

            <div>

              <p className="text-xs text-charcoal/60">
                Requested on
              </p>

              <p className="mt-1 text-sm font-bold text-forest">
                {formatDate(claim.createdAt)}
              </p>

            </div>

          </div>

          <div className="flex items-start gap-3 border-t border-sage/20 pt-3">

            <CalendarCheck
              className="w-5 h-5 shrink-0 text-sage"
              aria-hidden="true"
            />

            <div>

              <p className="text-xs text-charcoal/60">
                Collection deadline
              </p>

              <p className="mt-1 text-sm font-bold text-forest">
                {formatDate(listing.collectionDeadline)}
              </p>

            </div>

          </div>

        </div>

        {/* View request */}

        <Link
          to={`/listings/${listing._id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors"
        >

          View request

          <ArrowRight
            className="w-4 h-4"
            aria-hidden="true"
          />

        </Link>

      </div>

    </article>
  );
}

export default MyRequestCard;
