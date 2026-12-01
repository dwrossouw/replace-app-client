import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import { formatDateTimeLocal } from "../utils/formatDate";
import ListingBasicInfo from "../components/ListingBasicInfo";
import ListingImageUpload from "../components/ListingImageUpload";
import CollectionLocationPicker from "../components/CollectionLocationPicker";
import ListingDeadlines from "../components/ListingDeadlines";
import { outlineButtonClasses } from "../utils/listingFormStyles";
import {
  ArrowLeft,
  SquarePen,
  Save,
  Info,
  HeartHandshake,
  LoaderCircle,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

function EditListingPage() {
  const { loggedUser } = useContext(AuthContext);
  const { listingId } = useParams();
  const navigate = useNavigate();

  // Original listing information for comparison
  const [originalListing, setOriginalListing] = useState(null);

  // Editable listing information
  const [listingData, setListingData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: 1,
    neighbourhood: "",
    collectionInstructions: "",
  });

  // Existing image and optional replacement
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [image, setImage] = useState(null);

  // Collection location
  const [selectedPosition, setSelectedPosition] = useState(null);

  // Listing deadlines
  const [requestWindow, setRequestWindow] = useState("custom");
  const [customRequestDeadline, setCustomRequestDeadline] = useState("");
  const [collectionDeadline, setCollectionDeadline] = useState("");

  // Loading, submission and error states
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [submissionErrorMessage, setSubmissionErrorMessage] = useState(null);

  const getListingDetails = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setOriginalListing(null);
    setSubmissionErrorMessage(null);
    try {
      // Retrieve general listing information
      const listingResponse = await service.get(`/listings/${listingId}`);

      const listing = listingResponse.data;

      // Verify ownership
      if (listing.giver?._id !== loggedUser._id) {
        setErrorMessage("You do not have permission to edit this treasure.");
        return;
      }

      // Verify listing eligibility
      if (
        listing.status !== "available" ||
        new Date(listing.collectionDeadline).getTime() <= Date.now()
      ) {
        setErrorMessage("This treasure is no longer eligible for editing.");
        return;
      }

      // Retrieve claim history
      const claimsResponse = await service.get(`/listings/${listingId}/claims`);

      // Prevent editing if any claims exist
      if (claimsResponse.data.length > 0) {
        setErrorMessage(
          "This treasure has received requests and can no longer be edited.",
        );
        return;
      }

      // Retrieve private collection information
      const collectionResponse = await service.get(
        `/listings/${listingId}/collection`,
      );

      const collection = collectionResponse.data;

      // Combine public and private listing information
      setOriginalListing({
        ...listing,
        collectionLocation: collection.collectionLocation,
        collectionInstructions: collection.collectionInstructions,
      });

      // Populate basic listing information
      setListingData({
        title: listing.title,
        description: listing.description,
        category: listing.category,
        quantity: listing.quantity,
        neighbourhood: listing.neighbourhood,
        collectionInstructions: collection.collectionInstructions || "",
      });

      // Populate existing image
      setExistingImageUrl(listing.imageUrl);

      // Reset replacement image
      setImage(null);

      // Convert MongoDB coordinates to Leaflet coordinates
      const [longitude, latitude] = collection.collectionLocation.coordinates;

      setSelectedPosition([latitude, longitude]);

      // Preserve existing request deadline
      setRequestWindow("custom");

      setCustomRequestDeadline(formatDateTimeLocal(listing.requestDeadline));

      // Populate existing collection deadline
      setCollectionDeadline(formatDateTimeLocal(listing.collectionDeadline));
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to retrieve the listing information.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getListingDetails();
  }, [listingId, loggedUser._id]);

  const handleUpdateListing = async (event) => {
    event.preventDefault();
    setSubmissionErrorMessage(null);

    if (isSubmitting || !originalListing) return;

    // Validate required fields
    if (
      !listingData.title.trim() ||
      !listingData.description.trim() ||
      !listingData.category ||
      !listingData.neighbourhood.trim()
    ) {
      setSubmissionErrorMessage("Please complete all required fields.");
      return;
    }

    // Validate quantity
    if (!Number.isInteger(listingData.quantity) || listingData.quantity < 1) {
      setSubmissionErrorMessage("Quantity must be a positive whole number.");
      return;
    }

    // Validate collection location
    if (!selectedPosition) {
      setSubmissionErrorMessage("Please select a collection location.");
      return;
    }

    // Store only modified fields
    const updatedDetails = {};

    // Prepare basic listing information
    const basicInfo = {
      title: listingData.title.trim(),
      description: listingData.description.trim(),
      category: listingData.category,
      quantity: listingData.quantity,
      neighbourhood: listingData.neighbourhood.trim(),
      collectionInstructions: listingData.collectionInstructions.trim(),
    };

    // Compare basic information with original values
    for (const field of Object.keys(basicInfo)) {
      if (basicInfo[field] !== (originalListing[field] ?? "")) {
        updatedDetails[field] = basicInfo[field];
      }
    }

    // Compare collection coordinates
    const [latitude, longitude] = selectedPosition;

    const [originalLongitude, originalLatitude] =
      originalListing.collectionLocation.coordinates;

    if (longitude !== originalLongitude || latitude !== originalLatitude) {
      updatedDetails.collectionLocation = {
        type: "Point",
        coordinates: [longitude, latitude],
      };
    }

    // Determine whether the deadlines have changed
    const requestDeadlineChanged =
      requestWindow !== "custom" ||
      customRequestDeadline !==
        formatDateTimeLocal(originalListing.requestDeadline);

    const collectionDeadlineChanged =
      collectionDeadline !==
      formatDateTimeLocal(originalListing.collectionDeadline);

    const now = Date.now();

    // Preserve the original request deadline unless modified
    let requestDate = new Date(originalListing.requestDeadline);

    if (requestDeadlineChanged) {
      requestDate =
        requestWindow === "custom"
          ? new Date(customRequestDeadline)
          : new Date(now + Number(requestWindow) * 60 * 60 * 1000);
    }

    // Preserve the original collection deadline unless modified
    const collectionDate = collectionDeadlineChanged
      ? new Date(collectionDeadline)
      : new Date(originalListing.collectionDeadline);

    // Validate deadlines if either has changed
    if (requestDeadlineChanged || collectionDeadlineChanged) {
      if (
        Number.isNaN(requestDate.getTime()) ||
        Number.isNaN(collectionDate.getTime())
      ) {
        setSubmissionErrorMessage("Please provide valid deadlines.");
        return;
      }

      if (requestDate.getTime() <= now) {
        setSubmissionErrorMessage(
          "The request deadline must be in the future.",
        );
        return;
      }

      if (collectionDate.getTime() <= requestDate.getTime()) {
        setSubmissionErrorMessage(
          "The collection deadline must be later than the request deadline.",
        );
        return;
      }
    }

    // Include only modified deadlines
    if (requestDeadlineChanged) {
      updatedDetails.requestDeadline = requestDate.toISOString();
    }

    if (collectionDeadlineChanged) {
      updatedDetails.collectionDeadline = collectionDate.toISOString();
    }

    // Prevent unnecessary API requests
    if (Object.keys(updatedDetails).length === 0 && !image) {
      setSubmissionErrorMessage("No changes have been made to this treasure.");
      return;
    }

    // Prepare multipart form data
    const formData = new FormData();

    formData.append("listing", JSON.stringify(updatedDetails));

    // Include an image only when replacing the original
    if (image) {
      formData.append("image", image);
    }

    try {
      setIsSubmitting(true);

      await service.patch(`/listings/${listingId}`, formData);

      // Return to the updated listing
      navigate(`/listings/${listingId}`, {
        replace: true,
      });
    } catch (error) {
      setSubmissionErrorMessage(
        error.response?.data?.message ||
          "Unable to update your treasure. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        {/* Back navigation */}

        <button
          type="button"
          onClick={() => navigate(`/listings/${listingId}`)}
          disabled={isSubmitting}
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-terracotta transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          Back to treasure
        </button>

        {isLoading ? (
          /* Loading state */

          <div
            role="status"
            className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-sage/20 bg-white px-6 py-16 shadow-sm"
          >
            <LoaderCircle
              className="w-10 h-10 text-sage animate-spin"
              aria-hidden="true"
            />

            <h2 className="text-xl font-bold">Loading your treasure...</h2>

            <p className="text-center text-sm text-charcoal/60">
              We're retrieving your existing listing information.
            </p>
          </div>
        ) : errorMessage || !originalListing ? (
          /* Error state */

          <div className="flex flex-col items-center gap-5 rounded-3xl border border-sage/20 bg-white p-8 sm:p-12 text-center shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <CircleAlert
                className="w-8 h-8 text-red-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <h2 className="text-2xl font-bold">Unable to edit this treasure</h2>

            <p
              role="alert"
              className="max-w-md text-sm text-charcoal/70 leading-relaxed"
            >
              {errorMessage || "Listing information could not be retrieved."}
            </p>

            <div className="flex w-full flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={getListingDetails}
                className={outlineButtonClasses}
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Try again
              </button>

              <button
                type="button"
                onClick={() => navigate(`/listings/${listingId}`)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-cream hover:bg-forest/90 transition-colors cursor-pointer"
              >
                Back to treasure
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Page heading */}

            <header className="mb-8 sm:mb-10">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sage/15">
                <SquarePen
                  className="w-8 h-8 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <p className="mb-3 text-xs font-extrabold tracking-widest text-terracotta">
                YOUR COMMUNITY · YOUR TREASURES
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Edit your treasure
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
                Update your treasure's information, collection location or
                sharing schedule.
              </p>

              <p className="mt-4 text-xs text-charcoal/60">
                Fields marked with an asterisk (*) are required.
              </p>
            </header>

            {/* Editing restriction notice */}

            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-sage/20 bg-sage/10 p-4 sm:p-5">
              <Info
                className="w-6 h-6 shrink-0 text-forest"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <div>
                <p className="text-sm font-bold text-forest">
                  A little reminder
                </p>

                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
                  You can edit your treasure until it receives its first
                  request. This helps keep sharing fair for everyone.
                </p>
              </div>
            </div>

            {/* Edit listing form */}

            <form
              onSubmit={handleUpdateListing}
              aria-busy={isSubmitting}
              className="flex flex-col gap-6"
            >
              <fieldset
                disabled={isSubmitting}
                className="min-w-0 flex flex-col gap-6 disabled:opacity-70"
              >
                <ListingBasicInfo
                  listingData={listingData}
                  setListingData={setListingData}
                />

                <ListingImageUpload
                  image={image}
                  setImage={setImage}
                  existingImageUrl={existingImageUrl}
                />

                <CollectionLocationPicker
                  listingData={listingData}
                  setListingData={setListingData}
                  selectedPosition={selectedPosition}
                  setSelectedPosition={setSelectedPosition}
                  loggedUser={loggedUser}
                  disabled={isSubmitting}
                />

                <ListingDeadlines
                  requestWindow={requestWindow}
                  setRequestWindow={setRequestWindow}
                  customRequestDeadline={customRequestDeadline}
                  setCustomRequestDeadline={setCustomRequestDeadline}
                  collectionDeadline={collectionDeadline}
                  setCollectionDeadline={setCollectionDeadline}
                />
              </fieldset>

              {/* Submission error */}

              {submissionErrorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <CircleAlert
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  />

                  <p>{submissionErrorMessage}</p>
                </div>
              )}

              {/* Form actions */}

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => navigate(`/listings/${listingId}`)}
                  className={`${outlineButtonClasses} sm:w-1/3`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-forest px-6 py-4 font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        className="w-5 h-5 animate-spin"
                        aria-hidden="true"
                      />
                      Saving changes...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" aria-hidden="true" />
                      Save changes
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Community message */}

            <div className="mt-8 flex items-center justify-center gap-2">
              <HeartHandshake
                className="w-5 h-5 shrink-0 text-terracotta"
                aria-hidden="true"
              />

              <p className="text-center font-heading italic text-sm text-forest">
                We Have More When We Share.
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default EditListingPage;
