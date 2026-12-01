import { Gift, MapPin, HeartHandshake } from "lucide-react";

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

function HowItWorksSection() {
  return (
    <section className="bg-white/50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <header className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            How RePlace works
          </h2>

          <p className="mt-4 text-charcoal/80 max-w-xl mx-auto">
            Three simple steps towards a more generous,
            connected community.
          </p>
        </header>

        {/* Steps */}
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

export default HowItWorksSection;