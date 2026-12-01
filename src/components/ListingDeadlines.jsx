
import {
  CalendarClock,
  CalendarCheck,
  Clock,
  Info,
} from "lucide-react";

import ListingFormSectionHeader from "./ListingFormSectionHeader";

import {
  sectionClasses,
  labelClasses,
  inputClasses,
  helperClasses,
} from "../utils/listingFormStyles";

const requestOptions = [
  { value: "6", label: "6 hours" },
  { value: "12", label: "12 hours" },
  { value: "24", label: "24 hours" },
  { value: "custom", label: "Custom" },
];

function ListingDeadlines({
  requestWindow,
  setRequestWindow,
  customRequestDeadline,
  setCustomRequestDeadline,
  collectionDeadline,
  setCollectionDeadline,
}) {
  return (
    <section className={sectionClasses}>

      <ListingFormSectionHeader
        icon={CalendarClock}
        step={4}
        title="Set your sharing schedule"
        description="Give your neighbours enough time to discover, request and collect your treasure."
      />

      {/* Request window */}

      <fieldset className="min-w-0 flex flex-col gap-4">

        <legend className="mb-3 text-sm font-bold text-forest">
          How long should requests remain open?
        </legend>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

          {requestOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                setRequestWindow(option.value)
              }
              aria-pressed={
                requestWindow === option.value
              }
              className={`rounded-xl border px-3 py-3.5 text-sm font-bold transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest ${
                requestWindow === option.value
                  ? "border-forest bg-forest text-cream"
                  : "border-sage/40 bg-white text-forest hover:bg-sage/10"
              }`}
            >
              {option.label}
            </button>
          ))}

        </div>

        {requestWindow === "custom" ? (

          /* Custom request deadline */

          <div>

            <label
              htmlFor="customRequestDeadline"
              className={labelClasses}
            >
              Custom request deadline *
            </label>

            <input
              type="datetime-local"
              id="customRequestDeadline"
              name="customRequestDeadline"
              value={customRequestDeadline}
              onChange={(event) =>
                setCustomRequestDeadline(
                  event.target.value,
                )
              }
              required
              className={inputClasses}
            />

            <p className={helperClasses}>
              Choose the exact date and time when requests
              should close.
            </p>

          </div>

        ) : (

          /* Preset request window explanation */

          <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4">

            <Clock
              className="w-5 h-5 shrink-0 text-forest"
              aria-hidden="true"
            />

            <p className="text-sm text-charcoal/70 leading-relaxed">
              Requests will remain open for up to{" "}

              <span className="font-bold text-forest">
                {requestWindow} hours
              </span>

              {" "}after publishing.
            </p>

          </div>

        )}

      </fieldset>

      {/* Collection deadline */}

      <div className="border-t border-sage/20 pt-6">

        <label
          htmlFor="collectionDeadline"
          className={`${labelClasses} flex items-center gap-2`}
        >

          <CalendarCheck
            className="w-5 h-5 text-sage"
            aria-hidden="true"
          />

          Collection deadline *

        </label>

        <input
          type="datetime-local"
          id="collectionDeadline"
          name="collectionDeadline"
          value={collectionDeadline}
          onChange={(event) =>
            setCollectionDeadline(event.target.value)
          }
          required
          aria-describedby="collectionDeadlineHelp"
          className={inputClasses}
        />

        <p
          id="collectionDeadlineHelp"
          className={helperClasses}
        >
          Allow enough time for your recipient to arrange
          collection. The collection deadline must be
          later than the request deadline.
        </p>

      </div>

      {/* Recipient confirmation information */}

      <div className="flex items-start gap-3 rounded-xl border border-sage/20 bg-cream p-4">

        <Info
          className="w-5 h-5 shrink-0 text-terracotta"
          aria-hidden="true"
        />

        <div>

          <p className="text-sm font-bold text-forest">
            Recipient confirmation
          </p>

          <p className="mt-2 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
            Once selected, the recipient has up to 3 hours
            to confirm, subject to the collection deadline.
          </p>

        </div>

      </div>

    </section>
  );
}

export default ListingDeadlines;
