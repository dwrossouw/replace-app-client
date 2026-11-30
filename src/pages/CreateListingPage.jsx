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

  return (
    <div>
      <h1>Share a treasure</h1>
      <p>Give something you no longer need a new home.</p>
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
    </div>
  );
}

export default CreateListingPage;
