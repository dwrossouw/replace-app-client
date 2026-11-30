import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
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
  const [selectedPosition, setSelectedPosition] = useState(null);

  // Deadlines
  const [requestWindow, setRequestWindow] = useState("24");
  const [customRequestDeadline, setCustomRequestDeadline] = useState("");
  const [collectionDeadline, setCollectionDeadline] = useState("");

  // Submission
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

 
const handleCreateListing = async (event) => {
  event.preventDefault();
  setErrorMessage(null);

  if (isSubmitting) return;

  // Validate basic listing information
  if (
    !listingData.title.trim() ||
    !listingData.description.trim() ||
    !listingData.category ||
    !listingData.neighbourhood.trim()
  ) {
    setErrorMessage("Please complete all required fields.");
    return;
  }

  // Validate quantity
  if (
    !Number.isInteger(listingData.quantity) ||
    listingData.quantity < 1
  ) {
    setErrorMessage("Quantity must be a positive whole number.");
    return;
  }

  // Validate image
  if (!image) {
    setErrorMessage("Please select an image of your treasure.");
    return;
  }

  // Validate collection location
  if (!selectedPosition) {
    setErrorMessage("Please select a collection location.");
    return;
  }

  // Calculate request deadline
  const now = Date.now();

  const requestDate =
    requestWindow === "custom"
      ? new Date(customRequestDeadline)
      : new Date(
          now + Number(requestWindow) * 60 * 60 * 1000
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
    setErrorMessage("The request deadline must be in the future.");
    return;
  }

  // Collection deadline must be after request deadline
  if (collectionDate.getTime() <= requestDate.getTime()) {
    setErrorMessage(
      "The collection deadline must be later than the request deadline."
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

    const response = await service.post("/listings", formData);

    navigate(`/listings/${response.data.listingId}`, {
      replace: true,
    });
  } catch (error) {
    setErrorMessage(
      error.response?.data?.message ||
        "Unable to publish your treasure. Please try again."
    );
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div>
      <h1>Share a treasure</h1>
      <p>Give something you no longer need a new home.</p>
      <form onSubmit={handleCreateListing}>
        <ListingBasicInfo
          listingData={listingData}
          setListingData={setListingData}
        />
        <ListingImageUpload image={image} setImage={setImage} />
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
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Publishing treasure..." :"Publish treasure"}</button>
        {errorMessage && <p>{errorMessage}</p>}
      </form>
    </div>
  );
}

export default CreateListingPage;
