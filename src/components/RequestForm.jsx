import { useState } from "react";
import service from "../services/index.services";
import { formatDate } from "../utils/formatDate";

function RequestForm({ listingDetails, onCancel, onSuccess }) {
  const [message, setMessage] = useState("");
  const [collectionAcknowledged, setCollectionAcknowledged] =
    useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validate collection acknowledgement
    if (!collectionAcknowledged) {
      setErrorMessage("Please acknowledge the collection requirements.");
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
        body
      );

      onSuccess();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to submit your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Request this treasure</h2>

      <p>Give this treasure a new home.</p>

      <form onSubmit={handleSubmit}>
        {/* Optional message */}
        <label htmlFor="message">
          Message to the giver (optional)
        </label>

        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          placeholder="Tell the giver why you would appreciate this item..."
          disabled={isSubmitting}
        />

        <p>{message.length}/500 characters</p>

        {/* Collection information */}
        <div>
          <h3>Collection information</h3>

          <p>
            Collection area: {listingDetails.neighbourhood}
          </p>

          <p>
            Collect before:{" "}
            {formatDate(listingDetails.collectionDeadline)}
          </p>
        </div>

        {/* Collection acknowledgement */}
        <div>
          <input
            type="checkbox"
            id="collectionAcknowledged"
            name="collectionAcknowledged"
            checked={collectionAcknowledged}
            onChange={(e) =>
              setCollectionAcknowledged(e.target.checked)
            }
            disabled={isSubmitting}
            required
          />

          <label htmlFor="collectionAcknowledged">
            I understand the collection area and confirm that
            I can collect the item before the deadline.
          </label>
        </div>

        {/* Error message */}
        {errorMessage && (
          <p role="alert">{errorMessage}</p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting || !collectionAcknowledged}
        >
          {isSubmitting ? "Submitting request..." : "Submit request"}
        </button>

        {/* Cancel button */}
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default RequestForm;