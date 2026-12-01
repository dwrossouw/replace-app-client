import { Link } from "react-router-dom";
import { ArrowRight, Heart, Users, Leaf } from "lucide-react";
import ubuntuImage from "../assets/images/ubuntu-community.webp"

function MissionSection() {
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
              RePlace is built on the belief that we are stronger
              together. Every act of sharing creates a connection,
              strengthens our neighbourhoods and reminds us that
              generosity brings us closer.
            </p>

            <p className="leading-relaxed text-charcoal/80">
              It's about more than giving things away. It's about
              creating a community where everyone has something
              to offer and everyone belongs.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-forest font-bold hover:underline underline-offset-4 transition-colors duration-200 self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              Discover our story

              <ArrowRight
                className="w-5 h-5"
                aria-hidden="true"
              />
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}

export default MissionSection;