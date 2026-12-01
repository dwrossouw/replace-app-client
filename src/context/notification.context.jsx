import { createContext, useContext } from "react";
import { AuthContext } from "./auth.context";
import useNotifications from "../hooks/useNotifications";

const NotificationContext = createContext();

// Provides notification state for authenticated users
function AuthenticatedNotificationProvider(props) {
  const notificationState = useNotifications();

  return (
    <NotificationContext.Provider value={notificationState}>
      {props.children}
    </NotificationContext.Provider>
  );
}

// Controls notification access based on authentication
function NotificationWrapper(props) {
  const { loggedUser } = useContext(AuthContext);

  // Unauthenticated users do not retrieve notifications
  if (!loggedUser) {
    return (
      <NotificationContext.Provider value={null}>
        {props.children}
      </NotificationContext.Provider>
    );
  }

  // Authenticated users receive shared notification state
  return (
    <AuthenticatedNotificationProvider key={loggedUser._id}>
      {props.children}
    </AuthenticatedNotificationProvider>
  );
}

export { NotificationContext, NotificationWrapper };