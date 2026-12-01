
import {
  Users,
  LoaderCircle,
  CircleAlert,
  HeartHandshake,
} from "lucide-react";

import ClaimCard from "./ClaimCard";

function ManageRequests({
  claims,
  isLoading,
  errorMessage,
  handleSelectRecipient,
  isSelecting,
  canSelectRecipient,
}) {
  return (
    <div className="flex flex-col gap-5">

      {/* Community requests heading */}

      <header className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <div className="flex items-center gap-2">

            <Users
              className="w-5 h-5 text-forest"
              aria-hidden="true"
            />

            <h3 className="text-xl font-bold">
              Community requests
            </h3>

          </div>

          <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
            Get to know the community members interested
            in giving your treasure a new home.
          </p>
        </div>

        {!isLoading && !errorMessage && (
          <span className="rounded-full bg-sage/15 px-3 py-1.5 text-xs font-bold text-forest">
            {claims.length}{" "}
            {claims.length === 1 ? "request" : "requests"}
          </span>
        )}

      </header>

      {/* Recipient selection progress */}

      {isSelecting && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl bg-sage/10 p-4 text-sm font-bold text-forest"
        >
          <LoaderCircle
            className="w-5 h-5 shrink-0 animate-spin"
            aria-hidden="true"
          />

          Selecting recipient...
        </div>
      )}

      {isLoading ? (

        /* Loading state */

        <div
          role="status"
          className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-cream py-10 px-5"
        >
          <LoaderCircle
            className="w-8 h-8 text-sage animate-spin"
            aria-hidden="true"
          />

          <p className="text-sm font-bold text-forest">
            Loading community requests...
          </p>
        </div>

      ) : errorMessage ? (

        /* Error state */

        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <CircleAlert
            className="w-5 h-5 shrink-0"
            aria-hidden="true"
          />

          <p>{errorMessage}</p>
        </div>

      ) : claims.length === 0 ? (

        /* Empty state */

        <div className="rounded-2xl border border-dashed border-sage/40 bg-cream/60 px-5 py-10 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/15">

            <HeartHandshake
              className="w-8 h-8 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <h3 className="text-xl font-bold">
            No requests just yet
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/70 leading-relaxed">
            Every treasure has the potential to make
            someone's day. When community members send
            a request, you'll find it here.
          </p>

        </div>

      ) : (

        /* Community request cards */

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {claims.map((claim) => (
            <ClaimCard
              key={claim._id}
              claim={claim}
              handleSelectRecipient={handleSelectRecipient}
              isSelecting={isSelecting}
              canSelectRecipient={canSelectRecipient}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default ManageRequests;
