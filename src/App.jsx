import "./App.css";
import { Routes, Route } from "react-router-dom";

// Pages
import AboutPage from "./pages/AboutPage";
import CreateListingPage from "./pages/CreateListingPage";
import DashboardPage from "./pages/DashboardPage";
import EditListingPage from "./pages/EditListingPage";
import ExplorePage from "./pages/ExplorePage";
import HomePage from "./pages/HomePage";
import ListingDetailsPage from "./pages/ListingDetailsPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import PublicProfilePage from "./pages/PublicProfilePage";
import SetLocationPage from "./pages/SetLocationPage";
import SignupPage from "./pages/SignupPage";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import LocationRequiredRoute from "./components/LocationRequiredRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          {/* Public routes*/}
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Protected routes */}
          <Route
            path="/set-location"
            element={
              <ProtectedRoute>
                <SetLocationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:userId"
            element={
              <ProtectedRoute>
                <PublicProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Location required routes */}
          <Route
            path="/explore"
            element={
              <LocationRequiredRoute>
                <ExplorePage />
              </LocationRequiredRoute>
            }
          />
          <Route
            path="/listings/:listingId"
            element={
              <LocationRequiredRoute>
                <ListingDetailsPage />
              </LocationRequiredRoute>
            }
          />
          <Route
            path="/listings/create"
            element={
              <LocationRequiredRoute>
                <CreateListingPage />
              </LocationRequiredRoute>
            }
          />
          <Route
            path="/listings/:listingId/edit"
            element={
              <LocationRequiredRoute>
                <EditListingPage />
              </LocationRequiredRoute>
            }
          />

          {/* Fallback route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
