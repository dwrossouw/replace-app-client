
import { Link } from "react-router-dom";

import {
  MapPin,
  Package,
  Clock,
  CalendarCheck,
  CircleCheck,
  LockKeyhole,
  Settings,
  ArrowRight,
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
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sage/20 bg-white shadow-sm hover:shadow-md transition-shadow duration-200">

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

      {/* Treasure information */}

      <div className="flex flex-1 flex-col gap-4 p-5">

        <StatusBadge status={listing.status} />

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

        {/* Request availability */}

        <div
          className={`flex items-center gap-2 rounded-xl p-3 text-xs font-bold ${
            isAcceptingRequests
              ? "bg-sage/15 text-forest"
              : "bg-gray-100 text-gray-600"
          }`}
        >

          {isAcceptingRequests ? (
            <>
              <CircleCheck
                className="w-4 h-4 shrink-0"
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

        {/* Listing deadlines */}

        <div className="mt-auto flex flex-col gap-3 rounded-xl bg-cream p-4">

          <div className="flex items-start gap-3">

            <Clock
              className="w-5 h-5 shrink-0 text-terracotta"
              aria-hidden="true"
            />

            <div>

              <p className="text-xs text-charcoal/60">
                Request deadline
              </p>

              <p className="mt-1 text-sm font-bold text-forest">
                {formatDate(listing.requestDeadline)}
              </p>

            </div>

          </div>

          <div className="border-t border-sage/20 pt-3 flex items-start gap-3">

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

        {/* Manage treasure */}

        <Link
          to={`/listings/${listing._id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors"
        >

          <Settings
            className="w-4 h-4"
            aria-hidden="true"
          />

          Manage treasure

          <ArrowRight
            className="w-4 h-4"
            aria-hidden="true"
          />

        </Link>

      </div>

    </article>
  );
}

export default MyListingCard;
