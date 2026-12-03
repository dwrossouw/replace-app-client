import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthWrapper } from "./context/auth.context.jsx";
import "leaflet/dist/leaflet.css";
import { NotificationWrapper } from "./context/notification.context.jsx";
import "./config/leafletConfig.js";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthWrapper>
      <NotificationWrapper>
        <App />
      </NotificationWrapper>
    </AuthWrapper>
  </BrowserRouter>,
);
