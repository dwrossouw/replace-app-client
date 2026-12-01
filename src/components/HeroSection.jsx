import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import { HeartHandshake, Heart } from "lucide-react";
import heroImage from "../assets/images/hero-sharing.webp"

function HeroSection() {
  const { loggedUser } = useContext(AuthContext);

  return (
    <section className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">

        <div className="flex flex-col gap-6">

          {/* Brand values */}
          <div className="flex items-center gap-3">
            <HeartHandshake
              className="w-9 h-9 text-terracotta shrink-0"
              aria-hidden="true"
            />

            <span className="text-sm font-bold tracking-wider text-forest">
              SHARE · CONNECT · BELONG
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            We Have More When We Share.
          </h1>

          <p className="text-base md:text-lg leading-relaxed max-w-xl">
            Every treasure has a story. Give yours a new chapter,
            discover something special nearby, and build a
            stronger community together.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">

            <Link
              to={loggedUser ? "/explore" : "/signup"}
              className="bg-forest text-cream font-bold px-6 py-3 rounded-xl text-center hover:bg-forest/90 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {loggedUser
                ? "Explore treasures"
                : "Join your community"}
            </Link>

            <Link
              to={loggedUser ? "/listings/create" : "/login"}
              className="border-2 border-forest text-forest font-bold px-6 py-3 rounded-xl text-center hover:bg-forest hover:text-cream transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {loggedUser
                ? "Share a treasure"
                : "Log in"}
            </Link>

          </div>

          <div className="flex items-center gap-3">
            <Heart
              className="w-6 h-6 text-terracotta fill-terracotta shrink-0"
              aria-hidden="true"
            />

            <p className="font-heading italic text-sm md:text-base text-forest">
              Inspired by Ubuntu. Built for community.
            </p>
          </div>

        </div>

        <div className="relative min-h-72 sm:min-h-96 lg:min-h-120 rounded-3xl bg-sage/20 overflow-hidden flex items-center justify-center">
          <img src={heroImage} alt="Friendly neighbours" className="absolute inset-o w-full h-full object-cover object-center" />
        </div>

      </div>
    </section>
  );
}

export default HeroSection;