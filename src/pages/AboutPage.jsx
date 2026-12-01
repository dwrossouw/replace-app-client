import { useContext } from "react";
import { Link } from "react-router-dom";

import {
  HeartHandshake,
  Heart,
  Users,
  HandHeart,
  Leaf,
  Target,
  Sprout,
  ArrowRight,
  Gift,
  Compass,
  UserRoundPlus,
  LogIn,
  CodeXml,
} from "lucide-react";

import { AuthContext } from "../context/auth.context";

import ubuntuImage from "../assets/images/ubuntu-community.webp";

import DeveloperLinks from "../components/DeveloperLinks"

// RePlace core values

const coreValues = [
  {
    title: "Community",
    description:
      "Building meaningful connections and creating a sense of belonging in our neighbourhoods.",
    icon: Users,
    iconClasses: "bg-sage/20 text-forest",
  },
  {
    title: "Generosity",
    description:
      "Giving freely, receiving gratefully and recognising that small acts of kindness matter.",
    icon: HandHeart,
    iconClasses: "bg-terracotta/15 text-terracotta",
  },
  {
    title: "Sustainability",
    description:
      "Giving everyday items a second life, reducing unnecessary waste and making better use of what we already have.",
    icon: Leaf,
    iconClasses: "bg-sage/20 text-forest",
  },
];

