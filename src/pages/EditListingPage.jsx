import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import { formatDateTimeLocal } from "../utils/formatDate";

import ListingBasicInfo from "../components/ListingBasicInfo";
import ListingImageUpload from "../components/ListingImageUpload";
import CollectionLocationPicker from "../components/CollectionLocationPicker";
import ListingDeadlines from "../components/ListingDeadlines";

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

  if (isLoading) {
    return <p>Loading treasure information...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  if (!originalListing) {
    return <p>Listing information could not be retrieved.</p>;
  }

  return (
    <main>
      <h1>Edit your treasure</h1>

      <p>
        Update the information about your treasure before it receives any
        requests.
      </p>

      <form onSubmit={handleUpdateListing}>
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
        />

        <ListingDeadlines
          requestWindow={requestWindow}
          setRequestWindow={setRequestWindow}
          customRequestDeadline={customRequestDeadline}
          setCustomRequestDeadline={setCustomRequestDeadline}
          collectionDeadline={collectionDeadline}
          setCollectionDeadline={setCollectionDeadline}
        />

        {submissionErrorMessage && <p role="alert">{submissionErrorMessage}</p>}

        <div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => navigate(`/listings/${listingId}`)}
          >
            Cancel
          </button>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving changes..." : "Save changes"}
          </button>
        </div>
      </form>
    </main>
  );
}

export default EditListingPage;
