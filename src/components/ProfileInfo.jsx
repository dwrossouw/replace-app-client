
import {
  UserRound,
  Users,
  Mail,
  CalendarDays,
  LockKeyhole,
  Eye,
  ShieldCheck,
} from "lucide-react";

import { formatMemberSince } from "../utils/formatMemberSince";

function ProfileInfo({ profile }) {
  const displayName =
    profile.displayName?.trim() || "Community member";

  const initial = displayName.charAt(0).toUpperCase();

  const profileFields = [
    {
      label: "Full name",
      value: profile.fullName,
      icon: UserRound,
      isPrivate: true,
    },
    {
      label: "Display name",
      value: profile.displayName,
      icon: Users,
      isPrivate: false,
    },
    {
      label: "Email address",
      value: profile.email,
      icon: Mail,
      isPrivate: true,
    },
  ];

  return (
    <div className="flex flex-col gap-6">

      {/* Profile identity */}

      <div className="flex items-center gap-4">

        <div
          className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-sage/20 text-3xl font-bold text-forest"
          aria-hidden="true"
        >
          {initial}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">

          <h2 className="text-xl sm:text-2xl font-bold wrap-break-word">
            {displayName}
          </h2>

          <p className="text-sm text-charcoal/70">
            RePlace community member
          </p>

          <p className="flex items-center gap-1.5 text-xs text-charcoal/60">

            <CalendarDays
              className="h-4 w-4 shrink-0 text-sage"
              aria-hidden="true"
            />

            Member since {formatMemberSince(profile.createdAt)}

          </p>

        </div>

      </div>

      {/* Personal information */}

      <div className="flex flex-col gap-4 border-t border-sage/20 pt-5">

        <h3 className="flex items-center gap-2 text-lg font-bold">

          <UserRound
            className="h-5 w-5 text-sage"
            aria-hidden="true"
          />

          Personal information

        </h3>

        <dl className="flex flex-col gap-3">

          {profileFields.map((field) => {
            const Icon = field.icon;

            return (
              <div
                key={field.label}
                className="flex min-w-0 flex-col gap-2 rounded-xl bg-cream p-4"
              >

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <dt className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">

                    <Icon
                      className="h-4 w-4 shrink-0 text-sage"
                      aria-hidden="true"
                    />

                    {field.label}

                  </dt>

                  <span className="inline-flex items-center gap-1 text-xs text-forest">

                    {field.isPrivate ? (
                      <LockKeyhole
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Eye
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}

                    {field.isPrivate
                      ? "Private"
                      : "Visible to members"}

                  </span>

                </div>

                <dd className="text-sm font-bold text-forest wrap-break-word">
                  {field.value || "Not available"}
                </dd>

              </div>
            );
          })}

        </dl>

      </div>

      {/* Privacy information */}

      <div className="flex items-start gap-3">

        <ShieldCheck
          className="h-5 w-5 shrink-0 text-sage"
          aria-hidden="true"
        />

        <p className="text-xs leading-relaxed text-charcoal/70">
          Your full name and email address are private and are
          not displayed on your community profile.
        </p>

      </div>

    </div>
  );
}

export default ProfileInfo;
