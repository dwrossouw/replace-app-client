
import { Link } from "react-router-dom";

import {
  MapPin,
  Package,
  UserRound,
  ChevronRight,
  Clock,
  CalendarCheck,
  Gift,
  HeartHandshake,
} from "lucide-react";

import { formatDate } from "../utils/formatDate";

const statusStyles = {
  available: {
    label: "Available",
    classes: "bg-sage/20 text-forest",
  },
  reserved: {
    label: "Reserved",
    classes: "bg-amber-100 text-amber-800",
  },
  completed: {
    label: "Collected",
    classes: "bg-forest text-cream",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-100 text-red-700",
  },
  expired: {
    label: "Expired",
    classes: "bg-gray-100 text-gray-600",
  },
};

function ListingInfo({ listingDetails }) {
  const status = statusStyles[listingDetails.status] || {
    label: listingDetails.status,
    classes: "bg-gray-100 text-gray-600",
  };

  const isAwaitingConfirmation =
    listingDetails.status === "available" &&
    Boolean(listingDetails.selectedClaim);

  return (
    <div className="flex flex-col gap-6">

      {/* Main treasure card */}

      <article className="overflow-hidden rounded-3xl border border-sage/20 bg-white shadow-sm">

        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Treasure photograph */}

          <div className="relative aspect-4/3 lg:aspect-auto lg:min-h-120 bg-sage/10 overflow-hidden">

            <img
              src={listingDetails.imageUrl}
              alt={listingDetails.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

          </div>

          {/* Treasure information */}

          <div className="flex flex-col gap-6 p-5 sm:p-8 lg:p-10">

            {/* Category and status */}

            <div className="flex flex-wrap items-center gap-2">

              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest">

                <Gift
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                />

                {listingDetails.category}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                  isAwaitingConfirmation
                    ? "bg-amber-100 text-amber-800"
                    : status.classes
                }`}
              >
                {isAwaitingConfirmation
                  ? "Awaiting confirmation"
                  : status.label}
              </span>

            </div>

            {/* Treasure title */}

            <div>

              <h1 className="text-3xl sm:text-4xl font-bold leading-tight wrap-break-word">
                {listingDetails.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">

                <div className="flex items-center gap-2 text-sm text-charcoal/70">
                  <MapPin
                    className="w-5 h-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />

                  <span>
                    {listingDetails.neighbourhood ||
                      "Local community"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-charcoal/70">
                  <Package
                    className="w-5 h-5 shrink-0 text-sage"
                    aria-hidden="true"
                  />

                  <span>
                    {listingDetails.quantity}{" "}
                    {listingDetails.quantity === 1
                      ? "item"
                      : "items"}
                  </span>
                </div>

              </div>

            </div>

            {/* Description */}

            <section className="border-t border-sage/20 pt-6">

              <h2 className="text-xl font-bold mb-3">
                About this treasure
              </h2>

              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed whitespace-pre-wrap wrap-break-word">
                {listingDetails.description}
              </p>

            </section>

            {/* Community member */}

            <section className="mt-auto border-t border-sage/20 pt-6">

              <div className="flex items-center gap-2 mb-4">
                <HeartHandshake
                  className="w-5 h-5 text-terracotta"
                  aria-hidden="true"
                />

                <h2 className="text-base font-bold">
                  Shared with kindness by
                </h2>
              </div>

              <div className="flex items-center gap-4 rounded-xl bg-sage/10 p-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/20">

                  <UserRound
                    className="w-6 h-6 text-forest"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                <div className="min-w-0 flex-1">

                  {listingDetails.giver?._id ? (
                    <Link
                      to={`/users/${listingDetails.giver._id}`}
                      className="inline-flex items-center gap-1 font-bold text-forest hover:text-terracotta transition-colors"
                    >
                      {listingDetails.giver.displayName ||
                        "Community member"}

                      <ChevronRight
                        className="w-4 h-4"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <p className="font-bold text-forest">
                      Community member
                    </p>
                  )}

                  {listingDetails.giver?.neighbourhood && (
                    <p className="mt-1 text-xs text-charcoal/60">
                      {listingDetails.giver.neighbourhood}
                    </p>
                  )}

                </div>

              </div>

            </section>

          </div>

        </div>

      </article>

      {/* Important deadlines */}

      <section
        aria-label="Important deadlines"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
      >

        {/* Request deadline */}

        <div className="flex items-start gap-4 rounded-2xl border border-sage/20 bg-white p-5 sm:p-6 shadow-sm">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terracotta/15">

            <Clock
              className="w-6 h-6 text-terracotta"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <div>
            <h2 className="text-base font-bold">
              Request deadline
            </h2>

            <p className="mt-2 text-sm sm:text-base font-bold text-forest">
              {listingDetails.requestDeadline
                ? formatDate(listingDetails.requestDeadline)
                : "Not specified"}
            </p>

            <p className="mt-1 text-xs text-charcoal/60 leading-relaxed">
              Requests must be submitted before this time
              while the treasure is open for requests.
            </p>
          </div>

        </div>

        {/* Collection deadline */}

        <div className="flex items-start gap-4 rounded-2xl border border-sage/20 bg-white p-5 sm:p-6 shadow-sm">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/15">

            <CalendarCheck
              className="w-6 h-6 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <div>
            <h2 className="text-base font-bold">
              Collection deadline
            </h2>

            <p className="mt-2 text-sm sm:text-base font-bold text-forest">
              {listingDetails.collectionDeadline
                ? formatDate(listingDetails.collectionDeadline)
                : "Not specified"}
            </p>

            <p className="mt-1 text-xs text-charcoal/60 leading-relaxed">
              The selected recipient must collect the
              treasure by this time.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default ListingInfo;
