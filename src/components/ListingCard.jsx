import { Link } from "react-router-dom";
import { MapPin, Package, Clock, UserRound, ArrowRight } from "lucide-react";

import { formatDate } from "../utils/formatDate";

function ListingCard({ listing }) {
  return (
    <Link
      to={`/listings/${listing._id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-sage/10">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest shadow-sm">
          {listing.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h2 className="text-xl font-bold leading-snug line-clamp-2 group-hover:text-terracotta transition-colors">
          {listing.title}
        </h2>

        <p className="text-sm text-charcoal/70 leading-relaxed line-clamp-2">
          {listing.description}
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <div className="flex items-center gap-2 text-sm text-charcoal/70">
            <MapPin className="w-4 h-4 shrink-0 text-sage" aria-hidden="true" />

            <span>{listing.neighbourhood || "Local community"}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-charcoal/70">
            <Package
              className="w-4 h-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            <span>
              {listing.quantity} {listing.quantity === 1 ? "item" : "items"}
            </span>
          </div>

          {listing.requestDeadline && (
            <div className="flex items-start gap-2 rounded-lg bg-terracotta/10 px-3 py-2 text-xs text-forest">
              <Clock
                className="w-4 h-4 shrink-0 text-terracotta"
                aria-hidden="true"
              />

              <span>
                Requests close:{" "}
                <strong>{formatDate(listing.requestDeadline)}</strong>
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-sage/20 pt-4 mt-1">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage/15">
            <UserRound className="w-4 h-4 text-forest" aria-hidden="true" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs text-charcoal/60">Shared by</p>

            <p className="truncate text-sm font-bold text-forest">
              {listing.giver?.displayName || "Community member"}
            </p>
          </div>

          <ArrowRight
            className="w-5 h-5 shrink-0 text-forest transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

export default ListingCard;
