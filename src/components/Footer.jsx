import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

import { Users, Leaf, HeartHandshake, Heart, ExternalLink } from "lucide-react";

import { FaGithub } from "react-icons/fa";

import logo from "../assets/images/replace-horizontal-cream.svg";

const communityValues = [
  { label: "Community", icon: Users },
  { label: "Sustainability", icon: Leaf },
  { label: "Generosity", icon: HeartHandshake },
];

function Footer() {
  const { loggedUser } = useContext(AuthContext);

  const currentYear = new Date().getFullYear();

  const githubUrl = import.meta.env.VITE_GITHUB_REPO_URL;

  const navigationLinks = loggedUser
    ? [
        { to: "/", label: "Home" },
        { to: "/explore", label: "Explore treasures" },
        { to: "/listings/create", label: "Share a treasure" },
        { to: "/about", label: "About us" },
      ]
    : [
        { to: "/", label: "Home" },
        { to: "/about", label: "About us" },
        { to: "/login", label: "Log in" },
        { to: "/signup", label: "Sign up" },
      ];

  return (
    <footer className="bg-forest text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
    

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 py-12">


          <div className="col-span-2 text-center md:text-left">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="RePlace — Home"
                className="h-12 w-auto mx-auto md:mx-0"
              />
            </Link>

            <p className="font-heading italic text-cream mt-4">
              We Have More When We Share.
            </p>

            <p className="text-sm text-cream/75 leading-relaxed mt-3 max-w-sm mx-auto md:mx-0">
              Giving everyday treasures a new home, building stronger
              communities and creating a more sustainable future.
            </p>
          </div>


          <div>
            <h2 className="text-cream font-heading text-lg font-semibold mb-4">
              Discover
            </h2>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {navigationLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-cream/75 hover:text-terracotta transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>


          <div>
            <h2 className="text-cream font-heading text-lg font-semibold mb-4">
              Our values
            </h2>

            <ul className="space-y-3">
              {communityValues.map((value) => {
                const Icon = value.icon;

                return (
                  <li
                    key={value.label}
                    className="flex items-center gap-2 text-sm text-cream/75"
                  >
                    <Icon
                      className="w-5 h-5 text-terracotta shrink-0"
                      aria-hidden="true"
                    />

                    <span>{value.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>


        <div className="border-t border-sage/40 py-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-center">
          {/* Copyright */}

          <p className="text-xs text-cream/70">
            © {currentYear} RePlace. Licensed under the MIT License.
          </p>

          <div className="flex items-center justify-center gap-2">
            <Heart
              className="w-4 h-4 text-terracotta shrink-0"
              aria-hidden="true"
            />

            <p className="text-xs text-cream/75">
              Inspired by Ubuntu. Built for community.
            </p>
          </div>

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source code on GitHub (opens in a new tab)"
              className="flex items-center gap-2 text-sm text-cream/80 hover:text-terracotta transition-colors duration-200"
            >
              <FaGithub className="w-5 h-5" aria-hidden="true" />

              <span>View source code</span>

              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
