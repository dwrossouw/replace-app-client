
import { Link } from "react-router-dom";

import {
  MapPin,
  Package,
  Clock,
  CalendarCheck,
  HeartHandshake,
  PackageX,
  ChevronRight,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";
import StatusBadge from "./StatusBadge";

function MyRequestCard({ claim }) {
  const listing = claim.listing;

  // Handle unavailable listing information

  if (!listing) {
    return (
      <article className="flex items-start gap-4 rounded-2xl border border-sage/20 bg-white p-4 sm:p-5 shadow-sm">

        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gray-100">
          <PackageX
            className="w-9 h-9 text-gray-500"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">

          <h3 className="text-lg font-bold">
            Treasure no longer available
          </h3>

          <p className="text-xs text-charcoal/70">
            Your request remains in your history.
          </p>

          <div className="self-start">
            <StatusBadge
              status={claim.status}
              type="claim"
            />
          </div>

        </div>

      </article>
    );
  }

  const isSelected = claim.status === "selected";

  const confirmationDeadlinePassed =
    isSelected &&
    Boolean(claim.confirmationDeadline) &&
    new Date(claim.confirmationDeadline).getTime() <= Date.now();

  return (
    <article
      className={`flex min-w-0 flex-col gap-3 rounded-2xl border bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow duration-200 ${
        isSelected
          ? "border-amber-300"
          : "border-sage/20"
      }`}
    >

      {/* Treasure overview */}

      <div className="flex items-start gap-3 sm:gap-4">

        {/* Treasure thumbnail */}

        <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-cream">

          <img
            src={listing.imageUrl}
            alt={listing.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />

        </div>

        {/* Treasure information */}

        <div className="flex min-w-0 flex-1 flex-col gap-2">

          <p className="text-xs font-semibold text-charcoal/60">
            {listing.category}
          </p>

          <h3 className="text-lg sm:text-xl font-bold line-clamp-2 wrap-break-word">
            {listing.title}
          </h3>

          {/* Neighbourhood and quantity */}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-charcoal/70">

            <span className="inline-flex items-center gap-1">

              <MapPin
                className="w-3.5 h-3.5 shrink-0 text-sage"
                aria-hidden="true"
              />

              {listing.neighbourhood || "Local community"}

            </span>

            <span className="inline-flex items-center gap-1">

              <Package
                className="w-3.5 h-3.5 shrink-0 text-sage"
                aria-hidden="true"
              />

              {listing.quantity}{" "}
              {listing.quantity === 1 ? "item" : "items"}

            </span>

          </div>

          {/* Request and treasure statuses */}

          <div className="flex flex-wrap items-start gap-x-3 gap-y-2">

            <div className="flex min-w-0 flex-col items-start gap-1">

              <p className="text-xs text-charcoal/60">
                Your request
              </p>

              <StatusBadge
                status={claim.status}
                type="claim"
              />

            </div>

            <div className="flex min-w-0 flex-col items-start gap-1">

              <p className="text-xs text-charcoal/60">
                Treasure
              </p>

              <StatusBadge status={listing.status} />

            </div>

          </div>

        </div>

      </div>

      {/* Confirmation reminder */}

      {isSelected && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">

          <HeartHandshake
            className="w-5 h-5 shrink-0 text-amber-800"
            aria-hidden="true"
          />

          <div className="flex min-w-0 flex-col gap-1">

            <p className="text-xs font-bold text-amber-800">
              {confirmationDeadlinePassed
                ? "Confirmation window has ended"
                : "You've been selected!"}
            </p>

            {confirmationDeadlinePassed ? (

              <p className="text-xs text-amber-800">
                View your request for the latest status.
              </p>

            ) : claim.confirmationDeadline ? (

              <p className="text-xs text-amber-800">
                Confirm before{" "}
                <span className="font-bold">
                  {formatDate(claim.confirmationDeadline)}
                </span>
              </p>

            ) : (

              <p className="text-xs text-amber-800">
                View your request to confirm your collection.
              </p>

            )}

          </div>

        </div>
      )}

      {/* Request dates */}

      <div className="grid grid-cols-2 gap-3 border-t border-sage/20 pt-3">

        {/* Requested on */}

        <div className="min-w-0 text-left">

          <p className="flex items-center justify-start gap-1.5 text-xs text-charcoal/60">

            <Clock
              className="w-4 h-4 shrink-0 text-terracotta"
              aria-hidden="true"
            />

            Requested on

          </p>

          <p className="mt-1 text-xs font-bold text-forest">
            {formatDate(claim.createdAt)}
          </p>

        </div>

        {/* Collection deadline */}

        <div className="min-w-0 text-right">

          <p className="flex items-center justify-end gap-1.5 text-xs text-charcoal/60">

            <CalendarCheck
              className="w-4 h-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            Collection deadline

          </p>

          <p className="mt-1 text-xs font-bold text-forest">
            {formatDate(listing.collectionDeadline)}
          </p>

        </div>

      </div>

      {/* View request */}

      <div className="flex justify-end">

        <Link
          to={`/listings/${listing._id}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-xs sm:text-sm font-bold text-cream hover:bg-forest/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >

          View request

          <ChevronRight
            className="w-4 h-4"
            aria-hidden="true"
          />

        </Link>

      </div>

    </article>
  );
}

export default MyRequestCard;
