
import { useState } from "react";

import {
  MessageCircle,
  MapPin,
  CalendarCheck,
  PackageCheck,
  LockKeyhole,
  Send,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";

function RequestForm({
  listingDetails,
  onCancel,
  onSuccess,
}) {
  const [message, setMessage] = useState("");

  const [collectionAcknowledged, setCollectionAcknowledged] =
    useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState(null);

  // Submit the request

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage(null);

    // Validate collection acknowledgement

    if (!collectionAcknowledged) {
      setErrorMessage(
        "Please acknowledge the collection requirements.",
      );

      return;
    }

    // Prepare the request body

    const body = {
      message: message.trim() || undefined,
      collectionAcknowledged,
    };

    // Submit the claim

    try {
      setIsSubmitting(true);

      await service.post(
        `/listings/${listingDetails._id}/claims`,
        body,
      );

      await onSuccess();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to submit your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 border-t border-sage/20 pt-6">

      {/* Request form heading */}

      <header>
        <h3 className="text-xl sm:text-2xl font-bold">
          Request this treasure
        </h3>

        <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
          A few kind words can make a meaningful
          connection.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6"
      >

        {/* Optional personal message */}

        <div className="flex flex-col gap-2">

          <label
            htmlFor="message"
            className="flex flex-wrap items-center gap-2 text-sm font-bold text-forest"
          >

            <MessageCircle
              className="w-4 h-4 text-sage"
              aria-hidden="true"
            />

            Message to the giver

            <span className="text-xs font-normal text-charcoal/50">
              (optional)
            </span>

          </label>

          <textarea
            id="message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={500}
            rows={5}
            placeholder="Tell the giver why you would appreciate this treasure..."
            disabled={isSubmitting}
            aria-describedby="messageHelp messageCount"
            className="w-full min-h-32 resize-y rounded-xl border border-sage/40 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-all duration-200 focus:border-sage focus:ring-2 focus:ring-sage/30 disabled:opacity-60"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">

            <p
              id="messageHelp"
              className="text-xs text-charcoal/60"
            >
              Share a little kindness.
            </p>

            <p
              id="messageCount"
              className={`text-xs ${
                message.length === 500
                  ? "font-bold text-forest"
                  : "text-charcoal/60"
              }`}
            >
              {message.length}/500 characters
            </p>

          </div>

        </div>

        {/* Collection information */}

        <section className="flex flex-col gap-5 rounded-2xl border border-sage/20 bg-sage/10 p-5 sm:p-6">

          <div className="flex items-center gap-3">

            <PackageCheck
              className="w-6 h-6 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <h4 className="text-lg font-bold">
              Collection information
            </h4>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {/* Collection area */}

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                <MapPin
                  className="w-5 h-5 text-terracotta"
                  aria-hidden="true"
                />

              </div>

              <div>
                <p className="text-xs font-bold text-charcoal/60">
                  Collection area
                </p>

                <p className="mt-1 text-sm font-bold text-forest">
                  {listingDetails.neighbourhood ||
                    "Local community"}
                </p>
              </div>

            </div>

            {/* Collection deadline */}

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">

                <CalendarCheck
                  className="w-5 h-5 text-forest"
                  aria-hidden="true"
                />

              </div>

              <div>
                <p className="text-xs font-bold text-charcoal/60">
                  Collect before
                </p>

                <p className="mt-1 text-sm font-bold text-forest">
                  {formatDate(
                    listingDetails.collectionDeadline,
                  )}
                </p>
              </div>

            </div>

          </div>

          {/* Collection privacy notice */}

          <div className="flex items-start gap-3 border-t border-sage/30 pt-4">

            <LockKeyhole
              className="w-4 h-4 shrink-0 text-forest"
              aria-hidden="true"
            />

            <p className="text-xs text-charcoal/70 leading-relaxed">
              Exact collection details will only be
              shared with the confirmed recipient.
            </p>

          </div>

        </section>

        {/* Collection acknowledgement */}

        <div
          className={`rounded-xl border p-4 sm:p-5 transition-colors duration-200 ${
            collectionAcknowledged
              ? "border-sage bg-sage/10"
              : "border-sage/20 bg-cream"
          }`}
        >

          <label
            htmlFor="collectionAcknowledged"
            className="flex items-start gap-3 cursor-pointer"
          >

            <input
              type="checkbox"
              id="collectionAcknowledged"
              name="collectionAcknowledged"
              checked={collectionAcknowledged}
              onChange={(e) =>
                setCollectionAcknowledged(
                  e.target.checked,
                )
              }
              disabled={isSubmitting}
              required
              className="mt-0.5 h-5 w-5 shrink-0 accent-forest cursor-pointer disabled:cursor-not-allowed"
            />

            <span className="text-sm text-charcoal leading-relaxed">

              <span className="mb-1 block font-bold text-forest">
                Collection commitment
              </span>

              I understand the collection area and
              confirm that I can collect the treasure
              before the deadline.

            </span>

          </label>

        </div>

        {/* Error message */}

        {errorMessage && (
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
        )}

        {/* Form controls */}

        <div className="flex flex-col sm:flex-row gap-3">

          <button
            type="submit"
            disabled={
              isSubmitting || !collectionAcknowledged
            }
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >

            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="w-5 h-5 animate-spin"
                  aria-hidden="true"
                />

                Submitting request...
              </>
            ) : (
              <>
                <Send
                  className="w-5 h-5"
                  aria-hidden="true"
                />

                Submit request
              </>
            )}

          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex items-center justify-center rounded-xl border border-sage/50 px-6 py-3.5 font-bold text-forest hover:bg-sage/10 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default RequestForm;
