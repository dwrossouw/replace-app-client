import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";

import {
  HeartHandshake,
  CircleAlert,
  RotateCcw,
  Clock,
  CheckCircle2,
  PartyPopper,
  Compass,
  Info,
  Gift,
} from "lucide-react";

import service from "../services/index.services";
import RequestForm from "./RequestForm";
import { formatDate } from "../utils/formatDate";
import CollectionDetails from "./CollectionDetails";
import LoadingSpinner from "../components/LoadingSpinner";

const claimStatusStyles = {
  pending: {
    label: "Pending",
    classes: "bg-amber-100 text-amber-800",
  },
  selected: {
    label: "Awaiting confirmation",
    classes: "bg-amber-100 text-amber-800",
  },
  confirmed: {
    label: "Confirmed",
    classes: "bg-sage/20 text-forest",
  },
  completed: {
    label: "Collected",
    classes: "bg-forest text-cream",
  },
  withdrawn: {
    label: "Withdrawn",
    classes: "bg-gray-100 text-gray-600",
  },
  declined: {
    label: "Declined",
    classes: "bg-gray-100 text-gray-600",
  },
  expired: {
    label: "Expired",
    classes: "bg-gray-100 text-gray-600",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-100 text-red-700",
  },
  not_selected: {
    label: "Not selected",
    classes: "bg-gray-100 text-gray-600",
  },
};

const closedClaimMessages = {
  withdrawn: {
    title: "Your request has been withdrawn",
    description: "You no longer have an active request for this treasure.",
  },
  declined: {
    title: "Collection declined",
    description: "You have declined the opportunity to collect this treasure.",
  },
  expired: {
    title: "Your request has expired",
    description:
      "The confirmation window has passed. Keep exploring your community for more treasures.",
  },
  cancelled: {
    title: "Your request has been cancelled",
    description:
      "This request is no longer active. There are always more treasures to discover.",
  },
  not_selected: {
    title: "This treasure has found a new home.",
    description:
      "Thank you for your interest. Keep exploring your community for more treasures!",
  },
};

