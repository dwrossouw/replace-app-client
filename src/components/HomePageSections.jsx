import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import {
  HeartHandshake,
  Heart,
  Gift,
  MapPin,
  ArrowRight,
  Users,
  Leaf,
} from "lucide-react";
import heroImage from "../assets/images/hero-sharing.webp";
import ubuntuImage from "../assets/images/ubuntu-community.webp";

const steps = [
  {
    id: 1,
    icon: Gift,
    title: "Share a treasure",
    description:
      "Give something you no longer need a new home and a new purpose.",
  },
  {
    id: 2,
    icon: MapPin,
    title: "Discover nearby",
    description:
      "Explore treasures generously shared by people in your neighbourhood.",
  },
  {
    id: 3,
    icon: HeartHandshake,
    title: "Connect and collect",
    description:
      "Give, receive and build meaningful connections within your community.",
  },
];

const benefits = [
  {
    id: 1,
    icon: Leaf,
    title: "Less waste",
    description:
      "Give everyday items a second life and help reduce unnecessary waste.",
  },
  {
    id: 2,
    icon: Users,
    title: "Stronger communities",
    description:
      "Build meaningful connections with the people in your neighbourhood.",
  },
  {
    id: 3,
    icon: Heart,
    title: "More generosity",
    description:
      "Create a culture of kindness where sharing becomes second nature.",
  },
];

export function HeroSection() {
  const { loggedUser } = useContext(AuthContext);

  return (
    <section className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
        <div className="flex flex-col gap-6">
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
            Every treasure has a story. Give yours a new chapter, discover
            something special nearby, and build a stronger community together.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to={loggedUser ? "/explore" : "/signup"}
              className="bg-forest text-cream font-bold px-6 py-3 rounded-xl text-center hover:bg-forest/90 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {loggedUser ? "Explore treasures" : "Join your community"}
            </Link>

            <Link
              to={loggedUser ? "/listings/create" : "/login"}
              className="border-2 border-forest text-forest font-bold px-6 py-3 rounded-xl text-center hover:bg-forest hover:text-cream transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {loggedUser ? "Share a treasure" : "Log in"}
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
          <img
            src={heroImage}
            alt="Friendly neighbours"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="bg-white/50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">How RePlace works</h2>

          <p className="mt-4 text-charcoal/80 max-w-xl mx-auto">
            Three simple steps towards a more generous, connected community.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.id}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="w-24 h-24 rounded-full bg-sage/20 flex items-center justify-center">
                  <Icon
                    className="w-10 h-10 text-forest"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-xl md:text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="text-charcoal/80 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MissionSection() {
  return (
    <section className="bg-cream py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sage/15 rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-16">
          <div className="relative min-h-64 md:min-h-80 flex items-center justify-center">
            <img src={ubuntuImage} alt="People hugging" />
          </div>

          <div className="flex flex-col gap-5">
            <span className="text-sm font-bold tracking-widest text-forest">
              OUR PHILOSOPHY
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Inspired by Ubuntu
            </h2>

            <blockquote className="font-heading text-2xl md:text-3xl italic text-forest">
              “I am because we are.”
            </blockquote>

            <p className="text-base md:text-lg leading-relaxed">
              RePlace is built on the belief that we are stronger together.
              Every act of sharing creates a connection, strengthens our
              neighbourhoods and reminds us that generosity brings us closer.
            </p>

            <p className="leading-relaxed text-charcoal/80">
              It's about more than giving things away. It's about creating a
              community where everyone has something to offer and everyone
              belongs.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-forest font-bold hover:underline underline-offset-4 transition-colors duration-200 self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              Discover our story
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CommunityBenefitsSection() {
  return (
    <section className="bg-cream py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            Small gifts. Meaningful impact.
          </h2>

          <p className="mt-4 text-charcoal/80 max-w-xl mx-auto">
            Together, we're creating a better future, one treasure at a time.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.id}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center">
                  <Icon
                    className="w-9 h-9 text-forest"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-xl md:text-2xl font-semibold">
                  {benefit.title}
                </h3>

                <p className="text-charcoal/80 leading-relaxed max-w-xs">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CallToActionSection() {
  const { loggedUser } = useContext(AuthContext);

  return (
    <section className="bg-cream py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="relative overflow-hidden bg-forest rounded-3xl px-6 py-12 md:px-12 md:py-16">

          <div
            className="absolute -left-12 -bottom-12 text-sage/25 pointer-events-none"
            aria-hidden="true"
          >
            <Leaf
              className="w-48 h-48 md:w-72 md:h-72 -rotate-45"
              strokeWidth={0.8}
            />
          </div>

          <div
            className="absolute -right-12 -top-12 text-sage/25 pointer-events-none"
            aria-hidden="true"
          >
            <Leaf
              className="w-48 h-48 md:w-72 md:h-72 rotate-135"
              strokeWidth={0.8}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">

            <Heart
              className="w-10 h-10 text-terracotta fill-terracotta"
              aria-hidden="true"
            />

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cream">
              Be part of something meaningful.
            </h2>

            <p className="text-base md:text-lg text-cream/90 leading-relaxed max-w-xl">
              Every treasure shared brings us closer together.
              Whether you're giving something a second life or
              discovering something new, your community is
              waiting for you.
            </p>

            <Link
              to={loggedUser ? "/explore" : "/signup"}
              className="inline-flex items-center justify-center gap-3 bg-terracotta text-charcoal font-bold px-8 py-4 rounded-xl hover:bg-terracotta/90 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              {loggedUser ? "Explore treasures" : "Get started"}

              <ArrowRight
                className="w-5 h-5"
                aria-hidden="true"
              />
            </Link>

            <p className="font-heading italic text-sm text-cream/80">
              We have more when we share.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
