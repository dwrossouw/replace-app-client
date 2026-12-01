
import { useContext, useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { AuthContext } from "../context/auth.context";
import { NotificationContext } from "../context/notification.context";

import {
  Menu,
  X,
  Bell,
  House,
  Compass,
  LayoutDashboard,
  Gift,
  UserRound,
  Info,
  LogOut,
} from "lucide-react";

import logo from "../assets/images/replace-horizontal-cream.svg";

// Shared navigation links

const publicLinks = [
  { to: "/", label: "Home", icon: House },
  { to: "/about", label: "About", icon: Info },
];

const protectedLinks = [
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/listings/create", label: "Share a treasure", icon: Gift },
  { to: "/profile", label: "My profile", icon: UserRound },
];

// Desktop navigation

function DesktopNavigation({ loggedUser, handleLogout }) {
  const links = loggedUser
    ? [...publicLinks, ...protectedLinks]
    : publicLinks;

  return (
    <div className="hidden lg:flex items-center gap-5">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            `text-sm font-semibold transition-colors duration-200 ${
              isActive
                ? "text-terracotta"
                : "text-cream hover:text-terracotta"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}

      {loggedUser && (
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-semibold text-cream hover:text-terracotta transition-colors duration-200 cursor-pointer"
        >
          <LogOut className="w-5 h-5" aria-hidden="true" />
          Log out
        </button>
      )}
    </div>
  );
}

// Mobile and tablet navigation

function MobileNavigation({
  loggedUser,
  handleLogout,
  closeMenu,
}) {
  const links = loggedUser
    ? [...publicLinks, ...protectedLinks]
    : publicLinks;

  return (
    <div
      id="mobile-navigation"
      className="absolute top-full left-0 right-0 bg-forest text-cream shadow-xl border-t border-sage/30 lg:hidden max-h-[75dvh] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-2">

        {loggedUser && (
          <div className="px-4 pb-4 mb-2 border-b border-sage/30">
            <p className="text-sm text-cream/70">
              Welcome back,
            </p>

            <p className="font-heading text-xl font-semibold text-cream">
              {loggedUser.displayName}
            </p>
          </div>
        )}

        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-sage/25 text-terracotta"
                    : "text-cream hover:bg-sage/15"
                }`
              }
            >
              <Icon
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />

              {link.label}
            </NavLink>
          );
        })}

        {loggedUser && (
          <div className="border-t border-sage/30 pt-3 mt-2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-terracotta font-semibold hover:bg-sage/15 transition-colors duration-200 cursor-pointer"
            >
              <LogOut className="w-5 h-5" aria-hidden="true" />
              Log out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Main Navbar component

function Navbar() {
  const { loggedUser, logoutUser } = useContext(AuthContext);

  const notificationContext = useContext(NotificationContext);
  const unreadCount = notificationContext?.unreadCount ?? 0;

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    closeMenu();
    logoutUser();
    navigate("/login", { replace: true });
  };

  // Close the menu whenever the route changes.

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close the menu when Escape is pressed.

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Close the mobile menu when switching to desktop.

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");

    const handleScreenChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    desktopMedia.addEventListener("change", handleScreenChange);

    return () => {
      desktopMedia.removeEventListener("change", handleScreenChange);
    };
  }, []);

  return (
    <>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-charcoal/30 z-40 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 bg-forest text-cream shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between gap-2 sm:gap-4 min-h-16 lg:min-h-20">


            <Link
              to="/"
              onClick={closeMenu}
              className="shrink-0"
            >
              <img
                src={logo}
                alt="RePlace — Home"
                className="h-7 sm:h-9 lg:h-10 w-auto"
              />
            </Link>


            <DesktopNavigation
              loggedUser={loggedUser}
              handleLogout={handleLogout}
            />


            <div className="flex items-center gap-2 sm:gap-4">

              {loggedUser ? (
                <NavLink
                  to="/notifications"
                  onClick={closeMenu}
                  aria-label={
                    unreadCount > 0
                      ? `Notifications, ${unreadCount} unread`
                      : "Notifications"
                  }
                  className={({ isActive }) =>
                    `relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-sage/20 transition-colors duration-200 ${
                      isActive ? "text-terracotta" : "text-cream"
                    }`
                  }
                >
                  <Bell className="w-6 h-6" aria-hidden="true" />

                  {unreadCount > 0 && (
                    <span
                      className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-terracotta rounded-full ring-2 ring-forest"
                      aria-hidden="true"
                    />
                  )}
                </NavLink>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="whitespace-nowrap text-xs sm:text-sm font-semibold hover:text-terracotta transition-colors duration-200"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="whitespace-nowrap bg-terracotta text-charcoal px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:bg-terracotta/90 transition-colors duration-200"
                  >
                    Sign up
                  </Link>
                </>
              )}


              <button
                id="mobile-menu-toggle"
                type="button"
                onClick={() => setIsMenuOpen((previous) => !previous)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls={
                  isMenuOpen ? "mobile-navigation" : undefined
                }
                className="lg:hidden flex items-center justify-center w-10 h-10 shrink-0 rounded-xl hover:bg-sage/20 transition-colors duration-200 cursor-pointer"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <MobileNavigation
            loggedUser={loggedUser}
            handleLogout={handleLogout}
            closeMenu={closeMenu}
          />
        )}
      </nav>
    </>
  );
}

export default Navbar;