function RecipientActions({ listingDetails, onSuccess }) {
  const listingId = listingDetails._id;

  // Claim states

  const [myClaim, setMyClaim] = useState(null);
  const [isClaimLoading, setIsClaimLoading] = useState(true);
  const [claimErrorMessage, setClaimErrorMessage] = useState(null);

  const [showRequestForm, setShowRequestForm] = useState(false);

  // Shared action state and synchronous duplicate-request guard
  const [activeAction, setActiveAction] = useState(null);
  const [actionErrorMessage, setActionErrorMessage] = useState(null);
  const actionLock = useRef(false);
  const isBusy = activeAction !== null;

  // Retrieve the recipient's existing claim

  const getMyClaim = useCallback(
    async (signal) => {
      setClaimErrorMessage(null);
      setIsClaimLoading(true);
      setMyClaim(null);

      try {
        const response = await service.get("/users/me/claims", { signal });

        const existingClaim = response.data.find(
          (claim) => claim.listing?._id === listingId,
        );

        if (!signal?.aborted) {
          setMyClaim(existingClaim || null);
        }
      } catch (error) {
        if (signal?.aborted) return;

        setClaimErrorMessage(
          error.response?.data?.message || "Unable to retrieve your claim.",
        );
      } finally {
        if (!signal?.aborted) {
          setIsClaimLoading(false);
        }
      }
    },
    [listingId],
  );

  useEffect(() => {
    const controller = new AbortController();

    setShowRequestForm(false);
    setActionErrorMessage(null);

    getMyClaim(controller.signal);

    return () => controller.abort();
  }, [getMyClaim]);

  // Listing deadlines

  const deadline = new Date(listingDetails.requestDeadline);

  const collectionDeadline = new Date(listingDetails.collectionDeadline);

  const isAcceptingRequests =
    listingDetails.status === "available" &&
    listingDetails.requestsOpen === true &&
    deadline.getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now();

  const canRequest = isAcceptingRequests && !isClaimLoading &&
    !claimErrorMessage && !myClaim;
  const canWithdraw = myClaim?.status === "pending";
  const canReactivate = myClaim?.status === "withdrawn" && isAcceptingRequests;
  const canDecline = myClaim?.status === "selected" &&
    listingDetails.status === "available" && !listingDetails.requestsOpen;
  const canConfirm = canDecline &&
    new Date(myClaim.confirmationDeadline).getTime() > Date.now() &&
    collectionDeadline.getTime() > Date.now();
  const canCancel = myClaim?.status === "confirmed" &&
    listingDetails.status === "reserved" && !listingDetails.requestsOpen;

  const actions = {
    withdraw: { allowed: canWithdraw, label: "Withdraw request", loading: "Withdrawing...", prompt: "Withdraw your request for this treasure?" },
    reactivate: { allowed: canReactivate, label: "Reactivate request", loading: "Reactivating...", prompt: `Reactivate your request? By confirming, you agree that you can collect this treasure before ${formatDate(listingDetails.collectionDeadline)} if selected.` },
    confirm: { allowed: canConfirm, label: "Confirm collection", loading: "Confirming..." },
    decline: { allowed: canDecline, label: "Decline collection", loading: "Declining...", prompt: "Decline this collection so the giver can choose another recipient?" },
    cancel: { allowed: canCancel, label: "Cancel collection", loading: "Cancelling...", prompt: "Cancel your confirmed collection? The treasure will be released for another recipient." },
  };

  const handleClaimSuccess = async () => {
    setShowRequestForm(false);
    await getMyClaim();
    await onSuccess?.();
  };

  const handleClaimAction = async (action) => {
    const config = actions[action];
    if (!myClaim || !config?.allowed || actionLock.current) return;
    if (config.prompt && !window.confirm(config.prompt)) return;

    actionLock.current = true;
    setActiveAction(action);
    setActionErrorMessage(null);
    try {
      await service.patch(`/claims/${myClaim._id}/${action}`,
        action === "reactivate" ? { collectionAcknowledged: true } : undefined);
    } catch (error) {
      setActionErrorMessage(error.response?.data?.message ||
        "Unable to update your request. Please try again.");
      actionLock.current = false;
      setActiveAction(null);
      return;
    }

    // Refresh only after the mutation succeeds; distinguish refresh failures.
    try {
      await getMyClaim();
      await onSuccess?.();
    } catch {
      setActionErrorMessage("Your request was updated, but the page could not refresh. Please reload.");
    } finally {
      actionLock.current = false;
      setActiveAction(null);
    }
  };

  const renderAction = (action, primary = false) => (
    <button
      type="button"
      onClick={() => handleClaimAction(action)}
      disabled={isBusy || !actions[action].allowed}
      className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest ${primary ? "bg-forest text-cream hover:bg-forest/90" : "border border-terracotta/50 bg-white text-charcoal hover:bg-terracotta/10"}`}
    >
      {activeAction === action ? <LoadingSpinner variant="inline" message={actions[action].loading} /> : actions[action].label}
    </button>
  );

  // Retrieve claim status information

  const status = myClaim
    ? claimStatusStyles[myClaim.status] || {
        label: myClaim.status,
        classes: "bg-gray-100 text-gray-600",
      }
    : null;

  const closedClaim = myClaim ? closedClaimMessages[myClaim.status] : null;

  return (
    <div className="flex flex-col gap-6">
      {/* Recipient panel heading */}

      <header className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/15">
          <HeartHandshake
            className="w-6 h-6 text-forest"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Your treasure journey
          </h2>

          <p className="mt-1 text-sm text-charcoal/70">
            Good things happen when we share.
          </p>
        </div>
      </header>

      {isClaimLoading ? (
        /* Claim loading state */

        <div className="flex flex-col items-center justify-center rounded-2xl bg-cream px-5">
          <LoadingSpinner
            variant="section"
            message="Checking your requests..."
          />
        </div>
      ) : claimErrorMessage ? (
        /* Claim retrieval error */

        <div className="flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5">
          <div
            role="alert"
            className="flex items-start gap-3 text-sm text-red-700"
          >
            <CircleAlert className="w-5 h-5 shrink-0" aria-hidden="true" />

            <p>{claimErrorMessage}</p>
          </div>

          <button
            type="button"
            onClick={() => getMyClaim()}
            disabled={isBusy}
            className="inline-flex self-start items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      ) : myClaim ? (
        /* Existing claim */

        <div className="flex flex-col gap-5">
          {/* Claim status */}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-charcoal/70">
              Your request status
            </p>

            <span
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${status.classes}`}
            >
              {status.label}
            </span>
          </div>

          {/* Pending request */}

          {myClaim.status === "pending" && (
            <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
              <Clock
                className="w-7 h-7 shrink-0 text-amber-700"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <div>
                <h3 className="text-lg font-bold text-amber-900">
                  Your request has been received!
                </h3>

                <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                  The giver will review the requests and choose a recipient.
                  Thank you for your patience.
                </p>
              </div>
            </div>
          )}

          {canWithdraw && renderAction("withdraw")}

          {/* Selected recipient */}

          {myClaim.status === "selected" && (
            <div className="flex flex-col gap-5 rounded-2xl border border-sage/30 bg-sage/10 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <PartyPopper
                  className="w-8 h-8 shrink-0 text-terracotta"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div>
                  <h3 className="text-xl font-bold">You've been selected!</h3>

                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                    Wonderful news! The giver has chosen you to receive this
                    treasure.
                  </p>
                </div>
              </div>

              {/* Confirmation deadline */}

              {myClaim.confirmationDeadline && (
                <div className="flex items-center gap-3 rounded-xl border border-sage/20 bg-white p-4">
                  <Clock
                    className="w-6 h-6 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="text-xs font-bold text-charcoal/60">
                      Confirm before
                    </p>

                    <p className="mt-1 text-sm font-bold text-forest">
                      {formatDate(myClaim.confirmationDeadline)}
                    </p>
                  </div>
                </div>
              )}

              {/* Confirm collection */}

              {canConfirm ? (
                renderAction("confirm", true)
              ) : (
                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                  <CircleAlert
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  />

                  <p>This request is no longer eligible for confirmation.</p>
                </div>
              )}

              {canDecline && renderAction("decline")}
            </div>
          )}

          {/* Confirmed recipient */}

          {myClaim.status === "confirmed" && (
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4 rounded-2xl border border-sage/30 bg-sage/10 p-5 sm:p-6">
                <CheckCircle2
                  className="w-8 h-8 shrink-0 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div>
                  <h3 className="text-xl font-bold">Collection confirmed!</h3>

                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                    This treasure has been reserved for you. Collection details
                    are available until the collection deadline.
                  </p>
                </div>
              </div>

              {collectionDeadline.getTime() > Date.now() && <CollectionDetails listingId={listingId} />}
              {canCancel && renderAction("cancel")}
            </div>
          )}

          {/* Successfully completed gift */}

          {myClaim.status === "completed" && (
            <div className="rounded-2xl border border-sage/30 bg-sage/10 px-5 py-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/20">
                <HeartHandshake
                  className="w-8 h-8 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold">
                A treasure has found its new home!
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal/70 leading-relaxed">
                We hope you enjoy your treasure. Thank you for being part of the
                RePlace community!
              </p>

              <p className="mt-5 font-heading italic font-medium text-forest">
                We Have More When We Share.
              </p>
            </div>
          )}

          {/* Inactive or unsuccessful claims */}

          {closedClaim && (
            <div className="flex flex-col gap-4 rounded-2xl border border-sage/20 bg-cream p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Gift
                  className="w-7 h-7 shrink-0 text-sage"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div>
                  <h3 className="text-lg font-bold">{closedClaim.title}</h3>

                  <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                    {closedClaim.description}
                  </p>
                </div>
              </div>

              {canReactivate && renderAction("reactivate", true)}

              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors"
              >
                <Compass className="w-5 h-5" aria-hidden="true" />
                Explore more treasures
              </Link>
            </div>
          )}
          {actionErrorMessage && (
            <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <CircleAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <p>{actionErrorMessage}</p>
            </div>
          )}
        </div>
      ) : canRequest ? (
        /* New request */

        showRequestForm ? (
          <RequestForm
            listingDetails={listingDetails}
            onCancel={() => setShowRequestForm(false)}
            onSuccess={handleClaimSuccess}
          />
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-xl font-bold">
                Give this treasure a new home
              </h3>

              <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                Interested in this treasure? Send a request to the community
                member who shared it.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-cream p-4">
              <Info className="w-5 h-5 shrink-0 text-sage" aria-hidden="true" />

              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                Submitting a request does not guarantee that you will receive
                the treasure. The giver will choose a recipient.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowRequestForm(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              Request this treasure
            </button>
          </div>
        )
      ) : (
        /* Requests closed */

        <div className="flex items-start gap-4 rounded-2xl border border-sage/20 bg-cream p-5 sm:p-6">
          <Clock
            className="w-7 h-7 shrink-0 text-sage"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <div>
            <h3 className="text-lg font-bold">Requests are now closed</h3>

            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              This treasure is no longer accepting new requests. Keep exploring
              your community for more treasures.
            </p>

            <Link
              to="/explore"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-terracotta transition-colors"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              Explore more treasures
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipientActions;
