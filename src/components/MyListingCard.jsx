
import { Link } from "react-router-dom";

import {
  MapPin,
  Package,
  Clock,
  CalendarCheck,
  CircleCheck,
  LockKeyhole,
  ChevronRight,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";
import StatusBadge from "./StatusBadge";

function MyListingCard({ listing }) {
  const isAcceptingRequests =
    listing.status === "available" &&
    listing.requestsOpen &&
    new Date(listing.requestDeadline).getTime() > Date.now() &&
    new Date(listing.collectionDeadline).getTime() > Date.now();

  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-2xl border border-sage/20 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow duration-200">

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

          {/* Treasure status */}

          <div className="self-start">
            <StatusBadge status={listing.status} />
          </div>

        </div>

      </div>

      {/* Request availability */}

      <div
        className={`flex items-center gap-2 text-xs font-bold ${
          isAcceptingRequests
            ? "text-forest"
            : "text-charcoal/50"
        }`}
      >

        {isAcceptingRequests ? (
          <>
            <CircleCheck
              className="w-4 h-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            Accepting requests
          </>
        ) : (
          <>
            <LockKeyhole
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            />

            Requests closed
          </>
        )}

      </div>

      {/* Deadlines */}

      <div className="grid grid-cols-2 gap-3 border-t border-sage/20 pt-3">

        {/* Request deadline */}

        <div className="min-w-0 text-left">

          <p className="flex items-center justify-start gap-1.5 text-xs text-charcoal/60">

            <Clock
              className="w-4 h-4 shrink-0 text-terracotta"
              aria-hidden="true"
            />

            Request deadline

          </p>

          <p className="mt-1 text-xs font-bold text-forest">
            {formatDate(listing.requestDeadline)}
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

      {/* Manage treasure */}

      <div className="flex justify-end">

        <Link
          to={`/listings/${listing._id}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-xs sm:text-sm font-bold text-cream hover:bg-forest/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >

          Manage treasure

          <ChevronRight
            className="w-4 h-4"
            aria-hidden="true"
          />

        </Link>

      </div>

    </article>
  );
}

export default MyListingCard;
