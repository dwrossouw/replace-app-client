
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

import {
  Gift,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

import service from "../services/index.services";
import MyListingCard from "./MyListingCard";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const getMyListings = useCallback(async (signal) => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await service.get(
        "/users/me/listings",
        { signal },
      );

      if (!signal.aborted) {
        setListings(response.data);
      }
    } catch (error) {
      if (signal.aborted) return;

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve your listings.",
      );
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getMyListings(controller.signal);

    return () => controller.abort();
  }, [getMyListings, refreshKey]);

  return (
    <div className="flex flex-col gap-6">

      {/* Section heading */}

      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>

          <h2 className="text-2xl sm:text-3xl font-bold">
            Treasures you've shared
          </h2>

          <p className="mt-2 text-sm text-charcoal/70">
            Manage the treasures you share with your community.
          </p>

        </div>

        {!isLoading && !errorMessage && (
          <span className="w-fit rounded-full bg-sage/15 px-4 py-2 text-sm font-bold text-forest">
            {listings.length}{" "}
            {listings.length === 1 ? "treasure" : "treasures"}
          </span>
        )}

      </header>

      {isLoading ? (

        /* Loading state */

        <div
          role="status"
          className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-sage/20 bg-white px-6 py-16"
        >

          <LoaderCircle
            className="w-10 h-10 text-sage animate-spin"
            aria-hidden="true"
          />

          <p className="text-sm font-bold text-forest">
            Loading your treasures...
          </p>

        </div>

      ) : errorMessage ? (

        /* Error state */

        <div className="flex flex-col items-center gap-4 rounded-3xl border border-sage/20 bg-white p-8 text-center">

          <CircleAlert
            className="w-10 h-10 text-red-600"
            aria-hidden="true"
          />

          <h3 className="text-xl font-bold">
            Unable to load your treasures
          </h3>

          <p
            role="alert"
            className="text-sm text-charcoal/70"
          >
            {errorMessage}
          </p>

          <button
            type="button"
            onClick={() =>
              setRefreshKey((previous) => previous + 1)
            }
            className="inline-flex items-center gap-2 rounded-xl border border-sage/40 px-5 py-3 text-sm font-bold text-forest hover:bg-sage/10 transition-colors cursor-pointer"
          >

            <RotateCcw
              className="w-4 h-4"
              aria-hidden="true"
            />

            Try again

          </button>

        </div>

      ) : listings.length === 0 ? (

        /* Empty state */

        <div className="flex flex-col items-center gap-5 rounded-3xl border-2 border-dashed border-sage/30 bg-white px-6 py-14 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sage/15">

            <Gift
              className="w-10 h-10 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <h3 className="text-2xl font-bold">
            Every treasure has a story.
          </h3>

          <p className="max-w-md text-sm text-charcoal/70 leading-relaxed">
            You haven't shared any treasures yet.
            Give something you no longer need a new home
            and make someone's day a little brighter.
          </p>

          <Link
            to="/listings/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 font-bold text-cream hover:bg-forest/90 transition-colors"
          >

            Share your first treasure

            <ArrowRight
              className="w-5 h-5"
              aria-hidden="true"
            />

          </Link>

        </div>

      ) : (

        /* Treasures grid */

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

          {listings.map((listing) => (
            <MyListingCard
              key={listing._id}
              listing={listing}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default MyListings;
