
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
    <section>
      <h2>Set your sharing schedule</h2>

      <fieldset>
        <legend>
          How long should requests remain open?
        </legend>

        <div>
          {requestOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRequestWindow(option.value)}
              aria-pressed={requestWindow === option.value}
              className={`border rounded-md px-4 py-2 ${
                requestWindow === option.value
                  ? "bg-forest text-cream"
                  : "border-sage text-forest"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {requestWindow === "custom" ? (
          <div>
            <label htmlFor="customRequestDeadline">
              Custom request deadline
            </label>

            <input
              type="datetime-local"
              id="customRequestDeadline"
              name="customRequestDeadline"
              value={customRequestDeadline}
              onChange={(event) =>
                setCustomRequestDeadline(event.target.value)
              }
              required
            />
          </div>
        ) : (
          <p>
            Requests will remain open for up to {requestWindow}{" "}
            hours after publishing.
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="collectionDeadline">
          Collection deadline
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
        />

        <p>
          Allow enough time for your recipient to arrange
          collection. The collection deadline must be later
          than the request deadline.
        </p>
      </div>

      <div>
        <p>
          Once selected, the recipient has up to 3 hours
          to confirm, subject to the collection deadline.
        </p>
      </div>
    </section>
  );
}

export default ListingDeadlines;
