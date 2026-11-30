import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function ProfileLocation({ neighbourhood, location }) {
  const hasLocation = location?.coordinates?.length === 2;

  const position = hasLocation
    ? [location.coordinates[1], location.coordinates[0]]
    : null;

  return (
    <div>
      <p>Neighbourhood: {neighbourhood || "Not set"}</p>

      {hasLocation ? (
        <div>
          <div className="h-[250px] w-full">
            <MapContainer
              center={position}
              zoom={16}
              scrollWheelZoom={false}
              className="h-[250px]! w-full!"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={position}>
                <Popup>Your saved location</Popup>
              </Marker>
            </MapContainer>
          </div>

          <p>
            Your exact location is private and is used to help you
            discover nearby treasures.
          </p>
        </div>
      ) : (
        <p>You haven't configured your location yet.</p>
      )}

      <Link to="/set-location" state={{ from: "/profile" }}>
        {hasLocation ? "Update my location" : "Set my location"}
      </Link>
    </div>
  );
}

export default ProfileLocation;