function AboutPage() {
  const { loggedUser } = useContext(AuthContext);

  return (
    <main className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-8 lg:gap-10">
        {/* Page heading */}

        <header className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-sage/20">
              <HeartHandshake
                className="h-7 w-7 sm:h-8 sm:w-8 text-forest"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                OUR STORY · OUR PURPOSE
              </p>

              <h1 className="text-3xl sm:text-4xl font-bold">About RePlace</h1>
            </div>
          </div>

          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal/70">
            More than a sharing platform. A community built on kindness,
            connection and belonging.
          </p>
        </header>

        {/* Hero banner */}

        <section className="relative overflow-hidden rounded-3xl bg-forest px-6 py-10 sm:px-12 sm:py-16 lg:py-20 text-center shadow-sm">
          {/* Decorative background icons */}

          <HeartHandshake
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rotate-12 text-cream/5 sm:h-80 sm:w-80"
            strokeWidth={1}
            aria-hidden="true"
          />

          <Heart
            className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 -rotate-12 text-cream/5 sm:h-64 sm:w-64"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream/10">
              <HeartHandshake
                className="h-9 w-9 text-sage"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <p className="text-xs font-bold tracking-widest text-cream/80">
              THE HEART OF REPLACE
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-cream">
              We Have More When We Share.
            </h2>

            <p className="max-w-xl text-sm sm:text-lg leading-relaxed text-cream/85">
              Every treasure has a story. Every act of sharing creates a
              connection. Together, we can give both a new beginning.
            </p>
          </div>
        </section>

        {/* Our story */}

        <section className="rounded-3xl border border-sage/20 bg-white p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="mx-auto flex max-w-3xl flex-col gap-5">
            <p className="text-xs font-bold tracking-widest text-terracotta">
              HOW IT ALL BEGAN
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              A simple idea with a meaningful purpose.
            </h2>

            <div className="flex flex-col gap-4 text-sm sm:text-base leading-relaxed text-charcoal/80">
              <p>
                We all have things we no longer need. A book we've already read,
                a piece of furniture that no longer fits our home, or something
                we once loved but rarely use.
              </p>

              <p>
                Yet something sitting unused in one person's home could make a
                meaningful difference in someone else's life.
              </p>

              <p>
                RePlace was born from the belief that sharing should be simple,
                local and rooted in human connection — not financial
                transactions.
              </p>

              <p>
                By creating a space where neighbours can freely share their
                treasures, we hope to encourage generosity, reduce unnecessary
                waste and rediscover the value of community.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border-l-4 border-terracotta bg-cream p-5 sm:p-6">
              <Heart
                className="h-6 w-6 shrink-0 text-terracotta"
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base font-semibold italic leading-relaxed text-forest">
                It's about giving things a second life while bringing people
                closer together.
              </p>
            </div>
          </div>
        </section>

        {/* Ubuntu philosophy */}

        <section className="grid min-w-0 grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 rounded-3xl bg-sage/15 p-5 sm:p-8 lg:p-12">
          {/* Ubuntu illustration */}

          <div className="overflow-hidden rounded-2xl">
            <img
              src={ubuntuImage}
              alt="An illustration celebrating community, human connection and the spirit of Ubuntu"
              loading="lazy"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          {/* Ubuntu philosophy content */}

          <div className="flex min-w-0 flex-col gap-5">
            <p className="text-xs font-bold tracking-widest text-forest">
              INSPIRED BY UBUNTU
            </p>

            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                I am because we are.
              </h2>

              <p className="text-sm font-semibold italic text-forest/80">
                Ubuntu — our shared humanity.
              </p>
            </div>

            <div className="flex flex-col gap-4 text-sm sm:text-base leading-relaxed text-charcoal/80">
              <p>
                Rooted in Southern African traditions, Ubuntu is a philosophy
                that reminds us that our humanity is shaped through our
                relationships with others.
              </p>

              <p>
                It is the belief that we thrive when we care for one another,
                share what we have and recognise our interconnectedness.
              </p>

              <p>
                RePlace brings this philosophy into everyday life. Every
                treasure shared is an opportunity to practise kindness, build
                trust and strengthen the communities we belong to.
              </p>
            </div>

            <div className="border-t border-sage/30 pt-5">
              <p className="text-sm sm:text-base font-bold italic leading-relaxed text-forest">
                Ubuntu is not just our inspiration. It is the heart of
                everything RePlace stands for.
              </p>
            </div>
          </div>
        </section>

        {/* Mission and vision */}

        <section
          aria-label="Our mission and vision"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
        >
          {/* Mission */}

          <article className="flex min-w-0 flex-col gap-5 rounded-3xl border border-sage/20 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sage/20">
                <Target
                  className="h-7 w-7 text-forest"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                  WHAT WE DO
                </p>

                <h2 className="text-xl sm:text-2xl font-bold">Our mission</h2>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              To make local sharing accessible, meaningful and rewarding by
              connecting people through generosity, reducing waste and
              strengthening communities.
            </p>
          </article>

          {/* Vision */}

          <article className="flex min-w-0 flex-col gap-5 rounded-3xl border border-sage/20 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-terracotta/15">
                <Sprout
                  className="h-7 w-7 text-terracotta"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                  WHERE WE'RE GOING
                </p>

                <h2 className="text-xl sm:text-2xl font-bold">Our vision</h2>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80">
              A world where sharing becomes second nature, resources are valued,
              and every neighbourhood feels more connected, inclusive and
              sustainable.
            </p>
          </article>
        </section>

        {/* Core values */}

        <section className="flex flex-col gap-6 sm:gap-8 py-2 sm:py-4">
          <header className="flex flex-col items-center gap-3 text-center">
            <p className="text-xs font-bold tracking-widest text-terracotta">
              WHAT GUIDES US
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              What we believe in
            </h2>

            <p className="text-sm sm:text-base text-charcoal/70">
              Three values. One shared purpose.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-6">
            {coreValues.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="flex min-w-0 items-start gap-4 rounded-3xl border border-sage/20 bg-white p-5 sm:p-6 md:flex-col md:items-center md:text-center lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div
                    className={`flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-2xl ${value.iconClasses}`}
                  >
                    <Icon
                      className="h-7 w-7 md:h-8 md:w-8"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-3">
                    <h3 className="text-lg sm:text-xl font-bold">
                      {value.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-charcoal/70">
                      {value.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-sage/20 bg-white p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="mx-auto flex max-w-3xl flex-col gap-6">
            {/* Section heading */}

            <header className="flex items-center gap-4">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-sage/20">
                <CodeXml
                  className="h-7 w-7 sm:h-8 sm:w-8 text-forest"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold tracking-widest text-terracotta">
                  BEHIND THE PROJECT
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold">
                  Meet the developer
                </h2>
              </div>
            </header>

            {/* Developer identity */}

            <div className="flex flex-col gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-forest">
                De Waal Rossouw
              </h3>

              <p className="text-sm sm:text-base font-semibold text-forest/80">
                Aspiring Full-stack web developer · Creator of RePlace
              </p>
            </div>

            {/* Developer biography */}

            <div className="flex flex-col gap-4 text-sm sm:text-base leading-relaxed text-charcoal/80">
              <p>
                Originally from South Africa, I have had the opportunity to live
                and work in different countries, developing a deep appreciation
                for cultural diversity, human connection and the importance of
                community.
              </p>

              <p>
                The philosophy of Ubuntu holds a special meaning for me. RePlace
                brings together this philosophy and my passion for technology,
                problem-solving and creating meaningful digital experiences.
              </p>

              <p>
                Created as my final full-stack web development project at
                Ironhack, RePlace reflects my belief that technology can bring
                people closer together and make a positive difference in
                everyday life.
              </p>
            </div>

            {/* Professional links */}

            <div className="flex flex-col gap-4 border-t border-sage/20 pt-6">
              <h4 className="text-base font-bold text-forest">Let's connect</h4>

              <DeveloperLinks />
            </div>
          </div>
        </section>

        {/* Authentication-aware call to action */}

        <section className="relative overflow-hidden rounded-3xl bg-forest px-6 py-10 sm:px-12 sm:py-14 text-center shadow-sm">
          <HeartHandshake
            className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rotate-12 text-cream/5 sm:h-96 sm:w-96"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/10">
              <Heart
                className="h-7 w-7 text-terracotta"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </div>

            <p className="text-xs font-bold tracking-widest text-cream/80">
              EVERY ACT OF KINDNESS MATTERS
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-cream">
              Be part of something meaningful.
            </h2>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-cream/85">
              Whether you're sharing your first treasure or discovering
              something you need, you're helping build a kinder, more connected
              community.
            </p>

            {/* Buttons for authenticated members */}

            {loggedUser ? (
              <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Link
                  to="/listings/create"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-bold text-forest hover:bg-terracotta/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <Gift className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Share a treasure
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cream/50 px-6 py-3.5 text-sm font-bold text-cream hover:bg-cream/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Explore treasures
                </Link>
              </div>
            ) : (
              /* Buttons for guests */

              <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 text-sm font-bold text-forest hover:bg-terracotta/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <UserRoundPlus
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  Join our community
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cream/50 px-6 py-3.5 text-sm font-bold text-cream hover:bg-cream/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  <LogIn className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Log in
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Closing community message */}

        <div className="flex items-center justify-center gap-2 py-2">
          <HeartHandshake
            className="h-5 w-5 shrink-0 text-sage"
            aria-hidden="true"
          />

          <p className="text-sm italic text-forest">
            We Have More When We Share.
          </p>
        </div>
      </div>
    </main>
  );
}

export default AboutPage;
