import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Gift,
  HeartHandshake,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";

import ListingBasicInfo from "../components/ListingBasicInfo";
import ListingImageUpload from "../components/ListingImageUpload";
import CollectionLocationPicker from "../components/CollectionLocationPicker";
import ListingDeadlines from "../components/ListingDeadlines";

function CreateListingPage() {
  const { loggedUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // Basic listing information

  const [listingData, setListingData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: 1,
    neighbourhood: "",
    collectionInstructions: "",
  });

  // Image

  const [image, setImage] = useState(null);

  // Collection location

  const [selectedPosition, setSelectedPosition] =
    useState(null);

  // Deadlines

  const [requestWindow, setRequestWindow] = useState("24");

  const [customRequestDeadline, setCustomRequestDeadline] =
    useState("");

  const [collectionDeadline, setCollectionDeadline] =
    useState("");

  // Submission

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState(null);

  const handleCreateListing = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setErrorMessage(null);

    // Validate basic listing information

    if (
      !listingData.title.trim() ||
      !listingData.description.trim() ||
      !listingData.category ||
      !listingData.neighbourhood.trim()
    ) {
      setErrorMessage(
        "Please complete all required fields.",
      );
      return;
    }

    // Validate quantity

    if (
      !Number.isInteger(listingData.quantity) ||
      listingData.quantity < 1
    ) {
      setErrorMessage(
        "Quantity must be a positive whole number.",
      );
      return;
    }

    // Validate image

    if (!image) {
      setErrorMessage(
        "Please select an image of your treasure.",
      );
      return;
    }

    // Validate collection location

    if (!selectedPosition) {
      setErrorMessage(
        "Please select a collection location.",
      );
      return;
    }

    // Calculate request deadline

    const now = Date.now();

    const requestDate =
      requestWindow === "custom"
        ? new Date(customRequestDeadline)
        : new Date(
            now + Number(requestWindow) * 60 * 60 * 1000,
          );

    // Calculate collection deadline

    const collectionDate = new Date(collectionDeadline);

    // Validate dates

    if (
      Number.isNaN(requestDate.getTime()) ||
      Number.isNaN(collectionDate.getTime())
    ) {
      setErrorMessage("Please provide valid deadlines.");
      return;
    }

    // Request deadline must be in the future

    if (requestDate.getTime() <= now) {
      setErrorMessage(
        "The request deadline must be in the future.",
      );
      return;
    }

    // Collection deadline must be after request deadline

    if (collectionDate.getTime() <= requestDate.getTime()) {
      setErrorMessage(
        "The collection deadline must be later than the request deadline.",
      );
      return;
    }

    // Convert Leaflet coordinates to GeoJSON

    const [latitude, longitude] = selectedPosition;

    // Construct listing object

    const listing = {
      title: listingData.title.trim(),
      description: listingData.description.trim(),
      category: listingData.category,
      quantity: listingData.quantity,
      neighbourhood: listingData.neighbourhood.trim(),
      collectionInstructions:
        listingData.collectionInstructions.trim(),
      collectionLocation: {
        type: "Point",
        coordinates: [longitude, latitude],
      },
      requestDeadline: requestDate.toISOString(),
      collectionDeadline: collectionDate.toISOString(),
    };

    // Construct multipart FormData

    const formData = new FormData();

    formData.append("listing", JSON.stringify(listing));
    formData.append("image", image);

    try {
      setIsSubmitting(true);

      const response = await service.post(
        "/listings",
        formData,
      );

      navigate(`/listings/${response.data.listingId}`, {
        replace: true,
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to publish your treasure. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">

      <div className="mx-auto max-w-3xl">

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

        {/* Page heading */}

        <header className="mb-8 sm:mb-10">

          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sage/15">

            <Gift
              className="w-8 h-8 text-forest"
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <p className="mb-3 text-xs font-extrabold tracking-widest text-terracotta">
            SHARE · CONNECT · BELONG
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Share a treasure
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Give something you no longer need a new home
            and make a little difference in your community.
          </p>

          <p className="mt-4 text-xs text-charcoal/60">
            Fields marked with an asterisk (*) are required.
          </p>

        </header>

        {/* Create listing form */}

        <form
          onSubmit={handleCreateListing}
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

          {/* Publish treasure */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-forest px-6 py-4 font-bold text-cream hover:bg-forest/90 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >

            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="w-5 h-5 animate-spin"
                  aria-hidden="true"
                />

                Publishing treasure...
              </>
            ) : (
              <>
                <Gift
                  className="w-5 h-5"
                  aria-hidden="true"
                />

                Publish treasure
              </>
            )}

          </button>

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

      </div>

    </main>
  );
}

export default CreateListingPage;
