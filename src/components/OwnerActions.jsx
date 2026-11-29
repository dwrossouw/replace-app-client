import { Link } from "react-router-dom";
import { useState } from "react";
import ManageRequests from "./ManageRequests";

function OwnerActions({ listingDetails, onSuccess }) {
  const [showManageRequests, setShowManageRequests] = useState(false);

  return (
    <div>
      <Link to={`/listings/${listingDetails._id}/edit`}>Edit listing</Link>
      <button onClick={() => setShowManageRequests(!showManageRequests)}>
        {showManageRequests ? "Hide requests" : "Manage requests"}
      </button>
      {showManageRequests && (
        <ManageRequests listingId={listingDetails._id} onSuccess={onSuccess} />
      )}
    </div>
  );
}

export default OwnerActions;
