import { Link } from "react-router-dom";
import { MapPinOff, House, Compass, HeartHandshake } from "lucide-react";

function NotFoundPage() {
 
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
      {/* Not found card */}

      <section className="flex flex-col items-center gap-6 rounded-3xl border border-sage/20 bg-white px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
        {/* Error icon */}

        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-sage/20 sm:h-24 sm:w-24">
          <MapPinOff
            className="h-10 w-10 text-forest sm:h-12 sm:w-12"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        {/* Error heading */}

        <div className="flex flex-col items-center gap-3">
          <p className="text-xs font-bold tracking-widest text-terracotta">
            A LITTLE DETOUR
          </p>

          <p className="font-serif text-6xl font-bold text-sage sm:text-7xl">
            404
          </p>

          <h1 className="text-2xl font-bold text-forest sm:text-3xl">
            Looks like you've lost your way.
          </h1>
        </div>

        {/* Error description */}

        <p className="max-w-md text-sm leading-relaxed text-charcoal/80 sm:text-base">
          The page you're looking for may have moved or no longer exists. There
          are still plenty of treasures waiting to be discovered.
        </p>

        {/* Navigation actions */}

        <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
          <Link
            to="/"
            replace
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-bold text-cream transition-colors duration-200 hover:bg-forest/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <House className="h-5 w-5" aria-hidden="true" />
            Back to home
          </Link>

          <Link
            to="/explore"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-sage/50 px-6 py-3 text-sm font-bold text-forest transition-colors duration-200 hover:bg-sage/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <Compass className="h-5 w-5" aria-hidden="true" />
            Explore treasures
          </Link>
        </div>
      </section>

      {/* RePlace tagline */}

      <div className="flex items-center justify-center gap-2 text-center">
        <HeartHandshake
          className="h-5 w-5 shrink-0 text-sage"
          aria-hidden="true"
        />

        <p className="text-sm italic text-forest/80">
          We Have More When We Share.
        </p>
      </div>
    </main>
  );
}

export default NotFoundPage;
