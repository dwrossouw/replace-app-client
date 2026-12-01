
import {
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";

import ListingInfo from "../components/ListingInfo";
import OwnerActions from "../components/OwnerActions";
import RecipientActions from "../components/RecipientActions";

function ListingDetailsPage() {
  const { loggedUser } = useContext(AuthContext);
  const { listingId } = useParams();

  const [listingDetails, setListingDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  // Retrieve the treasure details

  const getListingDetails = useCallback(
    async (showLoading = true, signal) => {
      setErrorMessage(null);

      if (showLoading) {
        setIsLoading(true);
      }

      try {
        const response = await service.get(
          `/listings/${listingId}`,
          { signal },
        );

        if (!signal?.aborted) {
          setListingDetails(response.data);
        }
      } catch (error) {
        if (signal?.aborted) return;

        if (error.response?.status >= 500) {
          setErrorMessage(
            "Something went wrong. Please try again.",
          );
        } else {
          setErrorMessage(
            error.response?.data?.message ||
              "Unable to retrieve the listing details.",
          );
        }
      } finally {
        if (showLoading && !signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [listingId],
  );

  useEffect(() => {
    const controller = new AbortController();

    getListingDetails(true, controller.signal);

    return () => controller.abort();
  }, [getListingDetails]);

  // Determine whether the current user owns the listing

  const isOwner =
    loggedUser._id === listingDetails?.giver?._id;

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="max-w-6xl mx-auto">

        {/* Back navigation */}

        <Link
          to="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-terracotta transition-colors"
        >
          <ArrowLeft
            className="w-5 h-5"
            aria-hidden="true"
          />

          Back to explore
        </Link>

        {isLoading ? (

          /* Loading state */

          <div
            role="status"
            className="flex min-h-80 flex-col items-center justify-center gap-4 py-12"
          >
            <LoaderCircle
              className="w-10 h-10 text-sage animate-spin"
              aria-hidden="true"
            />

            <h1 className="text-xl font-bold">
              Discovering this treasure...
            </h1>

            <p className="text-sm text-charcoal/60">
              Retrieving the treasure details.
            </p>
          </div>

        ) : errorMessage || !listingDetails ? (

          /* Error state */

          <div className="rounded-3xl border border-sage/20 bg-white p-8 sm:p-12 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <CircleAlert
                className="w-8 h-8 text-red-600"
                aria-hidden="true"
              />
            </div>

            <h1 className="text-2xl font-bold">
              Unable to load this treasure
            </h1>

            <p
              role="alert"
              className="mt-3 text-sm text-charcoal/70"
            >
              {errorMessage ||
                "Listing details could not be retrieved."}
            </p>

            <button
              type="button"
              onClick={() => getListingDetails()}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer"
            >
              <RotateCcw
                className="w-4 h-4"
                aria-hidden="true"
              />

              Try again
            </button>

          </div>

        ) : (

          /* Treasure details */

          <div className="flex flex-col gap-6 md:gap-8">

            <ListingInfo
              listingDetails={listingDetails}
            />

            {/* Owner or recipient actions */}

            <section
              aria-label={
                isOwner
                  ? "Manage your treasure"
                  : "Treasure requests"
              }
              className="rounded-3xl border border-sage/20 bg-white p-5 sm:p-8 shadow-sm"
            >
              {isOwner ? (
                <OwnerActions
                  listingDetails={listingDetails}
                  onSuccess={() => getListingDetails(false)}
                />
              ) : (
                <RecipientActions
                  listingDetails={listingDetails}
                  onSuccess={() => getListingDetails(false)}
                />
              )}
            </section>

          </div>

        )}

      </div>

    </main>
  );
}

export default ListingDetailsPage;
