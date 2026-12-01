
import { Gift, HandHeart } from "lucide-react";

function CommunityStats({
  treasuresShared,
  treasuresReceived,
}) {
  return (
    <div className="flex flex-col gap-4">

      <div className="grid grid-cols-2 gap-3 sm:gap-4">

        {/* Treasures shared */}

        <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl bg-sage/15 p-4 sm:p-6 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage/20">

            <Gift
              className="h-6 w-6 text-forest"
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </div>

          <p className="text-3xl sm:text-4xl font-bold text-forest tabular-nums">
            {treasuresShared ?? 0}
          </p>

          <p className="text-xs sm:text-sm font-bold text-forest">
            Treasures shared
          </p>

        </div>

        {/* Treasures received */}

        <div className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl bg-terracotta/10 p-4 sm:p-6 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta/15">

            <HandHeart
              className="h-6 w-6 text-terracotta"
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </div>

          <p className="text-3xl sm:text-4xl font-bold text-forest tabular-nums">
            {treasuresReceived ?? 0}
          </p>

          <p className="text-xs sm:text-sm font-bold text-forest">
            Treasures received
          </p>

        </div>

      </div>

      <p className="text-center text-xs text-charcoal/60 leading-relaxed">
        Small acts of generosity. Meaningful community connections.
      </p>

    </div>
  );
}

export default CommunityStats;
