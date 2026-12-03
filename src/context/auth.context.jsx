import { createContext, useEffect, useState } from "react";
import service from "../services/index.services";
import LoadingSpinner from "../components/LoadingSpinner";

// This context makes authentication state and functions available to components.
const AuthContext = createContext();

function AuthWrapper(props) {
  // Store the authenticated user returned by the server, or null when logged out.
  const [loggedUser, setLoggedUser] = useState(null);
  // Track the initial verification step so protected content is not shown too early.
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  // Check whether a stored token belongs to a valid user session.
  const authenticateUser = async () => {
    // Authentication headers are added to API requests by the Axios interceptor.
    const authToken = localStorage.getItem("authToken");
    if (!authToken) {
      // There is no session to verify, so finish authentication in the logged-out state.
      setLoggedUser(null);
      setIsAuthenticating(false);
      return false;
    }

    try {
      // The /auth/verify endpoint confirms the token and returns the current user.
      const response = await service.get("/auth/verify");
      setLoggedUser(response.data);
      return true;
    } catch (error) {
      // Authentication failures are handled by the response interceptor.
      // Temporary network or server errors preserve the existing session.
      return false;
    } finally {
      setIsAuthenticating(false);
    }
  };

  const logoutUser = () => {
    localStorage.removeItem("authToken");
    setLoggedUser(null);
  };

  // Share the current user and authentication controls with all child components.
  const passedContext = {
    loggedUser,
    setLoggedUser,
    authenticateUser,
    logoutUser,
  };

  // Verify the saved session once when the authentication provider mounts.
  useEffect(() => {
    authenticateUser();
  }, []);

  // Clear authentication state when the API rejects the current session.
  useEffect(() => {
    const handleExpiredSession = () => {
      setLoggedUser(null);
    };

    window.addEventListener("auth:expired", handleExpiredSession);

    return () => {
      window.removeEventListener("auth:expired", handleExpiredSession);
    };
  }, []);

  // Display a loading state until token verification has completed.
  if (isAuthenticating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <LoadingSpinner variant="page" message="Loading your community..." />
      </div>
    );
  }

  // Provide authentication values to descendants and render the rest of the app.
  return (
    <AuthContext.Provider value={passedContext}>
      {props.children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthWrapper };
