import { useContext } from "react";
import { AuthContext } from "../context/auth.context";
import { Navigate } from "react-router-dom";

function LocationRequiredRoute(props) {
  const { loggedUser } = useContext(AuthContext);

  if (!loggedUser) {
    return <Navigate to="/login" replace/>;
  } else if (!loggedUser.hasLocation) {
    return <Navigate to="/set-location" replace/>;
  } else {
    return props.children;
  }
}

export default LocationRequiredRoute;
