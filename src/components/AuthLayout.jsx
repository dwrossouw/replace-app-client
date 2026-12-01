
import {
  HeartHandshake,
  Gift,
  Users,
  Leaf,
  Heart,
} from "lucide-react";

import ubuntuImage from "../assets/images/ubuntu-community.webp";

const communityBenefits = [
  {
    icon: Gift,
    label: "Give treasures a second life",
  },
  {
    icon: Users,
    label: "Connect with your neighbours",
  },
  {
    icon: Leaf,
    label: "Make a meaningful difference",
  },
];

function AuthLayout(props) {
  return (
    <section className="bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-white shadow-lg border border-sage/15">


        <aside className="hidden lg:flex flex-col justify-center gap-6 bg-forest text-cream p-10 xl:p-12">


          <div className="flex items-center gap-3">
            <HeartHandshake
              className="w-8 h-8 text-terracotta shrink-0"
              aria-hidden="true"
            />

            <span className="text-xs font-bold tracking-widest">
              SHARE · CONNECT · BELONG
            </span>
          </div>

          <h2 className="text-3xl xl:text-4xl font-bold leading-tight text-cream">
            Good things grow when we share.
          </h2>

          <p className="text-cream/85 leading-relaxed">
            Join a community that believes generosity can
            make a difference.
          </p>


          <div className="rounded-2xl overflow-hidden bg-cream">
            <img
              src={ubuntuImage}
              alt="A community coming together in the spirit of Ubuntu"
              className="w-full h-auto object-contain"
            />
          </div>

          <ul className="flex flex-col gap-4">
            {communityBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <li
                  key={benefit.label}
                  className="flex items-center gap-3"
                >
                  <Icon
                    className="w-6 h-6 text-terracotta shrink-0"
                    aria-hidden="true"
                  />

                  <span className="text-sm text-cream/90">
                    {benefit.label}
                  </span>
                </li>
              );
            })}
          </ul>


          <div className="border-t border-sage/40 pt-6 flex items-center gap-3">
            <Heart
              className="w-5 h-5 text-terracotta fill-terracotta shrink-0"
              aria-hidden="true"
            />

            <p className="font-heading italic text-cream/90">
              “I am because we are.”
            </p>
          </div>

        </aside>


        <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-10 xl:px-12">

          <div className="w-full max-w-md mx-auto">

            <div className="lg:hidden flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center">
                <HeartHandshake
                  className="w-8 h-8 text-forest"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
            </div>


            {props.children}

          </div>
        </div>

      </div>
    </section>
  );
}

export default AuthLayout;
