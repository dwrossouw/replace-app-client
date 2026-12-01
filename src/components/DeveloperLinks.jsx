
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

const developerLinks = [
  {
    label: "GitHub",
    url: import.meta.env.VITE_GITHUB_PROFILE_URL,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    url: import.meta.env.VITE_LINKEDIN_PROFILE_URL,
    icon: FaLinkedin,
  },
];

function DeveloperLinks({ variant = "light" }) {
  const isDark = variant === "dark";

  const availableLinks = developerLinks.filter(
    (link) => link.url
  );

  if (availableLinks.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">

      {availableLinks.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} profile (opens in a new tab)`}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
              isDark
                ? "border-cream/40 text-cream hover:bg-cream/10 focus-visible:outline-cream"
                : link.label === "GitHub"
                  ? "border-forest bg-forest text-cream hover:bg-forest/90 focus-visible:outline-forest"
                  : "border-sage/50 text-forest hover:bg-sage/10 focus-visible:outline-forest"
            }`}
          >

            <Icon
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            />

            {link.label}

            <ExternalLink
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />

          </a>
        );
      })}

    </div>
  );
}

export default DeveloperLinks;
