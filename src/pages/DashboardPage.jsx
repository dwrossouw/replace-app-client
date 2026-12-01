import { Link, useSearchParams } from "react-router-dom";

import {
  LayoutDashboard,
  Gift,
  HandHeart,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

import MyListings from "../components/MyListings";
import MyRequests from "../components/MyRequests";

const dashboardTabs = [
  {
    value: "listings",
    label: "My treasures",
    icon: Gift,
  },
  {
    value: "requests",
    label: "My requests",
    icon: HandHeart,
  },
];

function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();

const activeTab =
  searchParams.get("tab") === "requests"
    ? "requests"
    : "listings";

const setActiveTab = (tab) => {
  setSearchParams(
    { tab },
    { replace: true }
  );
};

  return (
    <main className="min-h-screen bg-cream px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Page heading */}

        <header className="mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-sage/15">
              <LayoutDashboard
                className="w-7 h-7 sm:w-8 sm:h-8 text-forest"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="mb-2 text-[10px] sm:text-xs font-extrabold tracking-widest text-terracotta">
                YOUR COMMUNITY · YOUR IMPACT
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                My dashboard
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Manage your shared treasures, keep track of your requests and
            continue making a difference in your community.
          </p>
        </header>

        {/* Community sharing banner */}

        <section className="relative mb-8 overflow-hidden rounded-3xl bg-forest p-6 sm:p-8 lg:p-10">
          {/* Decorative background icon */}

          <HeartHandshake
            className="pointer-events-none absolute -right-10 -bottom-16 h-64 w-64 rotate-12 text-cream/5"
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-xl">
              <HeartHandshake
                className="mb-4 h-9 w-9 text-terracotta"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <h2 className="text-2xl sm:text-3xl font-bold text-cream">
                Generosity starts with you.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-cream/80 leading-relaxed">
                Every treasure you share gives something a second life and
                brings your community a little closer together.
              </p>
            </div>

            <Link
              to="/listings/create"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-terracotta px-6 py-3.5 font-bold text-forest hover:bg-terracotta/90 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              <Gift className="w-5 h-5" aria-hidden="true" />
              Share a treasure
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Dashboard navigation */}

        <div
          role="group"
          aria-label="Dashboard sections"
          className="mb-8 grid grid-cols-2 gap-2 rounded-2xl border border-sage/20 bg-white p-2 shadow-sm"
        >
          {dashboardTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                aria-pressed={isActive}
                className={`flex items-center justify-center gap-2 sm:gap-3 rounded-xl px-3 py-3.5 sm:py-4 text-sm sm:text-base font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  isActive
                    ? "bg-forest text-cream"
                    : "text-forest hover:bg-sage/10"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />

                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dashboard content */}

        <section
          aria-label={activeTab === "listings" ? "My treasures" : "My requests"}
        >
          {activeTab === "listings" ? <MyListings /> : <MyRequests />}
        </section>

        {/* Community message */}

        <div className="mt-10 flex items-center justify-center gap-2">
          <HeartHandshake
            className="w-5 h-5 shrink-0 text-terracotta"
            aria-hidden="true"
          />

          <p className="text-center font-heading italic text-sm text-forest">
            We Have More When We Share.
          </p>
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;
