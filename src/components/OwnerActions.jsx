
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Settings,
  Pencil,
  Users,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  LoaderCircle,
  RotateCcw,
  LockKeyhole,
  XCircle,
  CheckCircle2,
  HeartHandshake,
  PackageCheck,
} from "lucide-react";

import ManageRequests from "./ManageRequests";
import service from "../services/index.services";
import useListingClaims from "../hooks/useListingClaims";
import getListingPermissions from "../utils/listingPermissions";

function OwnerActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;

  // Retrieve claim information

  const {
    claims,
    isClaimsLoading,
    claimsErrorMessage,
    getClaims,
  } = useListingClaims(listingId);

  // Local component states

  const [showManageRequests, setShowManageRequests] =
    useState(false);

  const [activeAction, setActiveAction] = useState(null);

  const [actionErrorMessage, setActionErrorMessage] =
    useState(null);

  // Derived action states

  const isProcessing = activeAction !== null;
  const isSelecting = activeAction === "selecting";
  const isCancelling = activeAction === "cancelling";
  const isCompleting = activeAction === "completing";

  // Determine permitted owner actions

  const {
    hasClaims,
    claimsReady,
    isAvailable,
    isCompleted,
    isCancelled,
    canEdit,
    canCancel,
    canSelectRecipient,
    canComplete,
  } = getListingPermissions(
    listingDetails,
    claims,
    isClaimsLoading,
    claimsErrorMessage,
    isProcessing,
  );

  // Select a recipient

  const handleSelectRecipient = async (claimId) => {
    if (!canSelectRecipient || isProcessing) return;

    setActionErrorMessage(null);
    setActiveAction("selecting");

    try {
      await service.patch(`/claims/${claimId}/select`);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to select this recipient. Please try again.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  // Cancel the listing

  const handleCancelListing = async () => {
    if (!canCancel || isProcessing) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this listing? " +
        "All pending requests will be cancelled and affected " +
        "community members will be notified. " +
        "This action cannot be undone.",
    );

    if (!confirmed) return;

    setActionErrorMessage(null);
    setActiveAction("cancelling");

    try {
      await service.delete(`/listings/${listingId}`);

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to cancel this listing. Please try again.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  // Mark the listing as successfully collected

  const handleCompleteListing = async () => {
    if (!canComplete || isProcessing) return;

    const confirmed = window.confirm(
      "Has the recipient successfully collected this treasure?",
    );

    if (!confirmed) return;

    setActionErrorMessage(null);
    setActiveAction("completing");

    try {
      await service.patch(`/listings/${listingId}/complete`);

      setShowManageRequests(false);

      await getClaims();
      await onSuccess();
    } catch (error) {
      setActionErrorMessage(
        error.response?.data?.message ||
          "Unable to complete this gift. Please try again.",
      );
    } finally {
      setActiveAction(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Management panel heading */}

      <header className="flex items-start gap-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/15">
          <Settings
            className="w-6 h-6 text-forest"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Manage your treasure
          </h2>

          <p className="mt-1 text-sm text-charcoal/70 leading-relaxed">
            Help your treasure find its next home and
            manage requests from your community.
          </p>
        </div>

      </header>

      {/* Claim retrieval status */}

      {isClaimsLoading && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl bg-sage/10 p-4 text-sm text-forest"
        >
          <LoaderCircle
            className="w-5 h-5 shrink-0 animate-spin"
            aria-hidden="true"
          />

          Retrieving request information...
        </div>
      )}

      {/* Claim retrieval error */}

      {claimsErrorMessage && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4">

          <div className="flex items-start gap-3 text-sm text-red-700">
            <CircleAlert
              className="w-5 h-5 shrink-0"
              aria-hidden="true"
            />

            <p role="alert">{claimsErrorMessage}</p>
          </div>

          <button
            type="button"
            onClick={() => getClaims()}
            disabled={isProcessing}
            className="inline-flex self-start items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <RotateCcw
              className="w-4 h-4"
              aria-hidden="true"
            />

            Try again
          </button>

        </div>
      )}

      {/* Shared action error */}

      {actionErrorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <CircleAlert
            className="w-5 h-5 shrink-0"
            aria-hidden="true"
          />

          <p>{actionErrorMessage}</p>
        </div>
      )}

      {/* Completed listing message */}

      {isCompleted && (
        <div className="flex items-start gap-4 rounded-2xl border border-sage/30 bg-sage/10 p-5 sm:p-6">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage/20">
            <CheckCircle2
              className="w-7 h-7 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold">
              Gift successfully completed!
            </h3>

            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              Thank you for sharing with your community and
              giving this treasure a new home.
            </p>

            <div className="mt-3 flex items-center gap-2 text-sm font-bold text-forest">
              <HeartHandshake
                className="w-5 h-5 text-terracotta"
                aria-hidden="true"
              />

              Small gifts. Meaningful impact.
            </div>
          </div>

        </div>
      )}

      {/* Cancelled listing message */}

      {isCancelled && (
        <div className="flex items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:p-6">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100">
            <XCircle
              className="w-7 h-7 text-red-600"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-red-700">
              Listing cancelled
            </h3>

            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              This treasure is no longer available to the
              community. Any pending requests have been
              cancelled.
            </p>
          </div>

        </div>
      )}

      {/* Edit and cancel controls */}

      {(canEdit || canCancel || isCancelling) && (
        <div className="flex flex-col sm:flex-row gap-3">

          {canEdit && (
            <Link
              to={`/listings/${listingId}/edit`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-forest px-5 py-3 text-sm font-bold text-forest hover:bg-sage/10 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <Pencil
                className="w-4 h-4"
                aria-hidden="true"
              />

              Edit treasure
            </Link>
          )}

          {(canCancel || isCancelling) && (
            <button
              type="button"
              onClick={handleCancelListing}
              disabled={isProcessing}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-300 px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
            >
              {isCancelling ? (
                <>
                  <LoaderCircle
                    className="w-4 h-4 animate-spin"
                    aria-hidden="true"
                  />

                  Cancelling...
                </>
              ) : (
                <>
                  <XCircle
                    className="w-4 h-4"
                    aria-hidden="true"
                  />

                  Cancel listing
                </>
              )}
            </button>
          )}

        </div>
      )}

      {/* Explain editing restrictions */}

      {claimsReady && isAvailable && hasClaims && (
        <div className="flex items-start gap-3 rounded-xl border border-sage/20 bg-cream p-4">

          <LockKeyhole
            className="w-5 h-5 shrink-0 text-forest"
            aria-hidden="true"
          />

          <div>
            <p className="text-sm font-bold text-forest">
              Editing is no longer available
            </p>

            <p className="mt-1 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
              This treasure has already received requests.
              To ensure fairness to community members, its
              details can no longer be edited.
            </p>
          </div>

        </div>
      )}

      {/* Mark as collected */}

      {(canComplete || isCompleting) && (
        <div className="flex flex-col gap-4 rounded-2xl border border-sage/30 bg-sage/10 p-5 sm:p-6">

          <div className="flex items-start gap-3">

            <PackageCheck
              className="w-7 h-7 shrink-0 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <div>
              <h3 className="text-lg font-bold">
                Ready for collection
              </h3>

              <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                Your selected recipient has confirmed the
                treasure. Once they have collected it, mark
                the gift as successfully completed.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleCompleteListing}
            disabled={isProcessing}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            {isCompleting ? (
              <>
                <LoaderCircle
                  className="w-5 h-5 animate-spin"
                  aria-hidden="true"
                />

                Completing...
              </>
            ) : (
              <>
                <CheckCircle2
                  className="w-5 h-5"
                  aria-hidden="true"
                />

                Mark as collected
              </>
            )}
          </button>

        </div>
      )}

      {/* Manage community requests */}

      <div className="flex flex-col gap-5">

        <button
          type="button"
          disabled={isProcessing}
          aria-expanded={showManageRequests}
          aria-controls="communityRequests"
          onClick={() =>
            setShowManageRequests((previous) => !previous)
          }
          className="flex w-full items-center gap-3 rounded-xl bg-forest px-4 sm:px-5 py-4 text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <Users
            className="w-5 h-5 shrink-0"
            aria-hidden="true"
          />

          <span className="flex-1 text-left text-sm sm:text-base font-bold">
            {showManageRequests
              ? "Hide requests"
              : "Manage requests"}
          </span>

          {claimsReady && (
            <span className="rounded-full bg-cream/15 px-3 py-1 text-xs font-bold">
              {claims.length}{" "}
              {claims.length === 1 ? "request" : "requests"}
            </span>
          )}

          {showManageRequests ? (
            <ChevronUp
              className="w-5 h-5 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              className="w-5 h-5 shrink-0"
              aria-hidden="true"
            />
          )}
        </button>

        <div
          id="communityRequests"
          hidden={!showManageRequests}
        >
          {showManageRequests && (
            <ManageRequests
              claims={claims}
              isLoading={isClaimsLoading}
              errorMessage={claimsErrorMessage}
              handleSelectRecipient={handleSelectRecipient}
              isSelecting={isSelecting}
              canSelectRecipient={canSelectRecipient}
            />
          )}
        </div>

      </div>

    </div>
  );
}

export default OwnerActions;
